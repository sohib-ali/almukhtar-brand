// ============================================================================
// AL MUKHTAR (المختار) — Brand Identity Master Geometry, Icons & Assets Source
// PC Hardware, Custom Builds & Workstations Brand System
// ============================================================================

export const PALETTES = {
  dark: {
    id: 'dark',
    labelAr: 'النسخة الداكنة (أساسية)',
    labelEn: 'Dark Mode',
    fg: '#E9E4DA',
    ac: '#B01E2B',
    bg: '#0F0D0E',
    sub: '#7C8088',
    cutout: false
  },
  light: {
    id: 'light',
    labelAr: 'النسخة الفاتحة (العاجية)',
    labelEn: 'Light Mode',
    fg: '#0F0D0E',
    ac: '#B01E2B',
    bg: '#E9E4DA',
    sub: '#5B5F66',
    cutout: false
  },
  crimson: {
    id: 'crimson',
    labelAr: 'النسخة العنابية (عالية التباين)',
    labelEn: 'Crimson Edition',
    fg: '#E9E4DA',
    ac: '#E9E4DA',
    bg: '#B01E2B',
    sub: '#E9E4DA',
    cutout: true
  },
  'mono-black': {
    id: 'mono-black',
    labelAr: 'ختم / طباعة أحادي أسود',
    labelEn: 'Monochrome Black Stamp',
    fg: '#000000',
    ac: '#000000',
    bg: '#FFFFFF',
    sub: '#000000',
    cutout: true
  },
  'mono-white': {
    id: 'mono-white',
    labelAr: 'ختم / علامة مائية أبيض',
    labelEn: 'Monochrome White Stamp',
    fg: '#FFFFFF',
    ac: '#FFFFFF',
    bg: '#0F0D0E',
    sub: '#FFFFFF',
    cutout: true
  }
};

/**
 * Optical Master Mark (200x200 Grid)
 * - Widened 8-unit breathing channels between gem, spear, and shield wings
 * - Strengthened lower spear taper for sub-32px legibility
 * - True evenodd cutouts for single-color stamps & crimson background
 */
export function renderMarkInner({ fg, ac, cutout = false }) {
  if (cutout) {
    return `
  <path fill="${fg}" fill-rule="evenodd" d="M16 36 L84 57 V150 L16 108 Z M30 57 V101 L70 126 V69 Z"/>
  <path fill="${fg}" fill-rule="evenodd" d="M184 36 L116 57 V150 L184 108 Z M170 57 V101 L130 126 V69 Z"/>
  <path fill="${fg}" d="M100 38 L108 66 L100 186 L92 66 Z"/>
  <path fill="${fg}" d="M100 4 L112 17 L100 30 L88 17 Z"/>`;
  }
  return `
  <path fill="${fg}" d="M16 36 L84 57 V150 L16 108 Z"/>
  <path fill="${fg}" d="M184 36 L116 57 V150 L184 108 Z"/>
  <path fill="${ac}" d="M30 57 L70 69 V126 L30 101 Z"/>
  <path fill="${ac}" d="M170 57 L130 69 V126 L170 101 Z"/>
  <path fill="${fg}" d="M100 38 L108 66 L100 186 L92 66 Z"/>
  <path fill="${ac}" d="M100 4 L112 17 L100 30 L88 17 Z"/>`;
}

export function buildMarkSvg(paletteKey, { withBg = false, padding = 0 } = {}) {
  const p = PALETTES[paletteKey];
  const size = 200 + padding * 2;
  const bgRect = withBg
    ? `<rect width="${size}" height="${size}" rx="${Math.round(size * 0.22)}" fill="${p.bg}"/>`
    : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="AL MUKHTAR Brandmark">${bgRect}<g transform="translate(${padding},${padding})">${renderMarkInner(p)}
</g></svg>`;
}

/**
 * Pixel-snapped Micro Mark (32x32 Grid) engineered specifically for 16px-24px favicons
 */
export function buildMicroMarkSvg(paletteKey = 'dark', { roundedBg = true } = {}) {
  const p = PALETTES[paletteKey];
  const bg = roundedBg
    ? `<rect width="32" height="32" rx="7" fill="${p.bg}"/>`
    : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" role="img" aria-label="AL MUKHTAR Favicon">${bg}
  <path fill="${p.fg}" d="M3 8 L12.5 11 V23.5 L3 17.5 Z"/>
  <path fill="${p.fg}" d="M29 8 L19.5 11 V23.5 L29 17.5 Z"/>
  <path fill="${p.fg}" d="M16 10 L18 14.5 L16 29.5 L14 14.5 Z"/>
  <path fill="${p.ac}" d="M16 2 L19 5 L16 8 L13 5 Z"/>
</svg>`;
}

