export type Lang = 'ar' | 'fr';

export type ServiceId = 'digital-products' | 'ads-confirmation' | 'social-media' | 'design-montage';

export interface ServicePillar {
  id: ServiceId;
  badge: { ar: string; fr: string };
  title: { ar: string; fr: string };
  subtitle: { ar: string; fr: string };
  description: { ar: string; fr: string };
  metrics: { label: { ar: string; fr: string }; value: string }[];
  deliverables: { ar: string[]; fr: string[] };
  workflow: { title: { ar: string; fr: string }; detail: { ar: string; fr: string } }[];
  image: string;
  accent: string;
}

export interface DigitalProduct {
  id: string;
  category: 'apps' | 'packs' | 'automation';
  name: { ar: string; fr: string };
  tagline: { ar: string; fr: string };
  description: { ar: string; fr: string };
  price: number;
  priceRange: { ar: string; fr: string };
  oldPrice?: number;
  badge?: { ar: string; fr: string };
  rating: number;
  salesCount: number;
  features: { ar: string[]; fr: string[] };
  techStack: string[];
  image: string;
  deliveryTime: { ar: string; fr: string };
}

export interface PortfolioItem {
  id: string;
  category: 'design' | 'montage' | 'social' | 'apps';
  title: { ar: string; fr: string };
  client: string;
  resultBadge: { ar: string; fr: string };
  description: { ar: string; fr: string };
  deliverables: { ar: string[]; fr: string[] };
  metrics: { label: { ar: string; fr: string }; value: string }[];
  image: string;
}

