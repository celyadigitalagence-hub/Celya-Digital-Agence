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
  category: 'boost' | 'starter' | 'pro' | 'business';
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
    id: 'pack-boost',
    category: 'boost',
    name: {
      ar: 'Pack Boost — باقة الانطلاقة الرقمية',
      fr: 'Pack Boost — Lancement Digital',
    },
    tagline: {
      ar: 'موقع إلكتروني / تطبيق ويب + إدارة السوشيال ميديا + فيديو ريلز وإشهاري',
      fr: 'Site web / site app + Facebook, Instagram, TikTok + Vidéo Réel / Publicitaire',
    },
    description: {
      ar: 'باقة مثالية للانطلاق القوي تشمل تصميم موقع إلكتروني أو تطبيق ويب احترافي، تسيير صفحات Facebook و Instagram و TikTok، وإنتاج فيديو ريلز وصور إشهارية احترافية.',
      fr: 'Pack idéal pour démarrer fort : Site web / site app, gestion Facebook, Instagram & TikTok, et création Vidéo Réel / Publicitaire & photos.',
    },
    price: 1350,
    priceRange: { ar: '1,350 د.م.', fr: '1 350 DH' },
    badge: { ar: 'باقة الانطلاق', fr: 'Pack Boost' },
    rating: 4.9,
    salesCount: 64,
    features: {
      ar: [
        'Site web / site app احترافي متجاوب',
        'إدارة حسابات Facebook • Instagram • TikTok',
        'تصوير وإنتاج Vidéo Réel / Publicitaire & Photo إشهاري',
        'دعم ومواكبة مباشرة عبر واتساب 0604813339',
      ],
      fr: [
        'Site web / site app responsive',
        'Gestion Facebook • Instagram • TikTok',
        'Vidéo Réel / Publicitaire & Photo commerciale',
        'Accompagnement direct WhatsApp +212 604-813339',
      ],
    },
    techStack: ['Site Web / App', 'Social Media', 'Vidéo Réel'],
    image: '/images/pack-boost.jpg',
    deliveryTime: { ar: 'تنفيذ سريع', fr: 'Lancement rapide' },
  },
  {
    id: 'pack-starter',
    category: 'starter',
    name: {
      ar: 'Pack Starter — باقة البداية وتأكيد الطلبات',
      fr: 'Pack Starter — Lancement & Confirmation',
    },
    tagline: {
      ar: 'موقع إلكتروني / تطبيق ويب + سوشيال ميديا + لوحة تأكيد الطلبات',
      fr: 'Site web / site app + Facebook, TikTok, Instagram + Tableau de confirmation',
    },
    description: {
      ar: 'باقة عملية تجمع بين تصميم موقع إلكتروني أو تطبيق ويب، إدارة صفحات Facebook و TikTok و Instagram، ولوحة تأكيد الطلبات لمتابعة مبيعاتك بسهولة.',
      fr: 'Pack pratique combinant Site web / site app, gestion Facebook, TikTok & Instagram et tableau de confirmation des commandes.',
    },
    price: 1400,
    priceRange: { ar: '1,400 د.م.', fr: '1 400 DH' },
    badge: { ar: 'Pack Starter', fr: 'Pack Starter' },
    rating: 4.9,
    salesCount: 78,
    features: {
      ar: [
        'Site web / site app احترافي متجاوب',
        'إدارة حسابات Facebook • TikTok • Instagram',
        'لوحة تأكيد الطلبات وتنظيم المبيعات',
        'دعم ومواكبة مباشرة عبر واتساب 0604813339',
      ],
      fr: [
        'Site web / site app responsive',
        'Gestion Facebook • TikTok • Instagram',
        'Tableau de confirmation des commandes',
        'Accompagnement direct WhatsApp +212 604-813339',
      ],
    },
    techStack: ['Site Web / App', 'Social Media', 'لوحة التأكيد'],
    image: '/images/pack-starter.jpg',
    deliveryTime: { ar: 'تنفيذ سريع', fr: 'Lancement rapide' },
  },
  {
    id: 'pack-pro',
    category: 'pro',
    name: {
      ar: 'Pack Pro — باقة النمو والإعلانات',
      fr: 'Pack Pro — Croissance & Ads',
    },
    tagline: {
      ar: 'موقع + تطبيق + سوشيال ميديا + حملة إعلانات + مونتاج فيديو وصور إشهارية',
      fr: 'Site web + site app + Réseaux Sociaux + Campagne Ads + Montage vidéo & Photos',
    },
    description: {
      ar: 'الباقة الاحترافية لتسريع المبيعات: موقع إلكتروني + تطبيق ويب، إدارة Facebook و Instagram و TikTok، إطلاق حملة إعلانية مستهدفة، ومونتاج فيديو إشهاري وصور احترافية.',
      fr: 'La formule pro pour accélérer vos ventes : Site web + site app, Facebook / Instagram / TikTok, campagne publicitaire ciblée, montage vidéo et photos publicitaires.',
    },
    price: 1600,
    priceRange: { ar: '1,600 د.م.', fr: '1 600 DH' },
    badge: { ar: 'الأكثر طلباً', fr: 'Populaire' },
    rating: 4.9,
    salesCount: 112,
    features: {
      ar: [
        'Site web + site app متكامل',
        'إدارة Facebook • Instagram • TikTok',
        'إطلاق وإدارة حملة إعلانات ممولة',
        'Montage vidéo إشهاري + Photos إشهاري',
      ],
      fr: [
        'Site web + site app complet',
        'Gestion Facebook • Instagram • TikTok',
        'Lancement de campagne publicitaire',
        'Montage vidéo & Photos publicitaires',
      ],
    },
    techStack: ['Site + App', 'Ads Campaign', 'Montage & Photos'],
    image: '/images/pack-pro.jpg',
    deliveryTime: { ar: 'تجهيز كامل', fr: 'Configuration complète' },
  },
  {
    id: 'pack-business',
    category: 'business',
    name: {
      ar: 'Pack Business — الباقة المتكاملة الشاملة',
      fr: 'Pack Business — Solution Complète 360°',
    },
    tagline: {
      ar: 'كل مزايا Pro + إدارة الطلبات والمواعيد وخدمة العملاء وتأكيد الطلبيات',
      fr: 'Tout le Pack Pro + Gestion des commandes, rendez-vous & relation client',
    },
    description: {
      ar: 'الحل المتكامل للشركات والمتاجر الجادة: موقع + تطبيق، سوشيال ميديا، حملة إعلانية، مونتاج فيديو وصور إشهارية، بالإضافة إلى إدارة الطلبات والمواعيد وخدمة العملاء.',
      fr: 'Solution tout-en-un pour entreprises : Site web + app, réseaux sociaux, campagne Ads, montage vidéo & photos, plus gestion des commandes, rendez-vous & relation client.',
    },
    price: 2500,
    priceRange: { ar: '2,500 د.م.', fr: '2 500 DH' },
    badge: { ar: 'الأكثر تكاملاً', fr: 'VIP Complet' },
    rating: 5.0,
    salesCount: 89,
    features: {
      ar: [
        'Site web + site app + إدارة Facebook / Instagram / TikTok',
        'حملة إعلانات + Montage vidéo إشهاري + Photos إشهاري',
        'إدارة الطلبات والمواعيد وخدمة العملاء (تأكيد ومتابعة)',
        'تقارير أداء أسبوعية ودعم أولوية عبر واتساب',
      ],
      fr: [
        'Site web + site app + Facebook / Instagram / TikTok',
        'Campagne Ads + Montage vidéo & Photos publicitaires',
        'Gestion des commandes, rendez-vous & relation client',
        'Suivi prioritaire & reporting hebdomadaire',
      ],
    },
    techStack: ['Site + App', 'Ads & Montage', 'Gestion Commandes'],
    image: '/images/pack-business.jpg',
    deliveryTime: { ar: 'مواكبة شاملة', fr: 'Accompagnement 360°' },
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