const FONT_STYLE_BLOCK = `
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Reem+Kufi:wght@700&amp;family=IBM+Plex+Sans:wght@600;700&amp;display=swap');
  </style>`;

/**
 * Vertical Stacked Lockup (420x352)
 */
export function buildVerticalLockupSvg(paletteKey, { withBg = false } = {}) {
  const p = PALETTES[paletteKey];
  const bgRect = withBg ? `<rect width="420" height="352" rx="12" fill="${p.bg}"/>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 352" width="420" height="352" role="img" aria-label="المختار AL MUKHTAR">${FONT_STYLE_BLOCK}${bgRect}
  <g transform="translate(125, 22) scale(0.85)">${renderMarkInner(p)}
  </g>
  <text x="210" y="264" text-anchor="middle" fill="${p.fg}" font-family="'Reem Kufi', sans-serif" font-weight="700" font-size="68">المختار</text>
  <text x="153" y="310" text-anchor="end" fill="${p.fg}" font-family="'IBM Plex Sans', sans-serif" font-weight="600" font-size="15" letter-spacing="5">AL</text>
  <rect x="163" y="303" width="16" height="3.2" fill="${p.ac}"/>
  <text x="190" y="310" text-anchor="start" fill="${p.fg}" font-family="'IBM Plex Sans', sans-serif" font-weight="600" font-size="15" letter-spacing="5">MUKHTAR</text>
</svg>`;
}

/**
 * Horizontal Store Header Lockup — RTL (364x128)
 * Shield sits on the right (RTL start), crisp typography right-aligns to a clean architectural axis
 */
export function buildHorizontalLockupSvg(paletteKey, { withBg = false } = {}) {
  const p = PALETTES[paletteKey];
  const bgRect = withBg ? `<rect width="364" height="128" rx="10" fill="${p.bg}"/>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 364 128" width="364" height="128" role="img" aria-label="المختار AL MUKHTAR">${FONT_STYLE_BLOCK}${bgRect}
  <g transform="translate(242, 14) scale(0.5)">${renderMarkInner(p)}
  </g>
  <line x1="220" y1="24" x2="220" y2="104" stroke="${p.ac}" stroke-width="2" opacity="0.75"/>
  <text x="198" y="68" text-anchor="end" fill="${p.fg}" font-family="'Reem Kufi', sans-serif" font-weight="700" font-size="52">المختار</text>
  <text x="72" y="102" text-anchor="end" fill="${p.fg}" font-family="'IBM Plex Sans', sans-serif" font-weight="600" font-size="13" letter-spacing="4">AL</text>
  <rect x="81" y="96" width="14" height="3" fill="${p.ac}"/>
  <text x="198" y="102" text-anchor="end" fill="${p.fg}" font-family="'IBM Plex Sans', sans-serif" font-weight="600" font-size="13" letter-spacing="4">MUKHTAR</text>
</svg>`;
}

/**
 * 24 Custom Chamfered PC & E-Commerce UI Icons (24x24 Grid)
 * Sharp geometric bevels inspired by Al-Mukhtar shield & ruby diamond.
 */