export interface AgencyPackage {
  id: string;
  name: { ar: string; fr: string };
  subtitle: { ar: string; fr: string };
  priceLabel: { ar: string; fr: string };
  period: { ar: string; fr: string };
  featured?: boolean;
  features: { ar: string[]; fr: string[] };
  cta: { ar: string; fr: string };
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'digital-products',
    badge: { ar: '01 • التطبيقات والمنتجات الرقمية', fr: '01 • Apps & Produits Digitaux' },
    title: {
      ar: 'بيع التطبيقات والمنتجات الرقمية الجاهزة والمخصصة',
      fr: 'Vente d’Applications & Produits Digitaux Clés en Main',
    },
    subtitle: {
      ar: 'حلول برمجية، قوالب متاجر عالية التحويل، وباقات رقمية جاهزة للإطلاق الفوري',
      fr: 'Solutions logicielles, templates e-commerce haute conversion et packs digitaux prêts au lancement',
    },
    description: {
      ar: 'نوفّر لك تطبيقات موبايل ولوحات تحكم ومتاجر إلكترونية جاهزة للانطلاق، مع إعداد كامل للهوية والربط ببوابات الدفع وخطوط التوصيل، بالإضافة إلى منتجات رقمية قابلة لإعادة البيع وتحقيق دخل مستمر.',
      fr: 'Nous concevons et commercialisons des applications mobiles, tableaux de bord SaaS, boutiques optimisées COD et produits digitaux prêts à monétiser avec intégration complète.',
    },
    metrics: [
      { label: { ar: 'سرعة الإطلاق', fr: 'Mise en ligne' }, value: '48h - 7j' },
      { label: { ar: 'منتج وتطبيق جاهز', fr: 'Produits livrés' }, value: '+140' },
      { label: { ar: 'دعم فني وتحديثات', fr: 'Support & MAJ' }, value: '100%' },
    ],
    deliverables: {
      ar: [
        'تطبيقات ويب وموبايل متوافقة مع iOS و Android',
        'قوالب متاجر إلكترونية مخصصة للدفع عند الاستلام (COD)',
        'باقات رقمية، ملفات تصاميم، وأدوات أتمتة للواتساب والمبيعات',
        'تدريب كامل على لوحة التحكم وتسليم الكود المصدري أو الترخيص',
      ],
      fr: [
        'Applications web & mobile compatibles iOS et Android',
        'Thèmes e-commerce optimisés Paiement à la Livraison (COD)',
        'Packs digitaux, kits créatifs et scripts d’automatisation WhatsApp',
        'Formation complète sur le back-office & licence d’exploitation',
      ],
    },
    workflow: [
      {
        title: { ar: 'اختيار الحل المناسب', fr: 'Sélection & Audit' },
        detail: { ar: 'تحديد التطبيق أو المنتج الرقمي المتوافق مع نموذج عملك', fr: 'Choix du produit ou app adapté à votre marché' },
      },
      {
        title: { ar: 'التخصيص والهوية', fr: 'Personnalisation' },
        detail: { ar: 'تعديل الألوان، الشعار، اللغات، وربط الدفع أو التوصيل', fr: 'Branding, langues et intégration des APIs' },
      },
      {
        title: { ar: 'التشغيل والنشر', fr: 'Déploiement' },
        detail: { ar: 'إطلاق مباشر مع متابعة تقنية وضمان الاستقرار', fr: 'Mise en production avec accompagnement technique' },
      },
    ],
    image: '/images/product-app.png',
    accent: '#818CF8',
  },
  {
    id: 'ads-confirmation',
    badge: { ar: '02 • الحملات الإعلانية وتأكيد الطلبيات', fr: '02 • Publicité & Confirmation de Commandes' },
    title: {
      ar: 'حملات إعلانية & تأكيد طلبيات المنتجات والخدمات',
      fr: 'Campagnes Ads & Centre de Confirmation Commandes',
    },
    subtitle: {
      ar: 'لا نكتفي بجلب النقرات — نُدير الإعلان ونُؤكد الطلبية هاتفياً وعبر واتساب حتى باب العميل',
      fr: 'Au-delà des clics : gestion média complète + équipe de confirmation téléphone & WhatsApp',
    },
    description: {
      ar: 'نربط بين قوة التمويل الإعلاني على Meta و TikTok و Google وبين فريق احترافي لتأكيد الطلبيات (Call Center & WhatsApp) لرفع نسبة التأكيد، تقليل المرتجعات، ومضاعفة صافي أرباحك.',
      fr: 'Nous unissons Media Buying haute performance (Meta, TikTok, Google) et équipe dédiée de confirmation pour maximiser votre taux de livraison et votre ROAS net.',
    },
    metrics: [
      { label: { ar: 'متوسط نسبة التأكيد', fr: 'Taux de confirmation' }, value: '82%' },
      { label: { ar: 'العائد الإعلاني (ROAS)', fr: 'ROAS moyen' }, value: '4.8x' },
      { label: { ar: 'زمن الاتصال بالعميل', fr: 'Délai de rappel' }, value: '< 8 min' },
    ],
    deliverables: {
      ar: [
        'إعداد وإطلاق حملات Meta Ads و TikTok Ads و Google Ads باختبارات A/B دقيقة',
        'فريق تأكيد طلبيات محترف يتواصل هاتفياً وعبر واتساب خلال دقائق من الطلب',
        'تأهيل العملاء المحتملين (Leads) وحجز المواعيد لأصحاب الخدمات والعيادات',
        'تقارير يومية شفافة للطلبات المؤكدة، الملغاة، وتكلفة كل طلبية مؤكدة',
      ],
      fr: [
        'Lancement et scaling Meta Ads, TikTok Ads & Google Ads avec tests A/B',
        'Confirmation téléphonique et WhatsApp en moins de 8 minutes après commande',
        'Qualification de leads et prise de rendez-vous pour prestataires de services',
        'Reporting quotidien transparent : confirmées, annulées et coût par commande livrée',
      ],
    },
    workflow: [
      {
        title: { ar: 'الإنتاج الإعلاني والتسويق الرقمي', fr: 'Production Ads & Marketing Digital' },
        detail: { ar: 'تصميم فيديوهات إعلانية مقنعة وإطلاق حملات مستهدفة بدقة', fr: 'Créatives haute conversion & ciblage précis' },
      },
      {
        title: { ar: 'تأكيد فوري للطلبية', fr: 'Confirmation Rapide' },
        detail: { ar: 'اتصال مباشر لتأكيد العنوان، الكمية، ورفع متوسط قيمة السلة (Upsell)', fr: 'Appel + WhatsApp avec script d’upsell intégré' },
      },
      {
        title: { ar: 'تتبع الشحن والربح', fr: 'Suivi & Optimisation' },
        detail: { ar: 'ربط مباشر مع شركات التوصيل وتحسين الحملات بناءً على المبيعات الفعلية', fr: 'Optimisation des campagnes selon le taux de livraison réel' },
      },
    ],
    image: '/images/portfolio-ads.jpg',
    accent: '#E8C574',
  },
  {
    id: 'social-media',
    badge: { ar: '03 • إدارة صفحات السوشيال ميديا', fr: '03 • Gestion Réseaux Sociaux' },
    title: {
      ar: 'إدارة احترافية لصفحات السوشيال ميديا وبناء المجتمعات',
      fr: 'Social Media Management & Stratégie de Croissance',
    },
    subtitle: {
      ar: 'حضور يومي متناسق يحوّل المتابعين إلى عملاء أوفياء لعلامتك التجارية',
      fr: 'Une présence éditoriale régulière qui transforme votre audience en clients fidèles',
    },
    description: {
      ar: 'نتولى عنك التخطيط الشهري للمحتوى، كتابة النصوص التسويقية الجذابة، النشر المنتظم على إنستغرام وتيك توك وفيسبوك، والرد الاحترافي على الرسائل والتعليقات لتحويل كل استفسار إلى مبيعة.',
      fr: 'Calendrier éditorial mensuel, copywriting persuasif, publication optimisée sur Instagram, TikTok & Facebook, et community management orienté conversion.',
    },
    metrics: [
      { label: { ar: 'نمو التفاعل العضوي', fr: 'Croissance organique' }, value: '+215%' },
      { label: { ar: 'منشور وريلز شهرياً', fr: 'Contenus / mois' }, value: '20 - 30' },
      { label: { ar: 'الرد على الرسائل', fr: 'Réponse DM' }, value: '7j/7' },
    ],
    deliverables: {
      ar: [
        'خطة محتوى شهرية متكاملة (Content Calendar) متوافقة مع مواسم البيع',
        'كتابة سكريبتات Reels & TikTok وكابشن تسويقي محفّز للتفاعل',
        'تنظيم الهايلايتس، تحسين البايو، وتنسيق المظهر البصري للحساب',
        'إدارة الرسائل الخاصة والتعليقات وتوجيه العملاء نحو إتمام الطلب',
      ],
      fr: [
        'Calendrier éditorial mensuel aligné avec vos temps forts commerciaux',
        'Scripts Reels & TikTok + copywriting orienté engagement et vente',
        'Optimisation bio, stories à la une et cohérence esthétique du feed',
        'Modération des commentaires & conversion des DM en commandes',
      ],
    },
    workflow: [
      {
        title: { ar: 'تحليل الحساب والجمهور', fr: 'Audit & Positionnement' },
        detail: { ar: 'فهم نبرة العلامة التجارية ودراسة المنافسين والجمهور المستهدف', fr: 'Ton éditorial, personas et benchmark concurrentiel' },
      },
      {
        title: { ar: 'الإنتاج والجدولة', fr: 'Création & Planning' },
        detail: { ar: 'إعداد وتصميم ونشر المحتوى في أوقات الذروة', fr: 'Production visuelle et programmation aux heures optimales' },
      },
      {
        title: { ar: 'التفاعل والتقارير', fr: 'Animation & Bilan' },
        detail: { ar: 'إدارة المجتمع وتقديم تقرير أداء شهري واضح', fr: 'Community management et KPIs mensuels détaillés' },
      },
    ],
    image: '/images/service-social.png',
    accent: '#34D399',
  },
  {
    id: 'design-montage',
    badge: { ar: '04 • تصميم & مونتاج', fr: '04 • Design & Montage Vidéo' },
    title: {
      ar: 'تصميم بصري ومونتاج فيديو إعلاني يخطف الانتباه من الثانية الأولى',
      fr: 'Design Graphique & Montage Vidéo Haute Rétention',
    },
    subtitle: {
      ar: 'هوية بصرية فاخرة، تصاميم سوشيال ميديا، ومونتاج Reels وإعلانات UGC عالية التحويل',
      fr: 'Identités visuelles premium, créatives sociales et montage Reels / Ads à fort taux de clic',
    },
    description: {
      ar: 'الصورة والفيديو هما مفتاح الإقناع في العصر الرقمي. فريقنا الإبداعي يصمم هويتك الكاملة، منشوراتك، أغلفتك، ويُنتج فيديوهات مونتاج ديناميكية وموشن جرافيك مصممة لرفع نسبة النقر (CTR) والمبيعات.',
      fr: 'Notre studio créatif conçoit votre identité de marque, visuels publicitaires et montages vidéo dynamiques (Reels, TikTok, UGC, Motion Design) pensés pour maximiser le CTR.',
    },
    metrics: [
      { label: { ar: 'تحسّن معدل النقر CTR', fr: 'Hausse du CTR' }, value: '2.9x' },
      { label: { ar: 'فيديو وتصميم منجز', fr: 'Projets créatifs' }, value: '+850' },
      { label: { ar: 'جودة التسليم', fr: 'Qualité export' }, value: '4K / RAW' },
    ],
    deliverables: {
      ar: [
        'تصميم الهوية البصرية الكاملة (الشعار، الألوان، الخطوط، ودليل العلامة)',
        'مونتاج فيديوهات Reels و TikTok وإعلانات المنتجات بـ Hooks قوية',
        'تصاميم البوستات، الكاروسيل، البنرات الإعلانية، وتغليف المنتجات',
        'موشن جرافيك 2D، مؤثرات صوتية احترافية، وترجمة/كابشن تفاعلي',
      ],
      fr: [
        'Identité visuelle complète (Logo, palette, typographie & charte graphique)',
        'Montage Reels, TikTok et vidéos publicitaires avec hooks percutants',
        'Visuels feed, carrousels, bannières Ads et packaging produits',
        'Motion design 2D, sound design et sous-titres dynamiques',
      ],
    },
    workflow: [
      {
        title: { ar: 'البريف والفكرة', fr: 'Brief & Concept' },
        detail: { ar: 'تحديد الرسالة البصرية والـ Hook المناسب لجمهورك', fr: 'Direction artistique et écriture du hook vidéo' },
      },
      {
        title: { ar: 'التصميم والمونتاج', fr: 'Production Studio' },
        detail: { ar: 'تنفيذ بصري دقيق مع تصحيح الألوان والمؤثرات الصوتية', fr: 'Design, montage rythmé, color grading et sound design' },
      },
      {
        title: { ar: 'المراجعة والتسليم', fr: 'Validation & Export' },
        detail: { ar: 'تعديلات مرنة وتسليم بكافة المقاسات (9:16، 1:1، 16:9)', fr: 'Retours rapides et livraison multi-formats (9:16, 1:1, 16:9)' },
      },
    ],
    image: '/images/service-montage.png',
    accent: '#F472B6',
  },
];

