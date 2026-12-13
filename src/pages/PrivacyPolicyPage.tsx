import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  Calendar,
  Mail,
  ExternalLink,
  Lock,
  Clock,
  Globe,
  UserCheck,
  Bell,
  Baby,
  FileText,
} from 'lucide-react';
import { Lang } from '../data/agencyData';

interface PrivacyPolicyPageProps {
  lang: Lang;
}

export const PrivacyPolicyPage: React.FC<PrivacyPolicyPageProps> = ({ lang }) => {
  const isAr = lang === 'ar';
  const BackArrow = isAr ? ArrowRight : ArrowLeft;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const thirdPartyLinks = [
    {
      name: isAr ? 'خدمات جوجل بلاي (Google Play Services)' : 'Services Google Play',
      url: 'https://www.google.com/policies/privacy/',
    },
    {
      name: 'Firebase Crashlytics',
      url: 'https://firebase.google.com/support/privacy',
    },
    {
      name: isAr ? 'فيسبوك (Facebook / Meta)' : 'Facebook / Meta',
      url: 'https://www.facebook.com/about/privacy/update',
    },
  ];

  const retentionCards = [
    {
      title: isAr ? 'بيانات المستخدم المقدمة' : 'Données fournies par l’utilisateur',
      duration: isAr ? 'طوال مدة استخدام التطبيق + 12 شهرًا بعدها' : 'Durée d’utilisation + 12 mois après',
      desc: isAr
        ? 'نحتفظ بالبيانات التي تزودنا بها مباشرة طوال فترة استخدامك للتطبيق أو الخدمات ولمدة 12 شهرًا إضافية بعد انتهاء الاستخدام أو إغلاق الحساب.'
        : 'Conservées pendant toute la durée d’utilisation de l’application et pendant 12 mois supplémentaires.',
    },
    {
      title: isAr ? 'البيانات المجمعة تلقائيًا' : 'Données collectées automatiquement',
      duration: isAr ? 'حتى 24 شهرًا' : 'Jusqu’à 24 mois',
      desc: isAr
        ? 'تُحفظ سجلات الاستخدام التقنية وعناوين IP وبيانات التصفح والأداء لمدة تصل إلى 24 شهرًا لأغراض التحليل والأمان وتحسين الخدمات.'
        : 'Journaux techniques, IP et données de navigation conservés jusqu’à 24 mois à des fins d’analyse et sécurité.',
    },
    {
      title: isAr ? 'البيانات المجهولة (المجمّعة)' : 'Données anonymisées',
      duration: isAr ? 'إلى أجل غير مسمى' : 'Durée indéterminée',
      desc: isAr
        ? 'قد نحتفظ بالبيانات الإحصائية والمجهولة التي لا تحدد هويتك الشخصية إلى أجل غير مسمى لتحسين الأداء وجودة المنتجات.'
        : 'Données agrégées et anonymisées conservées sans limite de durée pour nos statistiques et améliorations.',
    },
    {
      title: isAr ? 'البيانات القانونية والتنظيمية' : 'Données légales & comptables',
      duration: isAr ? 'حسب المدة المطلوبة قانونيًا' : 'Selon la durée légale requise',
      desc: isAr
        ? 'نحتفظ بالسجلات المالية والفواتير والبيانات المرتبطة بالامتثال القانوني والضريبي طوال المدة التي يفرضها القانون المعمول به.'
        : 'Conservées conformément aux obligations légales, fiscales et réglementaires en vigueur.',
    },
  ];

  return (
    <div className="relative bg-agency-grid py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Top Breadcrumb / Back */}
        <div className="mb-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 shadow-xs transition hover:border-indigo-300 hover:text-indigo-700"
          >
            <BackArrow className="h-3.5 w-3.5" />
            <span>{isAr ? 'العودة إلى الرئيسية' : 'Retour à l’accueil'}</span>
          </Link>
        </div>

        {/* Header Banner */}
        <div className="overflow-hidden rounded-3xl border border-indigo-200/80 bg-gradient-to-br from-indigo-50/90 via-white to-amber-50/70 p-7 shadow-xl shadow-indigo-950/5 sm:p-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white px-3.5 py-1 text-xs font-extrabold text-indigo-700">
            <ShieldCheck className="h-4 w-4 text-indigo-600" />
            <span>{isAr ? 'وثيقة قانونية رسمية' : 'DOCUMENT OFFICIEL'}</span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            {isAr ? 'سياسة الخصوصية — Celya Digital Agence' : 'Politique de Confidentialité — Celya Digital Agence'}
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            {isAr
              ? 'تنطبق سياسة الخصوصية هذه على تطبيق Celya Digital Agence للأجهزة المحمولة وأنظمة Windows ومنصة الويب وكافة الخدمات الرقمية والتسويقية المرتبطة بها (المُشار إليها مجتمعة بـ «التطبيق» أو «الخدمات») والمقدمة من طرف Celya Digital Agence.'
              : 'La présente Politique de Confidentialité s’applique à l’application mobile, Windows et Web Celya Digital Agence ainsi qu’à l’ensemble des services digitaux et marketing associés.'}
          </p>

          <div className="mt-6 flex flex-wrap gap-3 text-xs font-bold">
            <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-slate-800">
              <Calendar className="h-4 w-4 text-indigo-600" />
              <span>{isAr ? 'تاريخ السريان:' : 'Date d’entrée en vigueur :'}</span>
              <span className="font-latin text-indigo-700" dir="ltr">2026-12-07</span>
            </div>
            <a
              href="mailto:celyadigitalagence@gmail.com"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-slate-800 hover:border-indigo-300"
            >
              <Mail className="h-4 w-4 text-indigo-600" />
              <span className="font-latin text-indigo-700" dir="ltr">celyadigitalagence@gmail.com</span>
            </a>
          </div>
        </div>

        {/* Policy Sections */}
        <div className="mt-8 space-y-6">
          {/* 1. Scope & Collected Info */}
          <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-extrabold text-slate-900">
              {isAr
                ? '1. نطاق التطبيق والمعلومات التي نجمعها وكيفية استخدامها'
                : '1. Portée, informations collectées et utilisation'}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {isAr
                ? 'تشمل هذه السياسة جميع إصدارات تطبيق Celya Digital Agence على الهواتف الذكية (Android / iOS)، وأجهزة الحاسوب العاملة بنظام Windows، وموقع الويب الرسمي، وخدمات إدارة الحملات الإعلانية وتأكيد الطلبيات والسوشيال ميديا والتصميم والمونتاج.'
                : 'Cette politique couvre toutes les versions de Celya Digital Agence (Mobile, Windows, Web) ainsi que nos services publicitaires, confirmation COD, réseaux sociaux et design.'}
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50 p-4">
                <h3 className="text-sm font-extrabold text-slate-900">
                  {isAr ? 'أ) المعلومات المقدمة من المستخدم' : 'a) Informations fournies par l’utilisateur'}
                </h3>
                <ul className="mt-2 list-disc space-y-1.5 ps-5 text-xs leading-relaxed text-slate-600">
                  <li>{isAr ? 'الاسم الكامل، رقم الهاتف/واتساب، والبريد الإلكتروني عند التسجيل أو طلب خدمة.' : 'Nom complet, numéro WhatsApp/téléphone et email.'}</li>
                  <li>{isAr ? 'تفاصيل النشاط التجاري، طلبات المنتجات الرقمية، وتفضيلات الدفع المختارة.' : 'Informations sur votre activité, commandes digitales et moyens de paiement.'}</li>
                  <li>{isAr ? 'أي مراسلات أو ملفات ترسلها إلى فريق الدعم أو المبيعات.' : 'Toute correspondance envoyée à notre support.'}</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-indigo-200/70 bg-indigo-50/50 p-4">
                <h3 className="text-sm font-extrabold text-slate-900">
                  {isAr ? 'ب) المعلومات المجمعة تلقائيًا' : 'b) Informations collectées automatiquement'}
                </h3>
                <ul className="mt-2 list-disc space-y-1.5 ps-5 text-xs leading-relaxed text-slate-700">
                  <li>{isAr ? 'عنوان بروتوكول الإنترنت (عنوان IP) والموقع الجغرافي التقريبي.' : 'Adresse IP et localisation approximative.'}</li>
                  <li>{isAr ? 'الصفحات التي تمت زيارتها، عدد الزيارات، ومسار التصفح داخل التطبيق والموقع.' : 'Pages visitées, nombre de visites et parcours de navigation.'}</li>
                  <li>{isAr ? 'وقت وتاريخ تقديم الطلب أو التفاعل مع الخدمات.' : 'Date et heure de soumission des demandes.'}</li>
                  <li>{isAr ? 'نوع نظام التشغيل (Android، iOS، Windows، أو المتصفح) وإصدار الجهاز.' : 'Système d’exploitation (Android, iOS, Windows, navigateur) et version.'}</li>
                </ul>
              </div>
            </div>
          </section>

          {/* 2. Cookies & Tracking */}
          <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-extrabold text-slate-900">
              {isAr
                ? '2. ملفات تعريف الارتباط (Cookies) وتقنيات التتبع والموافقة'
                : '2. Cookies, technologies de suivi et consentement'}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {isAr
                ? 'نستخدم ملفات تعريف الارتباط وتقنيات التخزين المحلي والتتبع الضرورية لتشغيل التطبيق، حفظ تفضيلات اللغة وسلة التسوق، وقياس أداء الحملات الإعلانية وتحسين تجربة المستخدم. عند الحاجة وبموجب القوانين المعمول بها، نطلب موافقتك المسبقة قبل تفعيل أي تقنيات تتبع تحليلية أو تسويقية غير ضرورية، ويمكنك تعديل تفضيلاتك أو تعطيل ملفات الارتباط من إعدادات المتصفح أو الجهاز في أي وقت.'
                : 'Nous utilisons des cookies et technologies de stockage local pour le fonctionnement du service, la sauvegarde du panier/langue et la mesure de performance. Lorsque la loi l’exige, votre consentement préalable est recueilli avant tout suivi analytique ou marketing.'}
            </p>
          </section>

          {/* 3. User Rights & CCPA/CPRA */}
          <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-center gap-2 text-indigo-600">
              <UserCheck className="h-5 w-5" />
              <h2 className="text-xl font-extrabold text-slate-900">
                {isAr
                  ? '3. حقوقك في الخصوصية وحقوق كاليفورنيا (CCPA / CPRA)'
                  : '3. Vos droits et droits californiens (CCPA / CPRA)'}
              </h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {isAr
                ? 'نلتزم بتمكينك من التحكم الكامل في بياناتك الشخصية وفق القوانين الدولية والمحلية لحماية البيانات، بما في ذلك:'
                : 'Nous vous garantissons un contrôle complet sur vos données personnelles conformément aux réglementations applicables :'}
            </p>
            <ul className="mt-3 list-disc space-y-2 ps-5 text-sm text-slate-700">
              <li>
                <strong>{isAr ? 'حق الوصول:' : 'Droit d’accès :'}</strong>{' '}
                {isAr ? 'طلب نسخة واضحة من البيانات الشخصية التي نحتفظ بها عنك.' : 'Obtenir une copie des données vous concernant.'}
              </li>
              <li>
                <strong>{isAr ? 'حق التصحيح:' : 'Droit de rectification :'}</strong>{' '}
                {isAr ? 'تحديث أو تصحيح أي معلومات غير دقيقة أو غير مكتملة.' : 'Corriger ou mettre à jour des informations inexactes.'}
              </li>
              <li>
                <strong>{isAr ? 'حق الحذف:' : 'Droit à l’effacement :'}</strong>{' '}
                {isAr ? 'طلب حذف بياناتك الشخصية متى لم تعد هناك حاجة قانونية أو تشغيلية للاحتفاظ بها.' : 'Demander la suppression de vos données personnelles.'}
              </li>
              <li>
                <strong>{isAr ? 'حق سحب الموافقة:' : 'Retrait du consentement :'}</strong>{' '}
                {isAr ? 'سحب موافقتك على معالجة البيانات أو الرسائل التسويقية في أي وقت دون التأثير على مشروعية المعالجة السابقة.' : 'Retirer votre consentement à tout moment.'}
              </li>
              <li>
                <strong>{isAr ? 'حقوق سكان كاليفورنيا (CCPA / CPRA):' : 'Droits CCPA / CPRA (Californie) :'}</strong>{' '}
                {isAr
                  ? 'يحق للمقيمين في ولاية كاليفورنيا معرفة فئات البيانات المجمعة والغرض منها، طلب حذفها أو تصحيحها، الاعتراض على «بيع» أو «مشاركة» البيانات الشخصية لأغراض الإعلانات السياقية، وعدم التعرض لأي تمييز نتيجة ممارسة هذه الحقوق. نحن لا نبيع بياناتك الشخصية مقابل مقابل مادي.'
                  : 'Droit de savoir, droit de suppression/correction, droit d’opposition au partage publicitaire et non-discrimination. Nous ne vendons pas vos données personnelles.'}
              </li>
            </ul>
          </section>

          {/* 4. Notifications & Marketing */}
          <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-center gap-2 text-indigo-600">
              <Bell className="h-5 w-5" />
              <h2 className="text-xl font-extrabold text-slate-900">
                {isAr ? '4. الإشعارات والاتصالات التسويقية' : '4. Notifications et communications marketing'}
              </h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {isAr
                ? 'قد نرسل لك إشعارات فورية (Push Notifications) أو رسائل بريدية/واتساب متعلقة بتأكيد طلبياتك، حالة المشاريع، التحديثات الأمنية، أو عروض تسويقية حول منتجاتنا الرقمية الجديدة. يمكنك إيقاف الإشعارات الفورية من إعدادات جهازك وإلغاء الاشتراك في الرسائل التسويقية في أي وقت عبر رابط الإلغاء أو بمراسلتنا على celyadigitalagence@gmail.com.'
                : 'Nous pouvons envoyer des notifications liées au suivi de vos commandes ou des offres promotionnelles. Vous pouvez désactiver les notifications ou vous désinscrire à tout moment via celyadigitalagence@gmail.com.'}
            </p>
          </section>

          {/* 5. Third-party sharing & International transfers */}
          <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-center gap-2 text-indigo-600">
              <Globe className="h-5 w-5" />
              <h2 className="text-xl font-extrabold text-slate-900">
                {isAr
                  ? '5. مشاركة البيانات مع الجهات الخارجية ونقل البيانات الدولي'
                  : '5. Partage avec des tiers et transferts internationaux'}
              </h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {isAr
                ? 'نشارك فقط البيانات المحدودة واللازمة لتشغيل التطبيق، معالجة الطلبات، تحليلات الأعطال، وقياس الحملات مع مزودي خدمات موثوقين (مثل مزودي الاستضافة السحابية، قواعد البيانات، وأدوات التحليل). كما قد تتم معالجة البيانات ونقلها عبر خوادم دولية خارج بلد إقامتك؛ وفي جميع عمليات النقل الدولية نطبق ضمانات تعاقدية وتقنية صارمة (مثل التشفير والبنود التعاقدية القياسية المعتمدة) لضمان مستوى حماية مكافئ.'
                : 'Nous ne partageons que les données nécessaires avec nos prestataires techniques et analytiques. Tout transfert international est encadré par des garanties contractuelles et techniques strictes (chiffrement et clauses contractuelles types).'}
            </p>
            <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <div className="text-xs font-extrabold text-slate-800">
                {isAr
                  ? 'روابط سياسات الخصوصية لخدمات الجهات الخارجية المستخدمة:'
                  : 'Politiques de confidentialité des services tiers utilisés :'}
              </div>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {thirdPartyLinks.map((item) => (
                  <a
                    key={item.url}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-white px-3.5 py-2 text-xs font-bold text-indigo-700 transition hover:bg-indigo-50"
                  >
                    <span>{item.name}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            </div>
          </section>

          {/* 6. Opt-out & Data Deletion */}
          <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-extrabold text-slate-900">
              {isAr ? '6. إلغاء الاشتراك وحذف البيانات' : '6. Désinscription et suppression des données'}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {isAr
                ? 'يمكنك إيقاف جمع المعلومات من التطبيق بسهولة عبر إلغاء تثبيت التطبيق من جهازك المحمول أو جهاز Windows باستخدام آلية الإزالة القياسية في نظام التشغيل. كما يمكنك طلب الحذف الكامل والنهائي لبياناتك الشخصية المخزنة لدينا بمراسلتنا مباشرة عبر البريد الإلكتروني celyadigitalagence@gmail.com وسنقوم بمعالجة طلبك وتأكيد الحذف خلال مدة معقولة.'
                : 'Vous pouvez arrêter toute collecte en désinstallant l’application et demander la suppression définitive de vos données via celyadigitalagence@gmail.com.'}
            </p>
          </section>

          {/* 7. Data Retention */}
          <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-center gap-2 text-indigo-600">
              <Clock className="h-5 w-5" />
              <h2 className="text-xl font-extrabold text-slate-900">
                {isAr ? '7. سياسة الاحتفاظ بالبيانات' : '7. Conservation des données'}
              </h2>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {retentionCards.map((card) => (
                <div
                  key={card.title}
                  className="rounded-2xl border border-slate-200/80 bg-[#faf9f6] p-4"
                >
                  <div className="text-xs font-extrabold text-indigo-600">{card.duration}</div>
                  <h3 className="mt-1 text-sm font-extrabold text-slate-900">{card.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{card.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 8. Children Under 18 */}
          <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-center gap-2 text-indigo-600">
              <Baby className="h-5 w-5" />
              <h2 className="text-xl font-extrabold text-slate-900">
                {isAr ? '8. حماية الأطفال دون 18 عامًا' : '8. Protection des mineurs (moins de 18 ans)'}
              </h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {isAr
                ? 'تطبيق وخدمات Celya Digital Agence غير موجهة للأشخاص دون سن 18 عامًا، ولا نقوم عن قصد بجمع بيانات تعريف شخصية من القاصرين دون 18 عامًا. إذا كنت ولي أمر أو وصيًا وتبيّن لك أن طفلك قد زودنا بمعلومات شخصية دون موافقتك، يرجى التواصل معنا فورًا على celyadigitalagence@gmail.com لاتخاذ الإجراءات اللازمة وحذف تلك المعلومات من خوادمنا فورًا.'
                : 'Nos services ne s’adressent pas aux personnes de moins de 18 ans. Si un mineur nous a fourni des données personnelles, contactez-nous à celyadigitalagence@gmail.com pour suppression immédiate.'}
            </p>
          </section>

          {/* 9. Security & Breach Notifications */}
          <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-center gap-2 text-indigo-600">
              <Lock className="h-5 w-5" />
              <h2 className="text-xl font-extrabold text-slate-900">
                {isAr ? '9. الأمان وإشعارات الاختراق' : '9. Sécurité et notification de violation'}
              </h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {isAr
                ? 'نحرص على حماية سرية بياناتك عبر تطبيق تدابير أمان تقنية وإدارية ومادية مناسبة (تشمل تشفير الاتصال HTTPS/TLS وضوابط الصلاحيات وحماية قواعد البيانات). وفي حال حدوث خرق أمني محتمل يطال بياناتك الشخصية، نلتزم بإجراء تقييم فوري وإبلاغ المستخدمين المتأثرين والجهات الرقابية المختصة ضمن الآجال القانونية المقررة.'
                : 'Nous protégeons vos informations via des mesures techniques et organisationnelles strictes (chiffrement HTTPS/TLS, contrôle d’accès). En cas d’incident de sécurité affectant vos données, nous vous informerons conformément aux délais légaux.'}
            </p>
          </section>

          {/* 10. Changes & Prior Versions */}
          <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-center gap-2 text-indigo-600">
              <FileText className="h-5 w-5" />
              <h2 className="text-xl font-extrabold text-slate-900">
                {isAr ? '10. التغييرات على السياسة والإصدارات السابقة' : '10. Modifications et versions antérieures'}
              </h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {isAr
                ? 'قد نقوم بتحديث سياسة الخصوصية هذه من وقت لآخر لمواكبة التطورات التقنية أو المتطلبات القانونية. يتم نشر أي نسخة محدثة على هذه الصفحة مع تعديل تاريخ السريان (الإصدار الحالي سارٍ اعتبارًا من 2026-12-07). نحتفظ بأرشيف للإصدارات السابقة ويمكنك طلب الاطلاع عليها في أي وقت عبر البريد الإلكتروني الرسمي.'
                : 'Cette politique peut être mise à jour périodiquement. La version actuelle entre en vigueur le 2026-12-07. Les versions précédentes sont disponibles sur simple demande.'}
            </p>
          </section>

          {/* 11. Consent & Contact Us */}
          <section className="rounded-3xl border border-indigo-200 bg-gradient-to-br from-indigo-50/70 via-white to-amber-50/60 p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-extrabold text-slate-900">
              {isAr ? '11. الموافقة والاتصال بنا' : '11. Consentement et nous contacter'}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">
              {isAr
                ? 'باستخدامك لتطبيق Celya Digital Agence أو موقعه الإلكتروني أو خدماته، فإنك تقر بموافقتك على جمع ومعالجة المعلومات وفق ما ورد في سياسة الخصوصية هذه. لأي استفسار أو لممارسة أي من حقوقك المتعلقة بالخصوصية، يرجى التواصل معنا عبر:'
                : 'En utilisant Celya Digital Agence, vous acceptez la présente politique. Pour toute question ou demande relative à vos données personnelles, contactez-nous :'}
            </p>
            <div className="mt-5 flex flex-wrap gap-3 text-xs font-bold">
              <a
                href="mailto:celyadigitalagence@gmail.com"
                className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-5 py-2.5 text-white shadow-sm hover:bg-indigo-700"
              >
                <Mail className="h-4 w-4" />
                <span className="font-latin" dir="ltr">celyadigitalagence@gmail.com</span>
              </a>
              <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2.5 text-slate-700">
                {isAr ? 'فاس، المغرب — الرمز البريدي 30000 • واتساب: 06 04 81 33 39' : 'Ville Fès • 30000 • WhatsApp : 06 04 81 33 39'}
              </span>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