export const STORE_ICONS = [
  {
    id: 'cart',
    nameAr: 'سلة التسوق',
    nameEn: 'Shopping Cart',
    category: 'store',
    body: (ac) => `
      <path d="M2 4 H5.5 L8.5 16 H19.5 L21.5 7 H6.2"/>
      <polygon points="9.5,20 10.7,18.8 11.9,20 10.7,21.2" fill="${ac}" stroke="${ac}" stroke-width="1"/>
      <polygon points="17.5,20 18.7,18.8 19.9,20 18.7,21.2" fill="${ac}" stroke="${ac}" stroke-width="1"/>`
  },
  {
    id: 'bag',
    nameAr: 'حقيبة الشراء',
    nameEn: 'Shopping Bag',
    category: 'store',
    body: (ac) => `
      <polygon points="5,8 19,8 20.5,21 3.5,21"/>
      <path d="M9 8 V5.5 L10.5 4 H13.5 L15 5.5 V8"/>
      <polygon points="12,11.5 14,14 12,16.5 10,14" stroke="${ac}"/>`
  },
  {
    id: 'search',
    nameAr: 'البحث عن قطعة',
    nameEn: 'Part Search',
    category: 'store',
    body: (ac) => `
      <polygon points="8,3 14,3 17,6 17,12 14,15 8,15 5,12 5,6"/>
      <path d="M15.5 13.5 L21 19" stroke="${ac}"/>
      <path d="M9 7 H13"/>`
  },
  {
    id: 'user',
    nameAr: 'حساب العميل',
    nameEn: 'Account',
    category: 'store',
    body: (ac) => `
      <polygon points="12,3 15.5,5.5 15.5,9.5 12,12 8.5,9.5 8.5,5.5"/>
      <path d="M4 21 L6 16 H18 L20 21"/>
      <path d="M12 14.5 V18" stroke="${ac}"/>`
  },
  {
    id: 'wishlist',
    nameAr: 'المفضلة',
    nameEn: 'Saved Builds',
    category: 'store',
    body: (ac) => `
      <polygon points="12,20.5 3.5,12 3.5,7 7,4 10.5,4 12,6.2 13.5,4 17,4 20.5,7 20.5,12"/>
      <polygon points="12,9.5 14,12 12,14.5 10,12" stroke="${ac}"/>`
  },
  {
    id: 'pc-build',
    nameAr: 'تجميعات PC',
    nameEn: 'Custom PC Tower',
    category: 'hardware',
    body: (ac) => `
      <polygon points="6,3 18,3 19,4 19,20 18,21 6,21 5,20 5,4"/>
      <path d="M9 7 H15"/>
      <path d="M9 10 H15"/>
      <polygon points="12,13 14.5,15.5 12,18 9.5,15.5" stroke="${ac}"/>
      <path d="M7 21 V22.5 M17 21 V22.5"/>`
  },
  {
    id: 'cpu',
    nameAr: 'المعالجات CPU',
    nameEn: 'Processor',
    category: 'hardware',
    body: (ac) => `
      <polygon points="7,6 17,6 18,7 18,17 17,18 7,18 6,17 6,7"/>
      <polygon points="12,9.5 14.5,12 12,14.5 9.5,12" stroke="${ac}"/>
      <path d="M9 3 V6 M12 3 V6 M15 3 V6 M9 18 V21 M12 18 V21 M15 18 V21 M3 9 H6 M3 12 H6 M3 15 H6 M18 9 H21 M18 12 H21 M18 15 H21"/>`
  },
  {
    id: 'gpu',
    nameAr: 'كروت الشاشة GPU',
    nameEn: 'Graphics Card',
    category: 'hardware',
    body: (ac) => `
      <path d="M2 5 V19 M2 17 H5"/>
      <polygon points="5,6 21,6 22,7 22,15 21,16 5,16"/>
      <polygon points="9.5,8.8 11.7,11 9.5,13.2 7.3,11" stroke="${ac}"/>
      <polygon points="17,8.8 19.2,11 17,13.2 14.8,11"/>
      <path d="M7 16 V18.5 H16 V16"/>`
  },
  {
    id: 'ram',
    nameAr: 'الذاكرة والتخزين',
    nameEn: 'RAM / NVMe SSD',
    category: 'hardware',
    body: (ac) => `
      <polygon points="3,7 21,7 21,15 15,15 14,13.5 13,15 3,15"/>
      <path d="M6 10 V12 M10 10 V12 M14 10 V12 M18 10 V12" stroke="${ac}"/>
      <path d="M5 15 V18 M8 15 V18 M11 15 V18 M16 15 V18 M19 15 V18"/>`
  },
  {
    id: 'monitor',
    nameAr: 'الشاشات والطرفيات',
    nameEn: 'Gaming Display',
    category: 'hardware',
    body: (ac) => `
      <polygon points="3,4 21,4 21,16 3,16"/>
      <path d="M12 16 V20 M8 20 H16"/>
      <path d="M6.5 12 L10.5 8 L13.5 11 L17.5 7" stroke="${ac}"/>`
  },
  {
    id: 'shipping',
    nameAr: 'شحن مؤمّن وسريع',
    nameEn: 'Express Delivery',
    category: 'service',
    body: (ac) => `
      <polygon points="2,6 15,6 15,16 2,16"/>
      <polygon points="15,9 19,9 22,12 22,16 15,16"/>
      <polygon points="7,17.5 8.5,16 10,17.5 8.5,19" stroke="${ac}"/>
      <polygon points="17.5,17.5 19,16 20.5,17.5 19,19" stroke="${ac}"/>
      <path d="M1 10 H4 M1 13 H3" stroke="${ac}"/>`
  },
  {
    id: 'track',
    nameAr: 'تتبع الطلب',
    nameEn: 'Order Tracking',
    category: 'service',
    body: (ac) => `
      <polygon points="12,2.5 18.5,6.5 18.5,12.5 12,21 5.5,12.5 5.5,6.5"/>
      <polygon points="12,7.5 14.5,10 12,12.5 9.5,10" stroke="${ac}"/>`
  },
  {
    id: 'shield-check',
    nameAr: 'ضمان المختار الرسمي',
    nameEn: 'Official Warranty',
    category: 'trust',
    body: (ac) => `
      <polygon points="12,2.5 20,5.5 20,12.5 12,21 4,12.5 4,5.5"/>
      <path d="M8.5 11.5 L11 14 L15.8 8.8" stroke="${ac}"/>`
  },
  {
    id: 'benchmark',
    nameAr: 'فحص الأداء والحرارة',
    nameEn: 'Stress Benchmark',
    category: 'trust',
    body: (ac) => `
      <polygon points="4,17 4,9 8,5 16,5 20,9 20,17"/>
      <path d="M12 15 L15.5 9.5" stroke="${ac}"/>
      <path d="M7 17 H17"/>
      <path d="M8 8 V9.5 M12 7 V8.5 M16 8 V9.5"/>`
  },
  {
    id: 'cod',
    nameAr: 'الدفع عند الاستلام',
    nameEn: 'Cash on Delivery',
    category: 'payment',
    body: (ac) => `
      <polygon points="3,6 21,6 21,16 3,16"/>
      <polygon points="12,9 14.5,11 12,13 9.5,11" stroke="${ac}"/>
      <path d="M6 9 V13 M18 9 V13 M7 19 H17"/>`
  },
  {
    id: 'secure-pay',
    nameAr: 'دفع إلكتروني آمن',
    nameEn: 'Secure Card Payment',
    category: 'payment',
    body: (ac) => `
      <polygon points="3,5.5 21,5.5 21,16.5 3,16.5"/>
      <path d="M3 9.5 H21"/>
      <path d="M6.5 13 H10.5" stroke="${ac}"/>
      <polygon points="17.5,13 18.8,14.2 21,11.8" stroke="${ac}"/>`
  },
  {
    id: 'currency',
    nameAr: 'دينار / دولار',
    nameEn: 'LYD / USD Switch',
    category: 'payment',
    body: (ac) => `
      <polygon points="3,4 13,4 13,14 3,14"/>
      <polygon points="11,10 21,10 21,20 11,20"/>
      <path d="M16 12.5 V17.5 M14.5 14 H17.5" stroke="${ac}"/>
      <path d="M6 9 H10"/>`
  },
  {
    id: 'return',
    nameAr: 'استرجاع واستبدال',
    nameEn: 'Warranty Exchange',
    category: 'service',
    body: (ac) => `
      <path d="M5 9 H17 L20 12 V17 L17 19 H7"/>
      <path d="M8 6 L5 9 L8 12" stroke="${ac}"/>
      <path d="M12 13.5 H16"/>`
  },
  {
    id: 'bestseller',
    nameAr: 'جوهرة المختار',
    nameEn: 'Top Tier Pick',
    category: 'trust',
    body: (ac) => `
      <polygon points="12,3 20,12 12,21 4,12"/>
      <polygon points="12,7.5 15.5,12 12,16.5 8.5,12" stroke="${ac}"/>`
  },
  {
    id: 'discount',
    nameAr: 'عروض التجميعات',
    nameEn: 'Bundle Offer',
    category: 'store',
    body: (ac) => `
      <polygon points="3,11 11,3 20,3 20,12 12,20"/>
      <polygon points="15.5,7.5 16.5,6.5 17.5,7.5 16.5,8.5" stroke="${ac}"/>
      <path d="M9 14 L14 9" stroke="${ac}"/>`
  },
  {
    id: 'support',
    nameAr: 'دعم فني وصيانة',
    nameEn: 'Hardware Support',
    category: 'service',
    body: (ac) => `
      <path d="M4 13 V10 L7 5 H17 L20 10 V13"/>
      <polygon points="4,12 7,12 7,17 4,17"/>
      <polygon points="17,12 20,12 20,17 17,17"/>
      <path d="M17 17 L14 20 H11" stroke="${ac}"/>`
  },
  {
    id: 'whatsapp',
    nameAr: 'طلب سريع واتساب',
    nameEn: 'Quick Chat Order',
    category: 'service',
    body: (ac) => `
      <polygon points="4,4 20,4 20,17 9,17 5,20.5 5,17 4,17"/>
      <path d="M8.5 9.5 L11 12 L15.5 8" stroke="${ac}"/>`
  },
  {
    id: 'filter',
    nameAr: 'فلترة المواصفات',
    nameEn: 'Spec Filter',
    category: 'store',
    body: (ac) => `
      <polygon points="3,5 21,5 14,12.5 14,18.5 10,20.5 10,12.5"/>
      <path d="M7 8 H17" stroke="${ac}"/>`
  },
  {
    id: 'verified',
    nameAr: 'قطعة أصلية 100%',
    nameEn: 'Verified Genuine',
    category: 'trust',
    body: (ac) => `
      <polygon points="12,2.5 15,4.5 18.5,4.5 19.5,8 21.5,11 19.5,14 18.5,17.5 15,17.5 12,19.5 9,17.5 5.5,17.5 4.5,14 2.5,11 4.5,8 5.5,4.5 9,4.5"/>
      <path d="M8.5 11.5 L11 14 L15.5 9" stroke="${ac}"/>`
  }
];

