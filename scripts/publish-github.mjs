import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const IGNORED = new Set(['node_modules', '.git', '.DS_Store', 'Thumbs.db']);

const TEXT_EXTS = new Set([
  '.html', '.css', '.js', '.mjs', '.json', '.svg',
  '.md', '.txt', '.yml', '.yaml', '.webmanifest'
]);
const TEXT_NAMES = new Set(['LICENSE', '.gitignore', '.nojekyll']);

function isTextFile(relPath) {
  const base = path.basename(relPath);
  if (TEXT_NAMES.has(base)) return true;
  return TEXT_EXTS.has(path.extname(relPath).toLowerCase());
}

function gitBlobSha(buf) {
  const header = Buffer.from(`blob ${buf.length}\0`, 'utf8');
  return crypto.createHash('sha1').update(header).update(buf).digest('hex');
}

function collectFiles(dir, base = '') {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (IGNORED.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    const rel = base ? `${base}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      results.push(...collectFiles(full, rel));
    } else {
      results.push({ full, rel });
    }
  }
  return results;
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function ghFetch(endpoint, token, options = {}, retries = 3) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    const res = await fetch(`https://api.github.com${endpoint}`, {
      ...options,
      headers: {
        Accept: 'application/vnd.github+json',
        Authorization: `Bearer ${token}`,
        'X-GitHub-Api-Version': '2022-11-28',
        'User-Agent': 'almukhtar-brand-publisher',
        ...(options.headers || {})
      }
    });

    if ((res.status === 403 || res.status === 429) && attempt < retries) {
      const retryAfter = Number(res.headers.get('retry-after') || 0);
      const text = await res.text();
      if (/secondary rate limit|rate limit/i.test(text) || res.status === 429) {
        const waitMs = (retryAfter > 0 ? retryAfter : 35) * 1000;
        console.log(`\n>> انتظار تهدئة GitHub API لمدة ${Math.round(waitMs / 1000)} ثانية ثم المتابعة تلقائيًا...`);
        await sleep(waitMs);
        continue;
      }
      const err = new Error(`GitHub API ${res.status}: ${text}`);
      err.status = res.status;
      throw err;
    }

    if (options.method === 'HEAD') {
      return { ok: res.ok, status: res.status };
    }

    const text = await res.text();
    const data = text ? JSON.parse(text) : {};
    if (!res.ok) {
      const err = new Error(`GitHub API ${res.status}: ${data.message || text}`);
      err.status = res.status;
      throw err;
    }
    return data;
  }
}

