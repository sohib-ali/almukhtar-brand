// ============================================================================
// AL MUKHTAR (المختار) — Brand Portal Interactive Controller
// Zero-dependency client script (works on GitHub Pages HTTPS & local file://)
// ============================================================================
(function () {
  const ICONS = [
    { id: 'cart', ar: 'سلة التسوق', en: 'Shopping Cart', cat: 'store', svg: (ac) => `<path d="M2 4 H5.5 L8.5 16 H19.5 L21.5 7 H6.2"/><polygon points="9.5,20 10.7,18.8 11.9,20 10.7,21.2" fill="${ac}" stroke="${ac}" stroke-width="1"/><polygon points="17.5,20 18.7,18.8 19.9,20 18.7,21.2" fill="${ac}" stroke="${ac}" stroke-width="1"/>` },
    { id: 'bag', ar: 'حقيبة الشراء', en: 'Shopping Bag', cat: 'store', svg: (ac) => `<polygon points="5,8 19,8 20.5,21 3.5,21"/><path d="M9 8 V5.5 L10.5 4 H13.5 L15 5.5 V8"/><polygon points="12,11.5 14,14 12,16.5 10,14" stroke="${ac}"/>` },
    { id: 'search', ar: 'البحث عن قطعة', en: 'Part Search', cat: 'store', svg: (ac) => `<polygon points="8,3 14,3 17,6 17,12 14,15 8,15 5,12 5,6"/><path d="M15.5 13.5 L21 19" stroke="${ac}"/><path d="M9 7 H13"/>` },
    { id: 'user', ar: 'حساب العميل', en: 'Account', cat: 'store', svg: (ac) => `<polygon points="12,3 15.5,5.5 15.5,9.5 12,12 8.5,9.5 8.5,5.5"/><path d="M4 21 L6 16 H18 L20 21"/><path d="M12 14.5 V18" stroke="${ac}"/>` },
    { id: 'wishlist', ar: 'المفضلة', en: 'Saved Builds', cat: 'store', svg: (ac) => `<polygon points="12,20.5 3.5,12 3.5,7 7,4 10.5,4 12,6.2 13.5,4 17,4 20.5,7 20.5,12"/><polygon points="12,9.5 14,12 12,14.5 10,12" stroke="${ac}"/>` },
    { id: 'discount', ar: 'عروض التجميعات', en: 'Bundle Offer', cat: 'store', svg: (ac) => `<polygon points="3,11 11,3 20,3 20,12 12,20"/><polygon points="15.5,7.5 16.5,6.5 17.5,7.5 16.5,8.5" stroke="${ac}"/><path d="M9 14 L14 9" stroke="${ac}"/>` },
    { id: 'filter', ar: 'فلترة المواصفات', en: 'Spec Filter', cat: 'store', svg: (ac) => `<polygon points="3,5 21,5 14,12.5 14,18.5 10,20.5 10,12.5"/><path d="M7 8 H17" stroke="${ac}"/>` },

    { id: 'pc-build', ar: 'تجميعات PC', en: 'Custom PC Tower', cat: 'hardware', svg: (ac) => `<polygon points="6,3 18,3 19,4 19,20 18,21 6,21 5,20 5,4"/><path d="M9 7 H15"/><path d="M9 10 H15"/><polygon points="12,13 14.5,15.5 12,18 9.5,15.5" stroke="${ac}"/><path d="M7 21 V22.5 M17 21 V22.5"/>` },
    { id: 'cpu', ar: 'المعالجات CPU', en: 'Processor', cat: 'hardware', svg: (ac) => `<polygon points="7,6 17,6 18,7 18,17 17,18 7,18 6,17 6,7"/><polygon points="12,9.5 14.5,12 12,14.5 9.5,12" stroke="${ac}"/><path d="M9 3 V6 M12 3 V6 M15 3 V6 M9 18 V21 M12 18 V21 M15 18 V21 M3 9 H6 M3 12 H6 M3 15 H6 M18 9 H21 M18 12 H21 M18 15 H21"/>` },
    { id: 'gpu', ar: 'كروت الشاشة GPU', en: 'Graphics Card', cat: 'hardware', svg: (ac) => `<path d="M2 5 V19 M2 17 H5"/><polygon points="5,6 21,6 22,7 22,15 21,16 5,16"/><polygon points="9.5,8.8 11.7,11 9.5,13.2 7.3,11" stroke="${ac}"/><polygon points="17,8.8 19.2,11 17,13.2 14.8,11"/><path d="M7 16 V18.5 H16 V16"/>` },
    { id: 'ram', ar: 'الذاكرة والتخزين', en: 'RAM / NVMe SSD', cat: 'hardware', svg: (ac) => `<polygon points="3,7 21,7 21,15 15,15 14,13.5 13,15 3,15"/><path d="M6 10 V12 M10 10 V12 M14 10 V12 M18 10 V12" stroke="${ac}"/><path d="M5 15 V18 M8 15 V18 M11 15 V18 M16 15 V18 M19 15 V18"/>` },
    { id: 'monitor', ar: 'الشاشات والطرفيات', en: 'Gaming Display', cat: 'hardware', svg: (ac) => `<polygon points="3,4 21,4 21,16 3,16"/><path d="M12 16 V20 M8 20 H16"/><path d="M6.5 12 L10.5 8 L13.5 11 L17.5 7" stroke="${ac}"/>` },

    { id: 'shipping', ar: 'شحن مؤمّن وسريع', en: 'Express Delivery', cat: 'service', svg: (ac) => `<polygon points="2,6 15,6 15,16 2,16"/><polygon points="15,9 19,9 22,12 22,16 15,16"/><polygon points="7,17.5 8.5,16 10,17.5 8.5,19" stroke="${ac}"/><polygon points="17.5,17.5 19,16 20.5,17.5 19,19" stroke="${ac}"/><path d="M1 10 H4 M1 13 H3" stroke="${ac}"/>` },
    { id: 'track', ar: 'تتبع الطلب', en: 'Order Tracking', cat: 'service', svg: (ac) => `<polygon points="12,2.5 18.5,6.5 18.5,12.5 12,21 5.5,12.5 5.5,6.5"/><polygon points="12,7.5 14.5,10 12,12.5 9.5,10" stroke="${ac}"/>` },
    { id: 'return', ar: 'استرجاع واستبدال', en: 'Warranty Exchange', cat: 'service', svg: (ac) => `<path d="M5 9 H17 L20 12 V17 L17 19 H7"/><path d="M8 6 L5 9 L8 12" stroke="${ac}"/><path d="M12 13.5 H16"/>` },
    { id: 'support', ar: 'دعم فني وصيانة', en: 'Hardware Support', cat: 'service', svg: (ac) => `<path d="M4 13 V10 L7 5 H17 L20 10 V13"/><polygon points="4,12 7,12 7,17 4,17"/><polygon points="17,12 20,12 20,17 17,17"/><path d="M17 17 L14 20 H11" stroke="${ac}"/>` },
    { id: 'whatsapp', ar: 'طلب سريع واتساب', en: 'Quick Chat Order', cat: 'service', svg: (ac) => `<polygon points="4,4 20,4 20,17 9,17 5,20.5 5,17 4,17"/><path d="M8.5 9.5 L11 12 L15.5 8" stroke="${ac}"/>` },

    { id: 'shield-check', ar: 'ضمان المختار الرسمي', en: 'Official Warranty', cat: 'trust', svg: (ac) => `<polygon points="12,2.5 20,5.5 20,12.5 12,21 4,12.5 4,5.5"/><path d="M8.5 11.5 L11 14 L15.8 8.8" stroke="${ac}"/>` },
    { id: 'benchmark', ar: 'فحص الأداء والحرارة', en: 'Stress Benchmark', cat: 'trust', svg: (ac) => `<polygon points="4,17 4,9 8,5 16,5 20,9 20,17"/><path d="M12 15 L15.5 9.5" stroke="${ac}"/><path d="M7 17 H17"/><path d="M8 8 V9.5 M12 7 V8.5 M16 8 V9.5"/>` },
    { id: 'bestseller', ar: 'جوهرة المختار', en: 'Top Tier Pick', cat: 'trust', svg: (ac) => `<polygon points="12,3 20,12 12,21 4,12"/><polygon points="12,7.5 15.5,12 12,16.5 8.5,12" stroke="${ac}"/>` },
    { id: 'verified', ar: 'قطعة أصلية 100%', en: 'Verified Genuine', cat: 'trust', svg: (ac) => `<polygon points="12,2.5 15,4.5 18.5,4.5 19.5,8 21.5,11 19.5,14 18.5,17.5 15,17.5 12,19.5 9,17.5 5.5,17.5 4.5,14 2.5,11 4.5,8 5.5,4.5 9,4.5"/><path d="M8.5 11.5 L11 14 L15.5 9" stroke="${ac}"/>` },

    { id: 'cod', ar: 'الدفع عند الاستلام', en: 'Cash on Delivery', cat: 'payment', svg: (ac) => `<polygon points="3,6 21,6 21,16 3,16"/><polygon points="12,9 14.5,11 12,13 9.5,11" stroke="${ac}"/><path d="M6 9 V13 M18 9 V13 M7 19 H17"/>` },
    { id: 'secure-pay', ar: 'دفع إلكتروني آمن', en: 'Secure Card Payment', cat: 'payment', svg: (ac) => `<polygon points="3,5.5 21,5.5 21,16.5 3,16.5"/><path d="M3 9.5 H21"/><path d="M6.5 13 H10.5" stroke="${ac}"/><polygon points="17.5,13 18.8,14.2 21,11.8" stroke="${ac}"/>` },
    { id: 'currency', ar: 'دينار / دولار', en: 'LYD / USD Switch', cat: 'payment', svg: (ac) => `<polygon points="3,4 13,4 13,14 3,14"/><polygon points="11,10 21,10 21,20 11,20"/><path d="M16 12.5 V17.5 M14.5 14 H17.5" stroke="${ac}"/><path d="M6 9 H10"/>` }
  ];

  // Toast helper
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
  }

  function copyText(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(`تم النسخ: ${label || text}`));
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      showToast(`تم النسخ: ${label || text}`);
    }
  }

  // Theme Toggle
  const rootEl = document.documentElement;
  const savedTheme = localStorage.getItem('mk-theme');
  if (savedTheme) rootEl.setAttribute('data-theme', savedTheme);

  document.querySelectorAll('[data-toggle-theme]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = rootEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      rootEl.setAttribute('data-theme', next);
      localStorage.setItem('mk-theme', next);
      btn.textContent = next === 'dark' ? 'الوضع الفاتح ☀' : 'الوضع الداكن ☾';
    });
  });

  // Logo Variant Switcher
  const logoVariantMeta = {
    dark: { stage: 'stage-dark', label: 'النسخة الداكنة الأساسية (عاجي + عنابي على فحمي)' },
    light: { stage: 'stage-light', label: 'النسخة الفاتحة (فحمي + عنابي على عاجي)' },
    crimson: { stage: 'stage-crimson', label: 'النسخة العنابية المفرّغة (تباين عالٍ بدون تفاصيل معتمة)' },
    'mono-black': { stage: 'stage-white', label: 'ختم أحادي أسود مفرّغ (للأختام والفواتير والليزر)' },
    'mono-white': { stage: 'stage-checker', label: 'ختم أحادي أبيض مفرّغ (للصور الداكنة والعلامة المائية)' }
  };

  function setLogoVariant(variant) {
    const info = logoVariantMeta[variant] || logoVariantMeta.dark;
    document.querySelectorAll('[data-logo-tab]').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-logo-tab') === variant);
    });
    document.querySelectorAll('[data-logo-slot]').forEach((slot) => {
      const type = slot.getAttribute('data-logo-slot'); // vertical | horizontal | mark
      const stage = slot.querySelector('.logo-stage');
      const img = slot.querySelector('img');
      const svgBtn = slot.querySelector('[data-dl-svg]');
      const pngBtn = slot.querySelector('[data-dl-png]');
      const subLabel = slot.querySelector('[data-variant-desc]');
      if (stage) {
        stage.className = `logo-stage ${info.stage}`;
      }
      if (img) {
        img.src = type === 'mark'
          ? `./assets/logos/svg/mark-${variant}.svg`
          : `./assets/logos/png/${type}-${variant}.png`;
      }
      if (svgBtn) svgBtn.href = `./assets/logos/svg/${type}-${variant}.svg`;
      if (pngBtn) pngBtn.href = `./assets/logos/png/${type}-${variant}.png`;
      if (subLabel) subLabel.textContent = info.label;
    });
  }

  document.querySelectorAll('[data-logo-tab]').forEach((btn) => {
    btn.addEventListener('click', () => setLogoVariant(btn.getAttribute('data-logo-tab')));
  });

  // 24 Store Icons Interactive Explorer
  const iconsGrid = document.getElementById('iconsGrid');
  let iconFilter = 'all';
  let iconStyle = 'duotone'; // 'duotone' | 'mono'
  let iconBg = 'light'; // 'light' | 'dark'

  function makeSvgMarkup(icon, forCopy = false) {
    const stroke = forCopy && iconStyle === 'mono'
      ? 'currentColor'
      : (iconBg === 'dark' ? '#E9E4DA' : '#0F0D0E');
    const accent = iconStyle === 'duotone'
      ? '#B01E2B'
      : stroke;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="${stroke}" stroke-width="1.75" stroke-linecap="square" stroke-linejoin="miter">${icon.svg(accent)}</svg>`;
  }

  function renderIcons() {
    if (!iconsGrid) return;
    const filtered = iconFilter === 'all' ? ICONS : ICONS.filter((i) => i.cat === iconFilter);
    iconsGrid.innerHTML = filtered
      .map((icon) => {
        const previewSvg = makeSvgMarkup(icon, false).replace('width="24" height="24"', 'width="32" height="32"');
        const dlFolder = iconStyle === 'duotone'
          ? (iconBg === 'dark' ? 'duotone-light' : 'duotone-dark')
          : 'svg';
        return `
          <div class="icon-card ${iconBg === 'dark' ? 'dark-preview' : ''}">
            <div class="icon-preview">${previewSvg}</div>
            <div class="icon-name-ar">${icon.ar}</div>
            <div class="icon-name-en">${icon.en}</div>
            <div class="icon-actions">
              <button type="button" data-copy-icon="${icon.id}" title="نسخ كود SVG">نسخ SVG</button>
              <a href="./assets/icons/${dlFolder}/${icon.id}.svg" download="${icon.id}.svg">SVG</a>
              <a href="./assets/icons/png/96/${icon.id}.png" download="${icon.id}-96.png">PNG</a>
            </div>
          </div>`;
      })
      .join('');
  }

  document.querySelectorAll('[data-icon-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      iconFilter = btn.getAttribute('data-icon-cat');
      document.querySelectorAll('[data-icon-cat]').forEach((b) => b.classList.toggle('active', b === btn));
      renderIcons();
    });
  });

  const styleToggleBtn = document.getElementById('toggleIconStyle');
  if (styleToggleBtn) {
    styleToggleBtn.addEventListener('click', () => {
      iconStyle = iconStyle === 'duotone' ? 'mono' : 'duotone';
      styleToggleBtn.textContent = iconStyle === 'duotone' ? 'النمط: ثنائي اللون (عنابي)' : 'النمط: أحادي اللون';
      renderIcons();
    });
  }

  const bgToggleBtn = document.getElementById('toggleIconBg');
  if (bgToggleBtn) {
    bgToggleBtn.addEventListener('click', () => {
      iconBg = iconBg === 'light' ? 'dark' : 'light';
      bgToggleBtn.textContent = iconBg === 'light' ? 'الخلفية: عاجية' : 'الخلفية: داكنة';
      renderIcons();
    });
  }

  if (iconsGrid) {
    iconsGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-copy-icon]');
      if (!btn) return;
      const icon = ICONS.find((i) => i.id === btn.getAttribute('data-copy-icon'));
      if (icon) copyText(makeSvgMarkup(icon, true), `أيقونة ${icon.ar}`);
    });
    renderIcons();
  }

  // Click-to-copy color chips & code snippets
  document.addEventListener('click', (e) => {
    const chip = e.target.closest('[data-copy-val]');
    if (chip) {
      copyText(chip.getAttribute('data-copy-val'), chip.getAttribute('data-copy-val'));
      return;
    }
    const codeBtn = e.target.closest('[data-copy-target]');
    if (codeBtn) {
      const target = document.getElementById(codeBtn.getAttribute('data-copy-target'));
      if (target) copyText(target.textContent, 'الكود البرمجي');
    }
  });

  // Store Currency Switcher (LYD <-> USD) & Live Cart Counter
  let currency = 'LYD';
  let cartCount = 0;
  const cartBadge = document.getElementById('storeCartCount');

  function updateStorePrices() {
    document.querySelectorAll('[data-price-lyd]').forEach((el) => {
      const lyd = el.getAttribute('data-price-lyd');
      const usd = el.getAttribute('data-price-usd');
      const mainEl = el.querySelector('.pc-price');
      const subEl = el.querySelector('.pc-subprice');
      if (currency === 'LYD') {
        if (mainEl) mainEl.textContent = `${lyd} د.ل`;
        if (subEl) subEl.textContent = `أو $${usd} USD`;
      } else {
        if (mainEl) mainEl.textContent = `$${usd}`;
        if (subEl) subEl.textContent = `يعادل ${lyd} د.ل`;
      }
    });
    document.querySelectorAll('[data-cur]').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-cur') === currency);
    });
  }

  document.querySelectorAll('[data-cur]').forEach((btn) => {
    btn.addEventListener('click', () => {
      currency = btn.getAttribute('data-cur');
      updateStorePrices();
    });
  });

  document.querySelectorAll('[data-add-cart]').forEach((btn) => {
    btn.addEventListener('click', () => {
      cartCount++;
      if (cartBadge) cartBadge.textContent = String(cartCount);
      showToast(`تمت إضافة "${btn.getAttribute('data-add-cart')}" إلى سلة المعاينة`);
    });
  });

  // Code Snippets Tabs
  document.querySelectorAll('[data-code-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-code-tab');
      document.querySelectorAll('[data-code-tab]').forEach((b) => b.classList.toggle('active', b === btn));
      document.querySelectorAll('[data-code-pane]').forEach((p) => {
        p.style.display = p.id === targetId ? 'block' : 'none';
      });
    });
  });

  // Active Sidebar Link on Scroll
  const navLinks = document.querySelectorAll('.side-nav a');
  const sections = Array.from(navLinks)
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === id));
          }
        }
      },
      { rootMargin: '-25% 0px -65% 0px' }
    );
    sections.forEach((sec) => observer.observe(sec));
  }
})();
