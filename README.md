<div align="center">

<img src="./assets/web/og-image.png" alt="AL MUKHTAR — هوية المختار للحواسيب والتجميعات" width="100%">

<br>

# هوية المختار — AL MUKHTAR Brand & PC Store Design System

**نظام الهوية البصرية المؤسسي وحزمة أصول وأيقونات متجر الحواسيب وتجميعات الأداء العالي**  
*Corporate Brand Identity Guidelines, Automated SVG/PNG/ICO Asset Pipeline & PC Hardware E-Commerce UI Kit*

[![Live Portal](https://img.shields.io/badge/🌐_Live_Brand_Portal-sohib--ali.github.io%2Falmukhtar--brand-B01E2B?style=for-the-badge)](https://sohib-ali.github.io/almukhtar-brand/)

![Version](https://img.shields.io/badge/Version-1.0.0-B01E2B?style=flat-square)
![Assets](https://img.shields.io/badge/Generated_Assets-205_Files-0F0D0E?style=flat-square)
![Store_Icons](https://img.shields.io/badge/Custom_PC_Icons-24_Vectors-0F0D0E?style=flat-square)
![Currencies](https://img.shields.io/badge/Pricing_UI-LYD_(د.ل)_%26_USD_($)-5B5F66?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-1F7A54?style=flat-square)

</div>

---

## نظرة عامة | Overview

يمثّل هذا المستودع المصدر الهندسي الرسمي (**Single Source of Truth**) لهوية علامة **المختار (AL MUKHTAR)** المتخصصة في الحواسيب الاحترافية، تجميعات الألعاب (Custom Gaming PCs)، ومحطات العمل (Workstations).

صُمّم الشعار والأيقونات بأشكال هندسية مسطّحة وحادة الزوايا (درع + رمح + جوهرة عنابية) بدون تدرجات معدنية أو توهّج مصطنع، لضمان أعلى درجات الوضوح من مقاس أيقونة المتصفح (`16×16px`) وأختام الليزر الأحادية حتى واجهات المتجر الإلكتروني والمطبوعات الفاخرة.

### أبرز مميزات النظام | Key Highlights
- **عائلة شعار متجاوبة (Responsive Logo Suite):** 4 صيغ قياسية (عمودي، أفقي مخصص لهيدر المتجر RTL، رمز مستقل، وأيقونة مصغرة `Micro-Mark`) × 5 أنظمة لونية، بالإضافة إلى **نسخة ختم مفرّغة هندسيًا (`evenodd` Cutout)** للطباعة أحادية اللون وحفر الليزر.
- **24 أيقونة متجر وعتاد مخصّصة (Custom PC Hardware & Store Icons):** مرسومة خصيصًا بزوايا مشطوفة (`45°`) تشمل: `CPU`، `GPU`، `RAM/NVMe`، `Custom PC Tower`، `Gaming Monitor`، `Stress Benchmark`، `LYD/USD Currency`، `Official Warranty`، وأيقونات التسوق والدفع والشحن.
- **محرك توليد آلي للأصول (`scripts/generate-assets.mjs`):** يولّد تلقائيًا **205 ملفات** بصيغ `SVG` و`PNG` شفافة عالية الدقة و`favicon.ico` متعدد المقاسات (`16/32/48px`) و4 حزم `.ZIP` جاهزة للتحميل المباشر.
- **بوابة هوية تفاعلية (`index.html`):** تطبيق ويب ثابت فائق السرعة بدون أطر ثقيلة، يدعم الوضع الداكن والفاتح، نسخ الأكواد بنقرة واحدة، التصدير كـ `PDF` للطباعة، ومعاينة حيّة لواجهة متجر البي سي بمبدّل عملات فوري (**دينار ليبي `د.ل` ⇄ دولار `$`**).

---

## معاينة سريعة للأصول | Visual Asset Preview

| الشعار العمودي (Light) | الشعار الأفقي للمتجر (RTL) | نسخة الختم المفرّغة (Stamp) |
| :---: | :---: | :---: |
| <img src="./assets/logos/png/vertical-light.png" width="210"> | <img src="./assets/logos/png/horizontal-light.png" width="280"> | <img src="./assets/logos/png/stamp-mono-black.png" width="140"> |

| شارة الأصالة | شارة الفحص الحراري |
| :---: | :---: |
| <img src="./assets/badges/png/badge-authentic.png" width="320"> | <img src="./assets/badges/png/badge-tested.png" width="320"> |

---

## لوحة الألوان المعتمدة | Brand Color System

| الاسم | الكود `HEX` | `RGB` | `CMYK` (للطباعة) | `Pantone` | الاستخدام الرئيسي |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **أسود فحمي** (Obsidian Charcoal) | `#0F0D0E` | `15, 13, 14` | `72, 68, 65, 88` | `Black 6 C` | الأسطح الداكنة، النصوص الأساسية (55%) |
| **عنابي المختار** (Signature Crimson) | `#B01E2B` | `176, 30, 43` | `18, 97, 86, 9` | `187 C` | الجوهرة، أزرار الشراء الأساسية (≤ 10%) |
| **عاجي دافئ** (Warm Ivory) | `#E9E4DA` | `233, 228, 218` | `7, 7, 13, 0` | `Warm Gray 1 C` | الخلفيات الفاتحة والشعار العكسي (35%) |
| **فولاذي تقني** (Brushed Steel) | `#7C8088` | `124, 128, 136` | `52, 43, 37, 8` | `Cool Gray 8 C` | المواصفات الثانوية على الداكن (`#5B5F66` على الفاتح) |

---

## هيكلية المستودع | Repository Structure

```text
almukhtar-brand/
├── index.html                      # بوابة دليل الهوية التفاعلية ونماذج المتجر
├── site.webmanifest                # ملف تطبيق الويب التقدمي (PWA)
├── styles/
│   └── portal.css                  # تنسيقات البوابة ودعم الطباعة (@media print)
├── scripts/
│   ├── brand-data.mjs              # الهندسة الرياضية للشعار والأيقونات الـ 24 والشارات
│   ├── generate-assets.mjs         # محرك التوليد الآلي لملفات SVG / PNG / ICO / ZIP
│   └── portal.js                   # التفاعل الحي، نسخ الأكواد، ومبدل عملات المتجر
├── tokens/
│   ├── almukhtar-tokens.css        # متغيرات CSS الجاهزة لربط المتجر الإلكتروني
│   └── almukhtar-tokens.json       # Design Tokens بصيغة JSON القياسية
├── assets/
│   ├── logos/                      # الشعارات والأختام (svg/ + png/)
│   ├── icons/                      # 24 أيقونة متجر وعتاد (svg/ + duotone/ + png/)
│   ├── badges/                     # 4 شارات ضمان رسمية للمتجر
│   ├── pattern/                    # الأنماط الهندسية للتغليف والخلفيات
│   ├── social/                     # صور الحسابات 1080x1080 والعلامات المائية
│   └── web/                        # favicon.ico, favicon.svg, PWA icons, og-image.png
└── downloads/                      # 4 حزم ZIP جاهزة للتحميل الفوري
```

---

## التشغيل والتوليد محليًا | Local Build & Preview

يتطلب **Node.js 18+** لإعادة توليد حزم الصور والأيقونات وملفات الـ ZIP:

```bash
# تثبيت حزم التوليد (@resvg/resvg-js & adm-zip)
npm install

# إعادة توليد جميع الملفات الـ 205 وحزم الـ ZIP الأربع
npm run build

# معاينة البوابة محليًا
npm run preview
```

---

## النشر على GitHub Pages | Permanent Free Hosting

المشروع مهيّأ للعمل مباشرة على **GitHub Pages** بطريقتين:
1. **مباشرة من الفرع الرئيسي (`Deploy from a branch`):** من إعدادات المستودع `Settings → Pages` اختر الفرع `main` والمجلد `/ (root)`.
2. **عبر GitHub Actions التلقائي:** يتضمن المستودع ملف `.github/workflows/pages.yml` لبناء ونشر البوابة تلقائيًا مع كل تحديث.
