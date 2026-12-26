export type Locale = 'en' | 'fr' | 'ar';

export type ProductCategory = 'tn' | 'nike-tech' | 'techwear' | 'accessories';
export type ProductStatus = 'in-stock' | 'limited' | 'pre-order';

export interface ProductColorway {
  name: Record<Locale, string>;
  hex: string;
  secondaryHex?: string;
}

export interface ExplodedLayerSpec {
  code: string;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  telemetry: string;
  pinSide: 'start' | 'end';
  baseY: number;
  spreadY: number;
}

export interface Product {
  id: string;
  sku: string;
  slug: string;
  name: string;
  nameLocalized: Record<Locale, string>;
  category: ProductCategory;
  status: ProductStatus;
  priceDzd: number;
  compareAtDzd?: number;
  badge: string;
  badgeLocalized: Record<Locale, string>;
  featuredRank: number;
  colorways: ProductColorway[];
  sizes: string[];
  specs: string[];
  specsLocalized: Record<Locale, string[]>;
  fitGuide: Record<Locale, string>;
  legitCheckCode: string;
  deliveryEstimate: Record<Locale, string>;
  explodedLayers?: ExplodedLayerSpec[];
  images: string[];
}

export interface FitBundleDefinition {
  id: string;
  passCode: string;
  title: Record<Locale, string>;
  subtitle: Record<Locale, string>;
  productIds: string[];
  bundlePriceDzd: number;
  featured?: boolean;
  serialCode: string;
}

export interface ResolvedFitBundle extends FitBundleDefinition {
  products: Product[];
  retailTotalDzd: number;
  savingsDzd: number;
}

export const PROMO_CODES: Record<string, { code: string; discountDzd: number; label: Record<Locale, string> }> = {
  DZ213: {
    code: 'DZ213',
    discountDzd: 1000,
    label: {
      en: 'VAULT DROP PASS (-1,000 DZD)',
      fr: 'PASS VAULT 213 (-1,000 DZD)',
      ar: 'خصم الخزنة DZ213 (-1,000 DZD)',
    },
  },
};