export function buildIconSvg(icon, { stroke = 'currentColor', accent = 'currentColor', size = 24 } = {}) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="${stroke}" stroke-width="1.75" stroke-linecap="square" stroke-linejoin="miter" role="img" aria-label="${icon.nameEn}">${icon.body(accent)}
</svg>`;
}

/**
 * 4 Official Store & Hardware Warranty Badges (260x84)
 */
export const STORE_BADGES = [
  {
    id: 'badge-authentic',
    titleAr: 'قطع أصلية معتمدة',
    subtitleEn: '100% GENUINE HARDWARE',
    variant: 'dark'
  },
  {
    id: 'badge-tested',
    titleAr: 'تجميعة مفحوصة 24 ساعة',
    subtitleEn: 'THERMAL &amp; STRESS TESTED',
    variant: 'light'
  },
  {
    id: 'badge-warranty',
    titleAr: 'ضمان المختار الرسمي',
    subtitleEn: 'OFFICIAL STORE WARRANTY',
    variant: 'crimson'
  },
  {
    id: 'badge-edition',
    titleAr: 'إصدار المختار الاحترافي',
    subtitleEn: 'PRO WORKSTATION SERIES',
    variant: 'dark'
  }
];

export function buildBadgeSvg(badge) {
  const p = PALETTES[badge.variant];
  const borderCol = badge.variant === 'crimson' ? '#E9E4DA' : p.ac;
  const subCol = badge.variant === 'crimson' ? '#E9E4DA' : (badge.variant === 'light' ? '#5B5F66' : '#9B9E9F');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 84" width="300" height="84" role="img" aria-label="${badge.titleAr}">${FONT_STYLE_BLOCK}
  <polygon points="10,2 290,2 298,10 298,74 290,82 10,82 2,74 2,10" fill="${p.bg}" stroke="${borderCol}" stroke-width="2"/>
  <g transform="translate(232, 14) scale(0.28)">${renderMarkInner(p)}
  </g>
  <line x1="220" y1="18" x2="220" y2="66" stroke="${borderCol}" stroke-width="1.5" opacity="0.5"/>
  <text x="206" y="40" text-anchor="end" fill="${p.fg}" font-family="'IBM Plex Sans Arabic', sans-serif" font-weight="700" font-size="17">${badge.titleAr}</text>
  <text x="206" y="61" text-anchor="end" fill="${subCol}" font-family="'IBM Plex Sans', sans-serif" font-weight="600" font-size="9.2" letter-spacing="1.5">${badge.subtitleEn}</text>
</svg>`;
}