async function blobExists(owner, repoName, sha, token) {
  const res = await fetch(`https://api.github.com/repos/${owner}/${repoName}/git/blobs/${sha}`, {
    method: 'HEAD',
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${token}`,
      'X-GitHub-Api-Version': '2022-11-28',
      'User-Agent': 'almukhtar-brand-publisher'
    }
  });
  return res.status === 200;
}

async function main() {
  console.log('\n========================================================');
  console.log('  AL MUKHTAR — Rate-Limit-Safe GitHub & Pages Publisher');
  console.log('========================================================\n');

  let token = (process.env.GITHUB_TOKEN || '').trim();
  let repoName = (process.env.GITHUB_REPO || '').trim();

  if (!token) {
    const rl = readline.createInterface({ input, output });
    console.log('1) افتح هذا الرابط لإنشاء مفتاح صلاحية سريع (Classic Token مع خيار repo):');
    console.log('   https://github.com/settings/tokens/new?scopes=repo,workflow&description=AlMukhtar-Brand-System\n');
    token = (await rl.question('2) الصق الـ Token هنا ثم اضغط Enter: ')).trim();
    const repoInput = (await rl.question('3) اسم المستودع على GitHub [الافتراضي: almukhtar-brand]: ')).trim();
    repoName = repoInput || 'almukhtar-brand';
    rl.close();
  } else if (!repoName) {
    repoName = 'almukhtar-brand';
  }

  const user = await ghFetch('/user', token);
  const owner = user.login;
  console.log(`>> تم التحقق من الحساب: @${owner}`);

  try {
    const repo = await ghFetch(`/repos/${owner}/${repoName}`, token);
    console.log(`>> المستودع جاهز: ${repo.html_url}`);
  } catch (e) {
    if (e.status === 404) {
      console.log(`>> إنشاء مستودع عام جديد باسم ${repoName}...`);
      await ghFetch('/user/repos', token, {
        method: 'POST',
        body: JSON.stringify({
          name: repoName,
          description: 'هوية المختار — Corporate Brand Identity System, 24 Custom PC Store Icons & Interactive Guidelines Portal (AL MUKHTAR)',
          private: false,
          auto_init: true
        })
      });
      await sleep(2000);
    } else {
      throw e;
    }
  }

  const allFiles = collectFiles(ROOT);
  const textFiles = [];
  const binaryFiles = [];
  for (const f of allFiles) {
    if (isTextFile(f.rel)) textFiles.push(f);
    else binaryFiles.push(f);
  }

  console.log(`>> تصنيف الملفات: ${textFiles.length} ملف نصي/SVG (دمج مباشر في الشجرة) + ${binaryFiles.length} ملف ثنائي.`);

  const binaryTreeEntries = [];
  let reused = 0;
  let uploaded = 0;

  for (let i = 0; i < binaryFiles.length; i++) {
    const f = binaryFiles[i];
    const buf = fs.readFileSync(f.full);
    const localSha = gitBlobSha(buf);

    const exists = await blobExists(owner, repoName, localSha, token);
    if (exists) {
      reused++;
      binaryTreeEntries.push({
        path: f.rel,
        mode: '100644',
        type: 'blob',
        sha: localSha
      });
    } else {
      const created = await ghFetch(`/repos/${owner}/${repoName}/git/blobs`, token, {
        method: 'POST',
        body: JSON.stringify({
          content: buf.toString('base64'),
          encoding: 'base64'
        })
      });
      uploaded++;
      binaryTreeEntries.push({
        path: f.rel,
        mode: '100644',
        type: 'blob',
        sha: created.sha
      });
      // Serial pacing to respect GitHub secondary rate limits
      await sleep(320);
    }
    console.log(`   [${i + 1}/${binaryFiles.length}] ثنائي: (موجود مسبقًا: ${reused} | رُفع جديد: ${uploaded}) - ${f.rel}`);
  }

  // Build Git Tree in clean chained batches (inline text + binary SHAs)
  console.log('>> جاري تركيب شجرة المستودع الكاملة...');
  let currentTreeSha = undefined;

  // First commit binary entries into base tree
  if (binaryTreeEntries.length > 0) {
    const t = await ghFetch(`/repos/${owner}/${repoName}/git/trees`, token, {
      method: 'POST',
      body: JSON.stringify({ tree: binaryTreeEntries })
    });
    currentTreeSha = t.sha;
    await sleep(400);
  }

  // Chunk text/SVG files in groups of 35 inline entries
  const chunkSize = 35;
  for (let i = 0; i < textFiles.length; i += chunkSize) {
    let slice = textFiles.slice(i, i + chunkSize);
    const makeEntries = (arr) =>
      arr.map((f) => ({
        path: f.rel,
        mode: '100644',
        type: 'blob',
        content: fs.readFileSync(f.full, 'utf8')
      }));

    try {
      const t = await ghFetch(`/repos/${owner}/${repoName}/git/trees`, token, {
        method: 'POST',
        body: JSON.stringify({
          ...(currentTreeSha ? { base_tree: currentTreeSha } : {}),
          tree: makeEntries(slice)
        })
      });
      currentTreeSha = t.sha;
    } catch {
      // Fallback if token lacks workflow permission
      slice = slice.filter((f) => !f.rel.startsWith('.github/workflows/'));
      if (slice.length > 0) {
        const t = await ghFetch(`/repos/${owner}/${repoName}/git/trees`, token, {
          method: 'POST',
          body: JSON.stringify({
            ...(currentTreeSha ? { base_tree: currentTreeSha } : {}),
            tree: makeEntries(slice)
          })
        });
        currentTreeSha = t.sha;
      }
    }
    await sleep(400);
  }

  let parentSha = null;
  try {
    const ref = await ghFetch(`/repos/${owner}/${repoName}/git/ref/heads/main`, token);
    parentSha = ref.object.sha;
  } catch {
    parentSha = null;
  }

  let commit;
  try {
    commit = await ghFetch(`/repos/${owner}/${repoName}/git/commits`, token, {
      method: 'POST',
      body: JSON.stringify({
        message: 'feat: release AL MUKHTAR v1.0 corporate brand identity & PC store UI kit',
        tree: currentTreeSha,
        ...(parentSha ? { parents: [parentSha] } : {})
      })
    });
  } catch (e) {
    // If workflow scope rejected at commit/ref stage, strip workflow from tree and retry
    console.log('>> إعادة إنشاء الالتزام بدون ملف workflow ليتوافق مع صلاحيات الـ Token...');
    const noWfText = textFiles.filter((f) => !f.rel.startsWith('.github/workflows/'));
    let cleanSha = undefined;
    if (binaryTreeEntries.length > 0) {
      const t = await ghFetch(`/repos/${owner}/${repoName}/git/trees`, token, {
        method: 'POST',
        body: JSON.stringify({ tree: binaryTreeEntries })
      });
      cleanSha = t.sha;
      await sleep(400);
    }
    for (let i = 0; i < noWfText.length; i += chunkSize) {
      const slice = noWfText.slice(i, i + chunkSize);
      const t = await ghFetch(`/repos/${owner}/${repoName}/git/trees`, token, {
        method: 'POST',
        body: JSON.stringify({
          ...(cleanSha ? { base_tree: cleanSha } : {}),
          tree: slice.map((f) => ({
            path: f.rel,
            mode: '100644',
            type: 'blob',
            content: fs.readFileSync(f.full, 'utf8')
          }))
        })
      });
      cleanSha = t.sha;
      await sleep(400);
    }
    currentTreeSha = cleanSha;
    commit = await ghFetch(`/repos/${owner}/${repoName}/git/commits`, token, {
      method: 'POST',
      body: JSON.stringify({
        message: 'feat: release AL MUKHTAR v1.0 corporate brand identity & PC store UI kit',
        tree: currentTreeSha,
        ...(parentSha ? { parents: [parentSha] } : {})
      })
    });
  }

  try {
    if (parentSha) {
      await ghFetch(`/repos/${owner}/${repoName}/git/refs/heads/main`, token, {
        method: 'PATCH',
        body: JSON.stringify({ sha: commit.sha, force: true })
      });
    } else {
      await ghFetch(`/repos/${owner}/${repoName}/git/refs`, token, {
        method: 'POST',
        body: JSON.stringify({ ref: 'refs/heads/main', sha: commit.sha })
      });
    }
  } catch (refErr) {
    // If ref update rejected due to .github/workflows scope, strip workflow and retry
    if (/workflow/i.test(refErr.message)) {
      console.log('>> الـ Token بدون صلاحية workflow؛ جاري اعتماد النسخة الثابتة المباشرة...');
      const noWfText = textFiles.filter((f) => !f.rel.startsWith('.github/workflows/'));
      let cleanSha = undefined;
      if (binaryTreeEntries.length > 0) {
        const t = await ghFetch(`/repos/${owner}/${repoName}/git/trees`, token, {
          method: 'POST',
          body: JSON.stringify({ tree: binaryTreeEntries })
        });
        cleanSha = t.sha;
        await sleep(400);
      }
      for (let i = 0; i < noWfText.length; i += chunkSize) {
        const slice = noWfText.slice(i, i + chunkSize);
        const t = await ghFetch(`/repos/${owner}/${repoName}/git/trees`, token, {
          method: 'POST',
          body: JSON.stringify({
            ...(cleanSha ? { base_tree: cleanSha } : {}),
            tree: slice.map((f) => ({
              path: f.rel,
              mode: '100644',
              type: 'blob',
              content: fs.readFileSync(f.full, 'utf8')
            }))
          })
        });
        cleanSha = t.sha;
        await sleep(400);
      }
      const c2 = await ghFetch(`/repos/${owner}/${repoName}/git/commits`, token, {
        method: 'POST',
        body: JSON.stringify({
          message: 'feat: release AL MUKHTAR v1.0 corporate brand identity & PC store UI kit',
          tree: cleanSha,
          ...(parentSha ? { parents: [parentSha] } : {})
        })
      });
      if (parentSha) {
        await ghFetch(`/repos/${owner}/${repoName}/git/refs/heads/main`, token, {
          method: 'PATCH',
          body: JSON.stringify({ sha: c2.sha, force: true })
        });
      } else {
        await ghFetch(`/repos/${owner}/${repoName}/git/refs`, token, {
          method: 'POST',
          body: JSON.stringify({ ref: 'refs/heads/main', sha: c2.sha })
        });
      }
    } else {
      throw refErr;
    }
  }

  const pagesUrl = `https://${owner}.github.io/${repoName}/`;

  // Enable GitHub Pages from branch main / (root)
  try {
    await ghFetch(`/repos/${owner}/${repoName}/pages`, token, {
      method: 'POST',
      body: JSON.stringify({
        build_type: 'legacy',
        source: { branch: 'main', path: '/' }
      })
    });
    console.log('>> تم تفعيل استضافة GitHub Pages المجانية الدائمة تلقائيًا!');
  } catch (e) {
    if (e.status === 409) {
      console.log('>> استضافة GitHub Pages مفعّلة ومحدّثة!');
    } else {
      console.log(`>> ملاحظة حول Pages: ${e.message}`);
    }
  }

  // Set portfolio description, homepage & topics
  try {
    await ghFetch(`/repos/${owner}/${repoName}`, token, {
      method: 'PATCH',
      body: JSON.stringify({
        description: 'هوية المختار — Corporate Brand Identity System, 24 Custom PC Store Icons & Interactive Guidelines Portal (AL MUKHTAR)',
        homepage: pagesUrl
      })
    });
    await ghFetch(`/repos/${owner}/${repoName}/topics`, token, {
      method: 'PUT',
      body: JSON.stringify({
        names: [
          'brand-identity',
          'design-system',
          'arabic-typography',
          'pc-hardware',
          'svg-icons',
          'ecommerce-ui',
          'rtl',
          'github-pages'
        ]
      })
    });
  } catch {
    // Non-fatal
  }

  console.log('\n========================================================');
  console.log(`✅ المستودع على GitHub : https://github.com/${owner}/${repoName}`);
  console.log(`🌐 الرابط الدائم للموقع : ${pagesUrl}`);
  console.log('========================================================\n');
}

main().catch((err) => {
  console.error('\n❌ خطأ أثناء النشر:', err.message);
  process.exit(1);
});