export const PRODUCTS: Product[] = [
  {
    id: 'tn-triple-black',
    sku: 'V213-TN-001',
    slug: 'nike-air-max-plus-tn-triple-black-caba-og',
    name: 'Nike Air Max Plus TN "Triple Black" (Caba OG)',
    nameLocalized: {
      en: 'Nike Air Max Plus TN "Triple Black" (Caba OG)',
      fr: 'Nike Air Max Plus TN "Triple Black" (Caba OG)',
      ar: 'نايكي إير ماكس بلس TN "تريبل بلاك" (كابا أصلي)',
    },
    category: 'tn',
    status: 'in-stock',
    priceDzd: 36500,
    compareAtDzd: 39000,
    badge: 'CABA OG',
    badgeLocalized: {
      en: 'CABA OG',
      fr: 'CABA OG',
      ar: 'كابا أصلي',
    },
    featuredRank: 1,
    colorways: [
      {
        name: { en: 'Triple Black / Anthracite', fr: 'Triple Noir / Anthracite', ar: 'أسود كامل / أنثراسيت' },
        hex: '#12161E',
        secondaryHex: '#2A313E',
      },
    ],
    sizes: ['40', '41', '42', '42.5', '43', '44'],
    specs: ['TPU Wave Cage', 'Tuned Air Dual Units', 'Reflective 3M Stripes'],
    specsLocalized: {
      en: ['TPU Wave Cage', 'Tuned Air Dual Units', 'Reflective 3M Stripes'],
      fr: ['Cage Ondulée TPU', 'Doubles Unités Tuned Air', 'Bandes Réfléchissantes 3M'],
      ar: ['قفص موجي من مادة TPU', 'وحدات هواء Tuned Air مزدوجة', 'خطوط عاكسة للضوء 3M'],
    },
    fitGuide: {
      en: 'True to EU size. Half-size up for wide feet.',
      fr: 'Taille EU exacte. Prenez +0.5 pour pieds larges.',
      ar: 'مقاس أوروبي مضبوط. يُنصح بنصف مقاس إضافي للقدم العريضة.',
    },
    legitCheckCode: 'LC-213-TN98-OG',
    deliveryEstimate: {
      en: '24–48H COD (450–1,100 DZD)',
      fr: '24–48H Paiement à la livraison',
      ar: 'توصيل 24–48 ساعة (الدفع عند الاستلام)',
    },
    explodedLayers: [
      {
        code: '01',
        title: {
          en: '01. TPU Wave Cage',
          fr: '01. Cage Ondulée TPU',
          ar: '01. هيكل موجي داعم TPU',
        },
        description: {
          en: 'Injection-molded thermoplastic ribs lock lateral midfoot stability with iconic street silhouette.',
          fr: 'Côtes thermoplastiques moulées verrouillant la stabilité latérale avec silhouette iconique.',
          ar: 'أضلاع حرارية مقولبة تمنح ثباتاً جانبياً عالياً مع التصميم الأيقوني الحاد.',
        },
        telemetry: 'TPU-95A // EXO-RIBS',
        pinSide: 'start',
        baseY: -54,
        spreadY: -136,
      },
      {
        code: '02',
        title: {
          en: '02. Breathable Gradient Mesh',
          fr: '02. Mesh Dégradé Respirant',
          ar: '02. نسيج شبكي متدرج عالي التهوية',
        },
        description: {
          en: 'Multi-weave ballistic nylon mesh engineered for Algiers heat airflow and 3M vamp reflectivity.',
          fr: 'Mesh balistique multi-tissage conçu pour la ventilation thermique et bandes 3M.',
          ar: 'نسيج باليستي خفيف يسمح بتدفق الهواء مع شرائط أمامية عاكسة 3M.',
        },
        telemetry: '3M-VAMP // AIRFLOW-MESH',
        pinSide: 'end',
        baseY: -18,
        spreadY: -44,
      },
      {
        code: '03',
        title: {
          en: '03. Tuned Air Heel Pods',
          fr: '03. Capsules Talon Tuned Air',
          ar: '03. كبسولات هواء Tuned Air في الكعب',
        },
        description: {
          en: 'Dual-pressure nitrogen hemispheres tuned for mechanical impact rebound on concrete.',
          fr: 'Hémisphères sous pression calibrés pour l’absorption mécanique des chocs urbains.',
          ar: 'حجرات هوائية مزدوجة الضغط لامتصاص الصدمات والارتداد الميكانيكي على الإسفلت.',
        },
        telemetry: '22-PSI // TUNED-HEMISPHERE',
        pinSide: 'start',
        baseY: 20,
        spreadY: 48,
      },
      {
        code: '04',
        title: {
          en: '04. Whale-Tail Torsion Shank',
          fr: '04. Cambrion Whale-Tail Carbone-TPU',
          ar: '04. دعامة منتصف النعل Whale-Tail',
        },
        description: {
          en: 'Signature midfoot arch bridge preventing torsional twist above high-abrasion waffle rubber.',
          fr: 'Pont de voûte plantaire anti-torsion couplé à une semelle gaufrée haute adhérence.',
          ar: 'جسر قوسي صلب يمنع التواء القدم فوق نعل مطاطي مقاوم للتآكل.',
        },
        telemetry: 'SHANK-V4 // CARBON-ARCH',
        pinSide: 'end',
        baseY: 56,
        spreadY: 138,
      },
    ],
    images: ['/products/tn-triple-black-hero.svg', '/products/tn-triple-black-detail.svg'],
  },
  {
    id: 'tn-hyper-blue-volt',
    sku: 'V213-TN-002',
    slug: 'nike-air-max-plus-tn-hyper-blue-volt',
    name: 'Nike Air Max Plus TN "Hyper Blue / Volt"',
    nameLocalized: {
      en: 'Nike Air Max Plus TN "Hyper Blue / Volt"',
      fr: 'Nike Air Max Plus TN "Hyper Blue / Volt"',
      ar: 'نايكي إير ماكس بلس TN "هايبر بلو / فولت"',
    },
    category: 'tn',
    status: 'limited',
    priceDzd: 39500,
    badge: 'LIMITED',
    badgeLocalized: {
      en: 'LIMITED',
      fr: 'ÉDITION LIMITÉE',
      ar: 'إصدار محدود',
    },
    featuredRank: 3,
    colorways: [
      {
        name: { en: 'Hyper Blue / Electric Volt', fr: 'Bleu Hyper / Volt Électrique', ar: 'أزرق هايبر / فولت فسفوري' },
        hex: '#0066FF',
        secondaryHex: '#C8FF00',
      },
    ],
    sizes: ['41', '42', '43', '44'],
    specs: ['Gradient Mesh Upper', 'Whale-Tail Arch Shank', 'Original Box Included'],
    specsLocalized: {
      en: ['Gradient Mesh Upper', 'Whale-Tail Arch Shank', 'Original Box Included'],
      fr: ['Tige Mesh Dégradé OG', 'Cambrion Voûte Whale-Tail', 'Boîte Originale Incluse'],
      ar: ['جزء علوي شبكي متدرج أصلي', 'دعامة قوس القدم Whale-Tail', 'العلبة الأصلية مرفقة'],
    },
    fitGuide: {
      en: 'Standard EU athletic fit. Sealed European Caba pair.',
      fr: 'Coupe EU standard. Paire Caba Europe scellée.',
      ar: 'مقاس رياضي أوروبي قياسي. زوج كابا أوروبي مختوم.',
    },
    legitCheckCode: 'LC-213-TNHB-99',
    deliveryEstimate: {
      en: '24–48H COD (450–1,100 DZD)',
      fr: '24–48H Paiement à la livraison',
      ar: 'توصيل 24–48 ساعة (الدفع عند الاستلام)',
    },
    images: ['/products/tn-hyper-blue-volt-hero.svg', '/products/tn-hyper-blue-volt-detail.svg'],
  },
  {
    id: 'tn-drift-phantom',
    sku: 'V213-TN-003',
    slug: 'nike-air-max-plus-drift-phantom-obsidian',
    name: 'Nike Air Max Plus Drift "Phantom Obsidian"',
    nameLocalized: {
      en: 'Nike Air Max Plus Drift "Phantom Obsidian"',
      fr: 'Nike Air Max Plus Drift "Phantom Obsidian"',
      ar: 'نايكي إير ماكس بلس دريفت "فانتوم أوبسيديان"',
    },
    category: 'tn',
    status: 'limited',
    priceDzd: 42500,
    badge: 'DROP 04',
    badgeLocalized: {
      en: 'DROP 04',
      fr: 'DROP 04',
      ar: 'إصدار 04',
    },
    featuredRank: 4,
    colorways: [
      {
        name: { en: 'Phantom Obsidian / Cyan', fr: 'Obsidienne Fantôme / Cyan', ar: 'أوبسيديان داكن / سيان' },
        hex: '#1E2633',
        secondaryHex: '#00E5FF',
      },
    ],
    sizes: ['41', '42', '43'],
    specs: ['Molded TPU Exoskeleton', 'Heavy-Duty Trail Outsole', 'Sealed Ripstop Quarter'],
    specsLocalized: {
      en: ['Molded TPU Exoskeleton', 'Heavy-Duty Trail Outsole', 'Sealed Ripstop Quarter'],
      fr: ['Exosquelette TPU Moulé', 'Semelle Trail Haute Densité', 'Quartier Ripstop Scellé'],
      ar: ['هيكل خارجي مقولب من TPU', 'نعل سفلي متين عالي الثبات', 'نسيج ريبستوب مقوى'],
    },
    fitGuide: {
      en: 'Structured exoskeleton upper; order 0.5 EU up if between sizes.',
      fr: 'Coque structurée ; prenez +0.5 si vous êtes entre deux pointures.',
      ar: 'هيكل خارجي محكم؛ اختر نصف مقاس أكبر إذا كنت بين مقاسين.',
    },
    legitCheckCode: 'LC-213-DRFT-04',
    deliveryEstimate: {
      en: '24–48H COD (450–1,100 DZD)',
      fr: '24–48H Paiement à la livraison',
      ar: 'توصيل 24–48 ساعة (الدفع عند الاستلام)',
    },
    images: ['/products/tn-drift-phantom-hero.svg', '/products/tn-drift-phantom-detail.svg'],
  },
  {
    id: 'tn-utility-stealth',
    sku: 'V213-TN-004',
    slug: 'nike-air-max-plus-utility-stealth-grey',
    name: 'Nike Air Max Plus Utility "Stealth Grey"',
    nameLocalized: {
      en: 'Nike Air Max Plus Utility "Stealth Grey"',
      fr: 'Nike Air Max Plus Utility "Stealth Grey"',
      ar: 'نايكي إير ماكس بلس يوتيليتي "ستيلث غراي"',
    },
    category: 'tn',
    status: 'in-stock',
    priceDzd: 29500,
    badge: 'VERIFIED',
    badgeLocalized: {
      en: 'VERIFIED',
      fr: 'VÉRIFIÉ',
      ar: 'موثق أصلي',
    },
    featuredRank: 6,
    colorways: [
      {
        name: { en: 'Stealth Grey / Volt Toggle', fr: 'Gris Furtif / Volt', ar: 'رمادي تكتيكي / فولت' },
        hex: '#475569',
        secondaryHex: '#C8FF00',
      },
    ],
    sizes: ['40', '41', '42', '43', '44', '45'],
    specs: ['Toggle Speed-Lacing System', 'Mudguard Suede Overlay', 'Dual Tuned Air Cushion'],
    specsLocalized: {
      en: ['Toggle Speed-Lacing System', 'Mudguard Suede Overlay', 'Dual Tuned Air Cushion'],
      fr: ['Laçage Rapide à Stoppeur', 'Garde-Boue en Daim Renforcé', 'Amorti Double Tuned Air'],
      ar: ['نظام ربط سريع بقفل تكتيكي', 'طبقة حماية سفلية من الشمواه', 'توسيد هوائي Tuned Air مزدوج'],
    },
    fitGuide: {
      en: 'True to EU size with instant drawcord lock tension.',
      fr: 'Pointure EU fidèle avec serrage rapide ajustable.',
      ar: 'مقاس أوروبي مضبوط مع قفل شد سريع.',
    },
    legitCheckCode: 'LC-213-TNUT-16',
    deliveryEstimate: {
      en: '24–48H COD (450–1,100 DZD)',
      fr: '24–48H Paiement à la livraison',
      ar: 'توصيل 24–48 ساعة (الدفع عند الاستلام)',
    },
    images: ['/products/tn-utility-stealth-hero.svg', '/products/tn-utility-stealth-detail.svg'],
  },
  {
    id: 'tech-fleece-set-grey',
    sku: 'V213-TF-005',
    slug: 'nike-tech-fleece-full-set-heather-grey-black',
    name: 'Nike Tech Fleece Full Set "Heather Grey / Black"',
    nameLocalized: {
      en: 'Nike Tech Fleece Full Set "Heather Grey / Black"',
      fr: 'Ensemble Complet Nike Tech Fleece "Gris Chiné / Noir"',
      ar: 'طقم نايكي تيك فليس كامل "رمادي هيذر / أسود"',
    },
    category: 'nike-tech',
    status: 'in-stock',
    priceDzd: 43500,
    compareAtDzd: 47000,
    badge: 'BESTSELLER',
    badgeLocalized: {
      en: 'BESTSELLER',
      fr: 'BEST-SELLER',
      ar: 'الأكثر مبيعاً',
    },
    featuredRank: 2,
    colorways: [
      {
        name: { en: 'Heather Grey / Matte Black Trim', fr: 'Gris Chiné / Bande Noire Mate', ar: 'رمادي هيذر / تفاصيل سوداء' },
        hex: '#94A3B8',
        secondaryHex: '#0F172A',
      },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    specs: ['Double-Sided Spacer Fleece', 'Bonded Sleeve Zip Pocket', 'Tapered Jogger Fit'],
    specsLocalized: {
      en: ['Double-Sided Spacer Fleece', 'Bonded Sleeve Zip Pocket', 'Tapered Jogger Fit'],
      fr: ['Molleton Spacer Double Face', 'Poche Zippée Thermocollée Manche', 'Jogger Coupe Fuselée'],
      ar: ['قماش سبيسر فليس مزدوج الطبقات', 'جيب ذراع بسحاب ملحوم حرارياً', 'بنطال بقصة مدببة عصرية'],
    },
    fitGuide: {
      en: 'Athletic slim-tapered cut. Includes full-zip hoodie + matching joggers.',
      fr: 'Coupe athlétique ajustée. Veste zippée + pantalon inclus.',
      ar: 'قصة رياضية متناسقة. يشمل الهودي بسحاب كامل + البنطال الأصلي.',
    },
    legitCheckCode: 'LC-213-TFHG-01',
    deliveryEstimate: {
      en: '24–48H COD (450–1,100 DZD)',
      fr: '24–48H Paiement à la livraison',
      ar: 'توصيل 24–48 ساعة (الدفع عند الاستلام)',
    },
    images: ['/products/tech-fleece-set-grey-hero.svg', '/products/tech-fleece-set-grey-detail.svg'],
  },
  {
    id: 'tech-fleece-set-black',
    sku: 'V213-TF-006',
    slug: 'nike-tech-fleece-full-set-triple-black-2026',
    name: 'Nike Tech Fleece Full Set "Triple Black 2026"',
    nameLocalized: {
      en: 'Nike Tech Fleece Full Set "Triple Black 2026"',
      fr: 'Ensemble Complet Nike Tech Fleece "Triple Black 2026"',
      ar: 'طقم نايكي تيك فليس كامل "تريبل بلاك 2026"',
    },
    category: 'nike-tech',
    status: 'limited',
    priceDzd: 45500,
    badge: 'CABA OG',
    badgeLocalized: {
      en: 'CABA OG',
      fr: 'CABA OG',
      ar: 'كابا أصلي',
    },
    featuredRank: 5,
    colorways: [
      {
        name: { en: 'Obsidian Black / Matte Tape', fr: 'Noir Obsidienne / Bande Mate', ar: 'أسود أوبسيديان مطفي' },
        hex: '#11151C',
        secondaryHex: '#334155',
      },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    specs: ['Articulated Elbows', 'Matte Taped Seams', 'Full-Zip Windrunner + Joggers'],
    specsLocalized: {
      en: ['Articulated Elbows', 'Matte Taped Seams', 'Full-Zip Windrunner + Joggers'],
      fr: ['Coudes Articulés Ergonomiques', 'Coutures Thermocollées Mates', 'Windrunner Zippé + Jogger'],
      ar: ['مفاصل أكمام هندسية مرنة', 'خياطة حرارية مطفية محكمة', 'جاكيت ويندرانر كامل + بنطال'],
    },
    fitGuide: {
      en: '2026 tailored block. Choose normal size for clean street stack.',
      fr: 'Coupe 2026 structurée. Prenez votre taille habituelle.',
      ar: 'قصة 2026 المحسّنة. اختر مقاسك المعتاد لمظهر متناسق.',
    },
    legitCheckCode: 'LC-213-TFBK-26',
    deliveryEstimate: {
      en: '24–48H COD (450–1,100 DZD)',
      fr: '24–48H Paiement à la livraison',
      ar: 'توصيل 24–48 ساعة (الدفع عند الاستلام)',
    },
    images: ['/products/tech-fleece-set-black-hero.svg', '/products/tech-fleece-set-black-detail.svg'],
  },
  {
    id: 'tech-fleece-windrunner',
    sku: 'V213-TF-007',
    slug: 'nike-tech-fleece-windrunner-hoodie-jacket-only',
    name: 'Nike Tech Fleece Windrunner Hoodie (Jacket Only)',
    nameLocalized: {
      en: 'Nike Tech Fleece Windrunner Hoodie (Jacket Only)',
      fr: 'Veste Zippée Nike Tech Fleece Windrunner (Haut Seul)',
      ar: 'هودي نايكي تيك فليس ويندرانر (الجاكيت فقط)',
    },
    category: 'nike-tech',
    status: 'in-stock',
    priceDzd: 21500,
    badge: 'SEPARATE',
    badgeLocalized: {
      en: 'SEPARATE',
      fr: 'PIÈCE SEULE',
      ar: 'قطعة منفردة',
    },
    featuredRank: 8,
    colorways: [
      {
        name: { en: 'Charcoal Slate / Cyan Zip', fr: 'Anthracite / Détail Cyan', ar: 'رمادي فحمي داكن' },
        hex: '#232B38',
        secondaryHex: '#00E5FF',
      },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    specs: ['Iconic Chevron Seam', '3-Panel Scuba Hood', 'Two-Way Front Zipper'],
    specsLocalized: {
      en: ['Iconic Chevron Seam', '3-Panel Scuba Hood', 'Two-Way Front Zipper'],
      fr: ['Chevron 26° Iconique', 'Capuche Scuba 3 Panneaux', 'Zip Frontal Double Curseur'],
      ar: ['خط شيفرون الأمامي الأيقوني', 'غطاء رأس سكوبا ثلاثي الأجزاء', 'سحاب أمامي ثنائي الاتجاه'],
    },
    fitGuide: {
      en: 'Regular athletic torso fit; layers cleanly under 3L Hardshell.',
      fr: 'Coupe régulière ; parfait sous la veste 3L Hardshell.',
      ar: 'قصة رياضية مريحة؛ مثالي للارتداء تحت جاكيت 3L المقاوم للمطر.',
    },
    legitCheckCode: 'LC-213-TFWR-07',
    deliveryEstimate: {
      en: '24–48H COD (450–1,100 DZD)',
      fr: '24–48H Paiement à la livraison',
      ar: 'توصيل 24–48 ساعة (الدفع عند الاستلام)',
    },
    images: ['/products/tech-fleece-windrunner-hero.svg', '/products/tech-fleece-windrunner-detail.svg'],
  },
  {
    id: 'vectr-3l-hardshell',
    sku: 'V213-TW-008',
    slug: 'vectr-3l-stormproof-hardshell-jacket-obsidian',
    name: 'VECTR 3L Stormproof Hardshell Jacket "Obsidian"',
    nameLocalized: {
      en: 'VECTR 3L Stormproof Hardshell Jacket "Obsidian"',
      fr: 'Veste Hardshell 3L Anti-Tempête VECTR "Obsidian"',
      ar: 'جاكيت VECTR 3L المقاوم للعواصف والأمطار "أوبسيديان"',
    },
    category: 'techwear',
    status: 'in-stock',
    priceDzd: 18900,
    badge: 'WATERPROOF',
    badgeLocalized: {
      en: 'WATERPROOF',
      fr: 'IMPERMÉABLE 3L',
      ar: 'مقاوم للماء 3L',
    },
    featuredRank: 7,
    colorways: [
      {
        name: { en: 'Matte Obsidian / Volt Sling', fr: 'Obsidienne Mate / Sangle Volt', ar: 'أوبسيديان مطفي / حزام فولت' },
        hex: '#11161F',
        secondaryHex: '#00E5FF',
      },
    ],
    sizes: ['M', 'L', 'XL'],
    specs: ['3-Layer Ripstop Membrane', 'Aquaguard Zippers', 'Internal Sling Strap', 'Storm Cuffs'],
    specsLocalized: {
      en: ['3-Layer Ripstop Membrane', 'Aquaguard Zippers', 'Internal Sling Strap', 'Storm Cuffs'],
      fr: ['Membrane Ripstop 3 Couches', 'Zips Étanche Aquaguard', 'Sangle Interne Bandoulière', 'Poignets Tempête'],
      ar: ['غشاء ريبستوب ثلاثي الطبقات', 'سحابات Aquaguard عازلة للماء', 'حزام داخلي للحمل على الكتف', 'أساور معصم عازلة للرياح'],
    },
    fitGuide: {
      en: 'Boxy tactical shell cut with room for mid-layer hoodie.',
      fr: 'Coupe tactique ample permettant une couche intermédiaire.',
      ar: 'قصة تكتيكية مريحة تسمح بارتداء هودي تحتها بسهولة.',
    },
    legitCheckCode: 'VECTR-LAB-3L08',
    deliveryEstimate: {
      en: '24–48H COD (450–1,100 DZD)',
      fr: '24–48H Paiement à la livraison',
      ar: 'توصيل 24–48 ساعة (الدفع عند الاستلام)',
    },
    explodedLayers: [
      {
        code: '01',
        title: {
          en: '01. 3-Layer Ripstop Membrane',
          fr: '01. Membrane Ripstop 3 Couches',
          ar: '01. غشاء ريبستوب ثلاثي الطبقات',
        },
        description: {
          en: '20,000mm hydrostatic head micro-grid shell blocks heavy coastal rain while venting vapor.',
          fr: 'Coque micro-grille 20 000 mm bloquant les pluies intenses tout en évacuant la vapeur.',
          ar: 'طبقة خارجية بقدرة عزل 20,000 ملم تصد الأمطار الغزيرة مع السماح بتنفس الجسم.',
        },
        telemetry: '20K-MM // DWR-RIPSTOP',
        pinSide: 'start',
        baseY: -54,
        spreadY: -136,
      },
      {
        code: '02',
        title: {
          en: '02. Aquaguard Zipper Array',
          fr: '02. Zips Étanches Aquaguard',
          ar: '02. منظومة سحابات Aquaguard العازلة',
        },
        description: {
          en: 'PU-laminated asymmetric storm tracks seal chest EDC pockets against wind-driven spray.',
          fr: 'Glissières asymétriques enduites PU scellant les poches poitrine contre le vent et l’eau.',
          ar: 'مسارات سحابات مغلفة بالبولي يوريثان تحمي الجيوب الصدرية من تسرب المياه.',
        },
        telemetry: 'PU-SEAL // ASYM-TRACK',
        pinSide: 'end',
        baseY: -18,
        spreadY: -44,
      },
      {
        code: '03',
        title: {
          en: '03. Internal Carry Sling Strap',
          fr: '03. Sangle Interne de Portage',
          ar: '03. حزام حمل داخلي عبر الكتف',
        },
        description: {
          en: 'Integrated diagonal webbing harness lets you slip the jacket off indoors hands-free.',
          fr: 'Harnais diagonal intégré permettant de porter la veste en bandoulière mains libres.',
          ar: 'حزام تكتيكي داخلي يتيح تعليق الجاكيت على الكتف بدون استخدام اليدين داخل الأماكن المغلقة.',
        },
        telemetry: 'SLING-SYS // 38MM-NYLON',
        pinSide: 'start',
        baseY: 20,
        spreadY: 48,
      },
      {
        code: '04',
        title: {
          en: '04. Die-Cut Storm Cuffs',
          fr: '04. Poignets Tempête Découpés',
          ar: '04. أساور معصم Storm Cuffs محكمة',
        },
        description: {
          en: 'Laser-cut hypalon hook-and-loop tabs lock sleeve cuffs tight around gloves or watches.',
          fr: 'Pattes hypalon découpées au laser verrouillant parfaitement les manches contre le froid.',
          ar: 'ألسنة إغلاق مقصوصة بالليزر تحكم إغلاق الأكمام لمنع دخول الهواء البارد.',
        },
        telemetry: 'HYPALON // LOCK-CUFF',
        pinSide: 'end',
        baseY: 56,
        spreadY: 138,
      },
    ],
    images: ['/products/vectr-3l-hardshell-hero.svg', '/products/vectr-3l-hardshell-detail.svg'],
  },
  {
    id: 'kinetic-8pocket-cargo',
    sku: 'V213-TW-009',
    slug: 'kinetic-8-pocket-articulated-cargo-pants',
    name: 'KINETIC 8-Pocket Articulated Cargo Pants',
    nameLocalized: {
      en: 'KINETIC 8-Pocket Articulated Cargo Pants',
      fr: 'Pantalon Cargo Articulé 8 Poches KINETIC',
      ar: 'بنطال كارغو تكتيكي KINETIC بـ 8 جيوب',
    },
    category: 'techwear',
    status: 'in-stock',
    priceDzd: 9800,
    badge: 'UTILITY',
    badgeLocalized: {
      en: 'UTILITY',
      fr: 'UTILITAIRE',
      ar: 'تكتيكي عملي',
    },
    featuredRank: 9,
    colorways: [
      {
        name: { en: 'Shadow Black / Volt Pulls', fr: 'Noir Ombre / Tirettes Volt', ar: 'أسود داكن / لمسات فولت' },
        hex: '#141923',
        secondaryHex: '#C8FF00',
      },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    specs: ['280 GSM Water-Repellent Twill', 'Fidlock-Style Magnetic Buckles', 'Adjustable Ankle Toggles'],
    specsLocalized: {
      en: ['280 GSM Water-Repellent Twill', 'Fidlock-Style Magnetic Buckles', 'Adjustable Ankle Toggles'],
      fr: ['Twill Déperlant 280 GSM', 'Boucles Magnétiques Type Fidlock', 'Stoppeurs Chevilles Ajustables'],
      ar: ['نسيج تويل 280 GSM طارد للماء', 'أبازيم مغناطيسية سريعة الإغلاق', 'أربطة كاحل قابلة للتعديل فوق الحذاء'],
    },
    fitGuide: {
      en: '3D articulated knee darts with adjustable ankle cord to stack cleanly over TNs.',
      fr: 'Genoux préformés 3D et cordon cheville idéal au-dessus d’une paire de TN.',
      ar: 'ركب مفصلية ثلاثية الأبعاد مع تضييق عند الكاحل لإبراز حذاء TN بوضوح.',
    },
    legitCheckCode: 'VECTR-LAB-CRG9',
    deliveryEstimate: {
      en: '24–48H COD (450–1,100 DZD)',
      fr: '24–48H Paiement à la livraison',
      ar: 'توصيل 24–48 ساعة (الدفع عند الاستلام)',
    },
    images: ['/products/kinetic-8pocket-cargo-hero.svg', '/products/kinetic-8pocket-cargo-detail.svg'],
  },
  {
    id: 'tactical-sling-mk2',
    sku: 'V213-GR-010',
    slug: 'tactical-crossbody-sling-rig-mk-ii',
    name: 'Tactical Crossbody Sling Rig "MK-II"',
    nameLocalized: {
      en: 'Tactical Crossbody Sling Rig "MK-II"',
      fr: 'Sacoche Tactique Bandoulière "MK-II"',
      ar: 'حقيبة صدر تكتيكية كروس بودي "MK-II"',
    },
    category: 'accessories',
    status: 'in-stock',
    priceDzd: 5900,
    badge: 'GEAR',
    badgeLocalized: {
      en: 'GEAR',
      fr: 'ÉQUIPEMENT',
      ar: 'معدات',
    },
    featuredRank: 10,
    colorways: [
      {
        name: { en: 'Ballistic Black / MOLLE', fr: 'Noir Balistique / MOLLE', ar: 'أسود باليستي / MOLLE' },
        hex: '#141A24',
        secondaryHex: '#C8FF00',
      },
    ],
    sizes: ['ONE SIZE'],
    specs: ['1000D Cordura-Style Ballistic Nylon', 'Quick-Release Buckle', 'MOLLE Webbing'],
    specsLocalized: {
      en: ['1000D Cordura-Style Ballistic Nylon', 'Quick-Release Buckle', 'MOLLE Webbing'],
      fr: ['Nylon Balistique 1000D Type Cordura', 'Boucle Déverrouillage Rapide', 'Passants Découpés MOLLE'],
      ar: ['نايلون باليستي متين 1000D', 'إبزيم فتح وإغلاق فوري', 'حلقات تعليق تكتيكية MOLLE'],
    },
    fitGuide: {
      en: 'Universal ambidextrous strap (82–134 cm) with stabilizer clip.',
      fr: 'Sangle ambidextre universelle (82–134 cm) à réglage rapide.',
      ar: 'حزام قابل للتعديل يناسب كل المقاسات (82–134 سم) ومريح للكتفين.',
    },
    legitCheckCode: 'VECTR-LAB-MK02',
    deliveryEstimate: {
      en: '24–48H COD (450–1,100 DZD)',
      fr: '24–48H Paiement à la livraison',
      ar: 'توصيل 24–48 ساعة (الدفع عند الاستلام)',
    },
    images: ['/products/tactical-sling-mk2-hero.svg', '/products/tactical-sling-mk2-detail.svg'],
  },
];

const PRODUCT_BY_ID = new Map<string, Product>(PRODUCTS.map((p) => [p.id, p]));

export function getProductById(id: string): Product | undefined {
  return PRODUCT_BY_ID.get(id);
}

const RAW_FIT_BUNDLES: FitBundleDefinition[] = [
  {
    id: 'bundle-stealth-runner',
    passCode: 'PASS 01',
    title: {
      en: 'PASS 01: STEALTH RUNNER',
      fr: 'PASS 01 : STEALTH RUNNER',
      ar: 'تذكرة 01: STEALTH RUNNER',
    },
    subtitle: {
      en: 'TN Utility "Stealth Grey" + Kinetic 8-Pocket Cargo Pants',
      fr: 'TN Utility "Stealth Grey" + Cargo Articulé 8 Poches Kinetic',
      ar: 'حذاء TN يوتيليتي + بنطال كارغو تكتيكي Kinetic',
    },
    productIds: ['tn-utility-stealth', 'kinetic-8pocket-cargo'],
    bundlePriceDzd: 36900,
    featured: false,
    serialCode: 'V213-PASS-01-SR',
  },
  {
    id: 'bundle-classic-caba',
    passCode: 'PASS 02',
    title: {
      en: 'PASS 02: CLASSIC CABA FULL FIT',
      fr: 'PASS 02 : CLASSIC CABA FULL FIT',
      ar: 'تذكرة 02: طقم الكابا الكامل CLASSIC CABA',
    },
    subtitle: {
      en: 'TN "Triple Black" (Caba OG) + Nike Tech Fleece Full Set',
      fr: 'TN "Triple Black" (Caba OG) + Ensemble Complet Nike Tech Fleece',
      ar: 'حذاء TN تريبل بلاك الأصلي + طقم نايكي تيك فليس كامل',
    },
    productIds: ['tn-triple-black', 'tech-fleece-set-grey'],
    bundlePriceDzd: 75500,
    featured: true,
    serialCode: 'V213-PASS-02-OG',
  },
  {
    id: 'bundle-storm-operator',
    passCode: 'PASS 03',
    title: {
      en: 'PASS 03: STORM OPERATOR KIT',
      fr: 'PASS 03 : STORM OPERATOR KIT',
      ar: 'تذكرة 03: عتاد العاصفة STORM OPERATOR',
    },
    subtitle: {
      en: 'VECTR 3L Hardshell + Kinetic Cargo Pants + MK-II Crossbody Sling',
      fr: 'Hardshell 3L VECTR + Cargo Kinetic + Sacoche Bandoulière MK-II',
      ar: 'جاكيت VECTR 3L + بنطال كارغو Kinetic + حقيبة صدر MK-II',
    },
    productIds: ['vectr-3l-hardshell', 'kinetic-8pocket-cargo', 'tactical-sling-mk2'],
    bundlePriceDzd: 31900,
    featured: false,
    serialCode: 'V213-PASS-03-SO',
  },
];

export const FIT_BUNDLES: ResolvedFitBundle[] = RAW_FIT_BUNDLES.map((b) => {
  const products = b.productIds
    .map((pid) => PRODUCT_BY_ID.get(pid))
    .filter((p): p is Product => Boolean(p));
  const retailTotalDzd = products.reduce((sum, item) => sum + item.priceDzd, 0);
  const savingsDzd = Math.max(0, retailTotalDzd - b.bundlePriceDzd);
  return {
    ...b,
    products,
    retailTotalDzd,
    savingsDzd,
  };
});

export function formatDzd(amount: number): string {
  return `${Math.round(amount).toLocaleString('en-US')} DZD`;
}