/**
 * Seamless Geometric Packaging / Wrap Pattern (160x160 Tile)
 */
export function buildPatternSvg(mode = 'dark') {
  const bg = mode === 'dark' ? '#0F0D0E' : '#E9E4DA';
  const stroke = mode === 'dark' ? '#241F21' : '#D5CEC2';
  const gem = mode === 'dark' ? '#B01E2B' : '#B01E2B';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160" width="160" height="160">
  <rect width="160" height="160" fill="${bg}"/>
  <g fill="none" stroke="${stroke}" stroke-width="1.2">
    <polygon points="80,8 152,80 80,152 8,80"/>
    <polygon points="80,32 128,80 80,128 32,80"/>
    <path d="M0 0 L32 32 M160 0 L128 32 M0 160 L32 128 M160 160 L128 128"/>
    <path d="M80 0 V32 M80 128 V160 M0 80 H32 M128 80 H160"/>
  </g>
  <polygon points="80,68 90,80 80,92 70,80" fill="${gem}" opacity="0.85"/>
  <polygon points="0,0 6,0 0,6" fill="${gem}" opacity="0.45"/>
  <polygon points="160,0 154,0 160,6" fill="${gem}" opacity="0.45"/>
  <polygon points="0,160 6,160 0,154" fill="${gem}" opacity="0.45"/>
  <polygon points="160,160 154,160 160,154" fill="${gem}" opacity="0.45"/>
</svg>`;
}

/**
 * OpenGraph Social Share Banner (1200x630)
 */
export function buildOpenGraphSvg() {
  const p = PALETTES.dark;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">${FONT_STYLE_BLOCK}
  <rect width="1200" height="630" fill="#0F0D0E"/>
  <g opacity="0.16" stroke="#7C8088" stroke-width="1" fill="none">
    <path d="M0 105 H1200 M0 210 H1200 M0 315 H1200 M0 420 H1200 M0 525 H1200"/>
    <path d="M150 0 V630 M300 0 V630 M450 0 V630 M600 0 V630 M750 0 V630 M900 0 V630 M1050 0 V630"/>
  </g>
  <rect x="0" y="618" width="1200" height="12" fill="#B01E2B"/>
  <g transform="translate(755, 130) scale(1.65)">${renderMarkInner(p)}
  </g>
  <text x="690" y="255" text-anchor="end" fill="#E9E4DA" font-family="'Reem Kufi', sans-serif" font-weight="700" font-size="112">المختار</text>
  <text x="480" y="325" text-anchor="end" fill="#E9E4DA" font-family="'IBM Plex Sans', sans-serif" font-weight="600" font-size="22" letter-spacing="8">AL</text>
  <rect x="498" y="314" width="26" height="5" fill="#B01E2B"/>
  <text x="690" y="325" text-anchor="end" fill="#E9E4DA" font-family="'IBM Plex Sans', sans-serif" font-weight="600" font-size="22" letter-spacing="8">MUKHTAR</text>
  <line x1="250" y1="366" x2="690" y2="366" stroke="#2D282A" stroke-width="2"/>
  <text x="690" y="422" text-anchor="end" fill="#9B9E9F" font-family="'IBM Plex Sans Arabic', sans-serif" font-weight="600" font-size="28">للحواسيب الاحترافية وتجميعات الأداء العالي</text>
  <text x="690" y="472" text-anchor="end" fill="#B01E2B" font-family="'IBM Plex Sans', sans-serif" font-weight="700" font-size="18" letter-spacing="3">CORPORATE BRAND IDENTITY &amp; STORE UI SYSTEM</text>
</svg>`;
}