export const DIGITAL_PRODUCTS: DigitalProduct[] = [
  {
    id: 'app-cod-store',
    category: 'apps',
    name: {
      ar: 'تطبيق متجر إلكتروني متكامل + لوحة تأكيد الطلبيات',
      fr: 'App E-Commerce Complète + Dashboard Confirmation COD',
    },
    tagline: {
      ar: 'تطبيق جوال وويب سريع مخصص للتجارة الإلكترونية والدفع عند الاستلام',
      fr: 'Application mobile & web optimisée pour le e-commerce et le paiement à la livraison',
    },
    description: {
      ar: 'تطبيق احترافي جاهز للربط مع علامتك التجارية يتضمن سلة تسوق ذكية، تتبع الطلبيات، لوحة تحكم لفريق التأكيد، وإشعارات واتساب تلقائية للعملاء.',
      fr: 'Solution prête à déployer avec panier express, suivi colis, interface call-center pour confirmation et notifications WhatsApp automatiques.',
    },
    price: 6000,
    priceRange: { ar: '6,000 د.م.', fr: '6 000 DH' },
    badge: { ar: 'الأكثر مبيعاً', fr: 'Best-Seller' },
    rating: 4.9,
    salesCount: 68,
    features: {
      ar: ['لوحة تحكم شاملة للمنتجات والطلبيات', 'نظام صلاحيات لمؤكدي الطلبيات', 'ربط Google Sheets و Facebook Pixel', 'دعم اللغة العربية والفرنسية (RTL/LTR)'],
      fr: ['Back-office complet produits & commandes', 'Accès dédié équipe de confirmation', 'Intégration Google Sheets & Pixel Meta', 'Bilingue Arabe / Français (RTL/LTR)'],
    },
    techStack: ['React Native', 'Next.js', 'WhatsApp API'],
    image: '/images/product-app.png',
    deliveryTime: { ar: 'تسليم خلال 48 ساعة', fr: 'Livré en 48h' },
  },
  {
    id: 'pack-social-canva',
    category: 'packs',
    name: {
      ar: 'باقة Celya الإبداعية: +250 قالب سوشيال ميديا ومونتاج',
      fr: 'Pack Créatif Celya : +250 Templates Social & Montage',
    },
    tagline: {
      ar: 'قوالب بوستات، ستوري، هوكات فيديو، ومؤثرات صوتية للمصممين والمسوقين',
      fr: 'Carrousels, stories, hooks vidéo et sound effects pour créateurs et marques',
    },
    description: {
      ar: 'مكتبة متكاملة قابلة للتعديل بالكامل على Canva و Premiere و CapCut توفر عليك عشرات الساعات في إنتاج محتوى يومي فاخر.',
      fr: 'Bibliothèque 100% éditable sur Canva, Premiere Pro et CapCut pour produire des contenus premium en quelques minutes.',
    },
    price: 1000,
    priceRange: { ar: '1,000 د.م.', fr: '1 000 DH' },
    rating: 4.9,
    salesCount: 210,
    features: {
      ar: ['150 قالب بوست وكاروسيل بالعربية والفرنسية', '50 انتقال ومؤثر صوتي للمونتاج (SFX)', '30 سكريبت إعلاني جاهز لزيادة المبيعات', 'تحديثات مجانية مدى الحياة'],
      fr: ['150 templates posts & carrousels AR/FR', '50 transitions & effets sonores montage', '30 scripts publicitaires prêts à tourner', 'Mises à jour gratuites à vie'],
    },
    techStack: ['Canva Pro', 'CapCut', 'Premiere'],
    image: '/images/service-montage.png',
    deliveryTime: { ar: 'تحميل فوري', fr: 'Accès instantané' },
  },
  {
    id: 'app-booking-saas',
    category: 'apps',
    name: {
      ar: 'تطبيق حجز المواعيد وإدارة العيادات والخدمات',
      fr: 'App Réservation & Gestion Rendez-vous Services',
    },
    tagline: {
      ar: 'منصة ذكية للصالونات، العيادات، ومقدمي الخدمات مع تذكير آلي',
      fr: 'Plateforme intelligente pour cliniques, instituts et prestataires avec rappels',
    },
    description: {
      ar: 'تطبيق متكامل يتيح لعملائك حجز مواعيدهم أونلاين بسهولة، مع لوحة لإدارة الجدول، تأكيد المواعيد تلقائياً، وتقارير الإيرادات.',
      fr: 'Permettez à vos clients de réserver en ligne 24/7 avec agenda automatisé, confirmations WhatsApp et tableau financier.',
    },
    price: 2650,
    priceRange: { ar: '2,650 د.م.', fr: '2 650 DH' },
    rating: 4.9,
    salesCount: 42,
    features: {
      ar: ['حجز فوري حسب التخصص والموظف', 'تذكير تلقائي قبل الموعد بـ 24 ساعة', 'واجهة عصرية متجاوبة على جميع الهواتف', 'تخصيص كامل باسم وشعار مشروعك'],
      fr: ['Réservation par prestation et praticien', 'Rappel automatique 24h avant le RDV', 'Interface mobile-first ultra élégante', 'Marque blanche complète à votre nom'],
    },
    techStack: ['React', 'TypeScript', 'Supabase'],
    image: '/images/service-social.png',
    deliveryTime: { ar: 'تسليم خلال 72 ساعة', fr: 'Livré en 72h' },
  },
  {
    id: 'auto-whatsapp-crm',
    category: 'automation',
    name: {
      ar: 'نظام أتمتة تأكيد الطلبيات والمتابعة عبر واتساب',
      fr: 'Système Automatisation Confirmation & CRM WhatsApp',
    },
    tagline: {
      ar: 'اربط متجرك بإرسال رسائل تأكيد فورية وتقليل الطلبيات الملغاة بـ 40%',
      fr: 'Connectez votre boutique pour confirmer instantanément et réduire les annulations',
    },
    description: {
      ar: 'أداة ذكية ترسل رسالة تأكيد مخصصة باسم العميل فور تسجيل الطلب، وتتابع معه حالة الشحن مع تنبيه فوري لفريق التأكيد عند عدم الرد.',
      fr: 'Workflow automatisé envoyant un message personnalisé dès la commande avec relance intelligente et alerte agent.',
    },
    price: 110,
    priceRange: { ar: '110 د.م.', fr: '110 DH' },
    badge: { ar: 'جديد 2026', fr: 'Nouveau 2026' },
    rating: 4.8,
    salesCount: 89,
    features: {
      ar: ['رسائل تأكيد تلقائية بالعربية والدارجة والفرنسية', 'تصنيف الطلبيات: مؤكد / قيد الانتظار / ملغى', 'إحصائيات يومية لمعدل التأكيد', 'إعداد وتركيب كامل من طرف فريقنا'],
      fr: ['Messages auto AR / Darija / FR personnalisés', 'Statuts auto : Confirmé / En attente / Annulé', 'Tableau analytique du taux de confirmation', 'Installation complète par notre équipe'],
    },
    techStack: ['WhatsApp Cloud', 'Make / n8n', 'Sheets'],
    image: '/images/hero-studio.png',
    deliveryTime: { ar: 'تركيب خلال 24 ساعة', fr: 'Configuré en 24h' },
  },
  {
    id: 'pack-brand-kit',
    category: 'packs',
    name: {
      ar: 'حقيبة إطلاق العلامة التجارية الرقمية (Brand & Ad Kit)',
      fr: 'Kit Lancement de Marque Digitale (Brand & Ad Kit)',
    },
    tagline: {
      ar: 'كل ما تحتاجه لإطلاق متجرك أو تطبيقك بمظهر احترافي متكامل',
      fr: 'Tout le nécessaire visuel pour lancer votre boutique ou application',
    },
    description: {
      ar: 'باقة شاملة تجمع بين قوالب الهوية البصرية، نماذج تغليف المنتجات، إعلانات قصصية جاهزة، وملفات Figma احترافية.',
      fr: 'Pack tout-en-un combinant maquettes d’identité, mockups packaging, modèles publicitaires et fichiers Figma.',
    },
    price: 2000,
    priceRange: { ar: '2,000 د.م.', fr: '2 000 DH' },
    rating: 4.7,
    salesCount: 97,
    features: {
      ar: ['40 قالب Figma للهوية والعروض التقديمية', '25 Mockup فاخر للمنتجات والتطبيقات', 'دليل اختيار الألوان والخطوط العربية الفاخرة', 'ترخيص استخدام تجاري غير محدود'],
      fr: ['40 templates Figma identité & pitch deck', '25 mockups premium produits & apps', 'Guide typographique & palettes luxe', 'Licence commerciale illimitée'],
    },
    techStack: ['Figma', 'Photoshop', 'Illustrator'],
    image: '/images/portfolio-branding.jpg',
    deliveryTime: { ar: 'تحميل فوري', fr: 'Téléchargement immédiat' },
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'pf-1',
    category: 'montage',
    title: {
      ar: 'حملة إعلانية ومونتاج فيديو لبراند عطور فاخرة',
      fr: 'Campagne Ads & Montage Vidéo Marque de Parfums',
    },
    client: 'Maison Ambera',
    resultBadge: { ar: 'عائد 5.4x ROAS', fr: 'ROAS 5.4x' },
    description: {
      ar: 'إنتاج 8 فيديوهات إعلانية بمونتاج سينمائي وإيقاع سريع مع إدارة الحملة الإعلانية وفريق تأكيد الطلبيات لمدة 30 يوماً.',
      fr: 'Production de 8 créatives vidéo haute rétention + gestion Meta Ads et confirmation téléphonique pendant 30 jours.',
    },
    deliverables: {
      ar: ['8 فيديوهات Reels/TikTok 4K', 'تصميم واجهة عرض المنتج', 'إدارة حملة Meta + تأكيد 1,420 طلبية'],
      fr: ['8 vidéos Reels/TikTok 4K', 'Interface de présentation produit', 'Gestion Meta Ads + 1 420 commandes confirmées'],
    },
    metrics: [
      { label: { ar: 'الطلبات المؤكدة', fr: 'Confirmées' }, value: '1,420' },
      { label: { ar: 'نسبة التأكيد', fr: 'Taux conf.' }, value: '84%' },
      { label: { ar: 'نسبة النقر CTR', fr: 'CTR' }, value: '3.9%' },
    ],
    image: '/images/service-montage.png',
  },
  {
    id: 'pf-2',
    category: 'social',
    title: {
      ar: 'إدارة حساب سوشيال ميديا وهوية محتوى لعيادة تجميل',
      fr: 'Social Media Management & Contenu Clinique Esthétique',
    },
    client: 'Noor Aesthetic Clinic',
    resultBadge: { ar: '+340% حجوزات', fr: '+340% RDV' },
    description: {
      ar: 'إعادة بناء الهوية البصرية على إنستغرام وتيك توك، إدارة الرسائل يومياً وتأكيد مواعيد الاستشارة هاتفياً.',
      fr: 'Refonte éditoriale Instagram & TikTok, community management quotidien et confirmation téléphonique des consultations.',
    },
    deliverables: {
      ar: ['24 منشوراً وريلز شهرياً', 'تأكيد المواعيد عبر الهاتف وواتساب', 'نمو 48 ألف متابع عضوي'],
      fr: ['24 publications & Reels / mois', 'Confirmation RDV téléphone & WhatsApp', '+48k abonnés organiques'],
    },
    metrics: [
      { label: { ar: 'الحجوزات الشهرية', fr: 'RDV / mois' }, value: '310+' },
      { label: { ar: 'نمو المتابعين', fr: 'Croissance' }, value: '+48K' },
      { label: { ar: 'معدل الرد', fr: 'Réponse' }, value: '99%' },
    ],
    image: '/images/service-social.png',
  },
  {
    id: 'pf-3',
    category: 'apps',
    title: {
      ar: 'تطبيق طلب وتوصيل رقمي + نظام مبيعات منتجات رقمية',
      fr: 'Application Mobile Commerce & Vente de Produits Digitaux',
    },
    client: 'Kenz Digital Store',
    resultBadge: { ar: '12,000 تحميل', fr: '12k Téléchargements' },
    description: {
      ar: 'بناء وإطلاق تطبيق متجر رقمي متكامل مع بوابة دفع ولوحة متابعة مبيعات فورية وإشعارات العروض.',
      fr: 'Développement et lancement d’une application de vente digitale avec paiement intégré et notifications push.',
    },
    deliverables: {
      ar: ['تطبيق iOS & Android متكامل', 'نظام تسليم آلي للمنتجات الرقمية', 'لوحة إحصائيات المبيعات المباشرة'],
      fr: ['App iOS & Android complète', 'Livraison automatisée des produits digitaux', 'Dashboard analytique temps réel'],
    },
    metrics: [
      { label: { ar: 'التحميلات', fr: 'Downloads' }, value: '12K+' },
      { label: { ar: 'تقييم المتجر', fr: 'Note Store' }, value: '4.9/5' },
      { label: { ar: 'معدل التحويل', fr: 'Conversion' }, value: '7.2%' },
    ],
    image: '/images/product-app.png',
  },
  {
    id: 'pf-4',
    category: 'design',
    title: {
      ar: 'هوية بصرية كاملة وتغليف لمتجر مستحضرات طبيعية',
      fr: 'Identité Visuelle & Packaging Marque Cosmétique Bio',
    },
    client: 'Argana Pure',
    resultBadge: { ar: 'هوية فاخرة', fr: 'Rebranding Luxe' },
    description: {
      ar: 'تصميم شعار، خطوط مخصصة، علب تغليف المنتجات، وبنرات المتجر الإلكتروني بروح عصرية راقية.',
      fr: 'Création du logo, typographie, packaging produits et bannières e-commerce à esthétique minimaliste luxe.',
    },
    deliverables: {
      ar: ['دليل الهوية البصرية الكامل', 'تصميم 6 عبوات منتجات ثلاثية الأبعاد', 'قوالب سوشيال ميديا متناسقة'],
      fr: ['Charte graphique complète', '6 packagings produits 3D', 'Templates social media coordonnés'],
    },
    metrics: [
      { label: { ar: 'رفع السعر المقبول', fr: 'Valeur perçue' }, value: '+45%' },
      { label: { ar: 'ثبات الهوية', fr: 'Cohérence' }, value: '100%' },
      { label: { ar: 'وقت التنفيذ', fr: 'Délai' }, value: '10j' },
    ],
    image: '/images/portfolio-branding.jpg',
  },
];

export const AGENCY_PACKAGES: AgencyPackage[] = [
  {
    id: 'pkg-starter',
    name: { ar: 'باقة الانطلاقة', fr: 'Pack Lancement' },
    subtitle: { ar: 'مثالية للمشاريع الجديدة والصفحات الصاعدة', fr: 'Idéal pour les nouvelles marques et créateurs' },
    priceLabel: { ar: '2,900 د.م.', fr: '2 900 DH' },
    period: { ar: '/ شهرياً', fr: '/ mois' },
    features: {
      ar: [
        'إدارة صفحتين على السوشيال ميديا',
        '12 تصميماً احترافياً + 4 فيديوهات Reels',
        'إعداد وإطلاق حملة إعلانية واحدة',
        'تقرير أداء شهري مفصّل',
      ],
      fr: [
        'Gestion de 2 réseaux sociaux',
        '12 créations visuelles + 4 Reels montés',
        'Configuration & lancement 1 campagne Ads',
        'Reporting mensuel détaillé',
      ],
    },
    cta: { ar: 'اختر باقة الانطلاقة', fr: 'Choisir Lancement' },
  },
  {
    id: 'pkg-growth',
    name: { ar: 'باقة النمو والتأكيد', fr: 'Pack Croissance & COD' },
    subtitle: { ar: 'الأكثر طلباً للمتاجر الإلكترونية ومقدمي الخدمات', fr: 'Le plus choisi par les e-commerçants & services' },
    priceLabel: { ar: '5,900 د.م.', fr: '5 900 DH' },
    period: { ar: '/ شهرياً', fr: '/ mois' },
    featured: true,
    features: {
      ar: [
        'إدارة شاملة لـ 3 منصات + الرد على الرسائل يومياً',
        'إدارة الحملات الإعلانية (Meta + TikTok)',
        'خدمة تأكيد الطلبيات هاتفياً وعبر واتساب (حتى 500 طلبية)',
        '16 تصميماً + 8 فيديوهات مونتاج إعلانية احترافية',
        'تتبع يومي للطلبيات المؤكدة والعائد ROAS',
      ],
      fr: [
        'Gestion 3 plateformes + modération DM quotidienne',
        'Media Buying complet (Meta + TikTok Ads)',
        'Confirmation commandes téléphone & WhatsApp (jusqu’à 500)',
        '16 visuels + 8 montages vidéo publicitaires',
        'Suivi quotidien des confirmations & ROAS',
      ],
    },
    cta: { ar: 'ابدأ باقة النمو الآن', fr: 'Démarrer Croissance' },
  },
  {
    id: 'pkg-scale',
    name: { ar: 'باقة الشركات والتطبيقات', fr: 'Pack Scale & Digital Apps' },
    subtitle: { ar: 'حل متكامل يشمل التطبيق والهوية والتوسع الإعلاني', fr: 'Solution VIP incluant App, Branding & Scaling' },
    priceLabel: { ar: 'مخصص', fr: 'Sur-mesure' },
    period: { ar: 'حسب نطاق المشروع', fr: 'selon périmètre' },
    features: {
      ar: [
        'تطبيق مخصص أو متجر رقمي مع أتمتة واتساب كاملة',
        'فريق تأكيد طلبيات مخصص بدون حد أقصى + Upsell',
        'إنتاج إبداعي أسبوعي (تصميم + مونتاج 4K)',
        'إدارة ميزانيات إعلانية عالية مع مدير حساب خاص',
      ],
      fr: [
        'Application dédiée ou boutique digitale + CRM WhatsApp',
        'Équipe confirmation dédiée illimitée + scripts Upsell',
        'Production créative hebdomadaire (Design + Montage 4K)',
        'Scaling budgets élevés avec Account Manager dédié',
      ],
    },
    cta: { ar: 'اطلب عرضاً مخصصاً', fr: 'Demander un devis VIP' },
  },
];
