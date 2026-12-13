import React, { useEffect, useState } from 'react';
import { Check, Send, CheckCircle2, Sparkles, Phone, Mail, MapPin, Landmark, MessageCircle } from 'lucide-react';
import { AgencyPackage, Lang, SERVICE_PILLARS, ServiceId } from '../data/agencyData';

interface OrderAndContactSectionProps {
  lang: Lang;
  packages: AgencyPackage[];
  preselectedService: ServiceId;
  prefilledNotes: string;
}

export const OrderAndContactSection: React.FC<OrderAndContactSectionProps> = ({
  lang,
  packages,
  preselectedService,
  prefilledNotes,
}) => {
  const isAr = lang === 'ar';

  const [selectedServices, setSelectedServices] = useState<ServiceId[]>([preselectedService]);
  const [selectedPackage, setSelectedPackage] = useState<string>('pkg-growth');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [businessType, setBusinessType] = useState('');
  const [notes, setNotes] = useState(prefilledNotes);
  const [submittedOrder, setSubmittedOrder] = useState<{
    ref: string;
    whatsappUrl: string;
    mailtoUrl: string;
  } | null>(null);

  useEffect(() => {
    setSelectedServices((prev) =>
      prev.includes(preselectedService) ? prev : [...prev, preselectedService]
    );
  }, [preselectedService]);

  useEffect(() => {
    if (prefilledNotes) {
      setNotes(prefilledNotes);
    }
  }, [prefilledNotes]);

  const toggleService = (id: ServiceId) => {
    setSelectedServices((prev) =>
      prev.includes(id) ? (prev.length > 1 ? prev.filter((item) => item !== id) : prev) : [...prev, id]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    const refCode = `CEL-${Math.floor(1000 + Math.random() * 9000)}`;
    const serviceNames = selectedServices
      .map((id) => SERVICE_PILLARS.find((s) => s.id === id)?.badge[lang] || id)
      .join(' | ');
    const pkgObj = packages.find((p) => p.id === selectedPackage);
    const pkgLabel = pkgObj ? `${pkgObj.name[lang]} (${pkgObj.priceLabel[lang]})` : selectedPackage;

    const message = [
      `✨ طلب جديد — Celya Digital Agence`,
      `رقم الطلب: ${refCode}`,
      `الاسم: ${name}`,
      `الهاتف / واتساب: ${phone}`,
      `المجال: ${businessType || '-'}`,
      `الخدمات: ${serviceNames}`,
      `الباقة: ${pkgLabel}`,
      `ملاحظات: ${notes || '-'}`,
    ].join('\n');

    const whatsappUrl = `https://wa.me/212604813339?text=${encodeURIComponent(message)}`;
    const mailtoUrl = `mailto:celyadigitalagece@gmail.com?subject=${encodeURIComponent(
      `طلب جديد ${refCode} - Celya Digital Agence`
    )}&body=${encodeURIComponent(message)}`;

    setSubmittedOrder({ ref: refCode, whatsappUrl, mailtoUrl });
    try {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    } catch {
      // Ignore popup restrictions; direct action links remain visible
    }
  };

  return (
    <section id="contact" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Packages */}
        <div className="mb-16">
          <div className="text-center">
            <span className="text-xs font-extrabold tracking-wider text-indigo-600">
              {isAr ? 'باقات مرنة تناسب حجم مشروعك' : 'FORFAITS FLEXIBLES'}
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-4xl">
              {isAr ? 'اختر الباقة المناسبة أو صمّم خطتك الخاصة' : 'Choisissez votre pack ou créez votre offre sur-mesure'}
            </h2>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {packages.map((pkg) => {
              const isChosen = selectedPackage === pkg.id;
              return (
                <div
                  key={pkg.id}
                  className={`relative flex flex-col rounded-3xl border p-6 transition sm:p-7 ${
                    pkg.featured
                      ? 'border-indigo-400 bg-gradient-to-b from-indigo-50/70 via-white to-white shadow-xl shadow-indigo-950/10'
                      : 'border-slate-200 bg-white shadow-sm'
                  }`}
                >
                  {pkg.featured && (
                    <span className="absolute -top-3 start-6 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-3 py-1 text-[11px] font-extrabold text-white shadow-sm">
                      <Sparkles className="h-3 w-3" />
                      {isAr ? 'الأكثر طلباً' : 'Plus populaire'}
                    </span>
                  )}

                  <h3 className="text-xl font-extrabold text-slate-900">{pkg.name[lang]}</h3>
                  <p className="mt-1 text-xs text-slate-600">{pkg.subtitle[lang]}</p>

                  <div className="mt-5 flex items-baseline gap-2 border-b border-slate-100 pb-5">
                    <span className="font-latin text-3xl font-extrabold text-indigo-600">
                      {pkg.priceLabel[lang]}
                    </span>
                    <span className="text-xs font-medium text-slate-500">{pkg.period[lang]}</span>
                  </div>

                  <div className="mt-5 flex-1 space-y-3">
                    {pkg.features[lang].map((feat) => (
                      <div key={feat} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  <a
                    href="#order-form"
                    onClick={() => setSelectedPackage(pkg.id)}
                    className={`mt-7 block w-full rounded-full py-3 text-center text-sm font-extrabold transition ${
                      isChosen || pkg.featured
                        ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-600/20 hover:brightness-110'
                        : 'border border-slate-200 bg-slate-50 text-slate-800 hover:border-indigo-400 hover:bg-indigo-50 hover:text-indigo-700'
                    }`}
                  >
                    {pkg.cta[lang]}
                  </a>
                </div>
              );
            })}
          </div>
        </div>

        {/* Interactive Order & Confirmation Form */}
        <div
          id="order-form"
          className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-10"
        >
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Agency Contact Column */}
            <div className="lg:col-span-5">
              <span className="text-xs font-extrabold text-indigo-600">
                {isAr ? 'تواصل مباشر وسريع' : 'CONTACT DIRECT'}
              </span>
              <h3 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                {isAr ? 'احجز خدمتك مع Celya Digital Agence' : 'Démarrez avec Celya Digital Agence'}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {isAr
                  ? 'أرسل تفاصيل مشروعك أو المنتجات التي ترغب في تسويقها وتأكيد طلبياتها، وسيتواصل معك مستشارنا خلال ساعات قليلة.'
                  : 'Partagez votre besoin (App, Ads & Confirmation, Social Media ou Design/Montage) et recevez un plan d’action sous quelques heures.'}
              </p>

              <div className="mt-8 space-y-4">
                <a
                  href="https://wa.me/212604813339"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4 transition hover:border-emerald-400 hover:bg-emerald-50"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-500">{isAr ? 'واتساب مباشر (اضغط للمراسلة)' : 'WhatsApp Direct'}</div>
                    <div className="font-latin text-sm font-extrabold text-slate-900" dir="ltr">
                      06 04 81 33 39
                    </div>
                  </div>
                </a>

                <a
                  href="mailto:celyadigitalagece@gmail.com"
                  className="flex items-center gap-3.5 rounded-2xl border border-slate-200/80 bg-indigo-50/50 p-4 transition hover:border-indigo-300 hover:bg-indigo-50"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-500">{isAr ? 'البريد المهني' : 'Email professionnel'}</div>
                    <div className="font-latin text-sm font-extrabold text-slate-900">
                      celyadigitalagece@gmail.com
                    </div>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 rounded-2xl border border-slate-200/80 bg-amber-50/50 p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-500">{isAr ? 'المقر والعنوان البريدي' : 'Ville & Code Postal'}</div>
                    <div className="text-sm font-extrabold text-slate-900">
                      {isAr
                        ? 'فاس، المغرب — الرمز البريدي 30000'
                        : 'Ville Fès • Code Postal 30000 (Maroc)'}
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/90 p-4">
                  <div className="flex items-center gap-2 text-xs font-extrabold text-slate-800">
                    <Landmark className="h-4 w-4 text-indigo-600" />
                    <span>
                      {isAr
                        ? 'طرق الدفع المعتمدة (تحويل بنكي و Cash Plus)'
                        : 'Moyens de paiement (Virement & Cash Plus)'}
                    </span>
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {['Cash Plus', 'CIH Bank', 'Attijariwafa Bank'].map((bank) => (
                      <span
                        key={bank}
                        className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-latin text-[11px] font-bold text-slate-700 shadow-2xs"
                      >
                        {bank}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Form Column */}
            <div className="lg:col-span-7">
              {submittedOrder ? (
                <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
                  <CheckCircle2 className="h-14 w-14 text-emerald-600" />
                  <h4 className="mt-4 text-xl font-extrabold text-slate-900">
                    {isAr ? 'تم استلام طلبك بنجاح!' : 'Votre demande a bien été enregistrée !'}
                  </h4>
                  <p className="mt-2 max-w-md text-sm text-slate-600">
                    {isAr
                      ? 'يمكنك إرسال تفاصيل طلبك مباشرة عبر واتساب (0604813339) أو عبر Gmail (celyadigitalagece@gmail.com).'
                      : 'Envoyez directement les détails via WhatsApp (0604813339) ou Gmail (celyadigitalagece@gmail.com).'}
                  </p>
                  <div className="mt-5 rounded-xl border border-emerald-200 bg-white px-5 py-3 shadow-xs">
                    <span className="text-xs text-slate-500">
                      {isAr ? 'رقم تتبع الطلب: ' : 'Référence : '}
                    </span>
                    <span className="font-latin text-base font-extrabold text-indigo-600">
                      {submittedOrder.ref}
                    </span>
                  </div>
                  <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={submittedOrder.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-2.5 text-xs font-extrabold text-white shadow-sm hover:bg-emerald-700"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>{isAr ? 'إرسال عبر واتساب 0604813339' : 'Envoyer sur WhatsApp 0604813339'}</span>
                    </a>
                    <a
                      href={submittedOrder.mailtoUrl}
                      className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-5 py-2.5 text-xs font-extrabold text-white shadow-sm hover:bg-indigo-700"
                    >
                      <Mail className="h-4 w-4" />
                      <span>{isAr ? 'إرسال عبر Gmail' : 'Envoyer par Gmail'}</span>
                    </a>
                  </div>
                  <button
                    onClick={() => {
                      setSubmittedOrder(null);
                      setName('');
                      setPhone('');
                      setBusinessType('');
                      setNotes('');
                    }}
                    className="mt-5 rounded-full border border-slate-300 bg-white px-5 py-2 text-xs font-bold text-slate-800 hover:border-indigo-400"
                  >
                    {isAr ? 'إرسال طلب جديد' : 'Envoyer une autre demande'}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="mb-2 block text-xs font-bold text-slate-700">
                      {isAr ? 'اختر الخدمات المطلوبة (يمكن اختيار أكثر من خدمة):' : 'Services souhaités :'}
                    </label>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {SERVICE_PILLARS.map((srv) => {
                        const active = selectedServices.includes(srv.id);
                        return (
                          <button
                            type="button"
                            key={srv.id}
                            onClick={() => toggleService(srv.id)}
                            className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-start text-xs font-bold transition ${
                              active
                                ? 'border-indigo-500 bg-indigo-50 text-indigo-800'
                                : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-indigo-300'
                            }`}
                          >
                            <span className="line-clamp-1">{srv.badge[lang]}</span>
                            {active && <Check className="h-4 w-4 shrink-0 text-indigo-600" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-bold text-slate-700">
                        {isAr ? 'الاسم الكامل *' : 'Nom complet *'}
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={isAr ? 'مثال: سلمى بنعلي' : 'Ex : Salma Benali'}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-indigo-500 focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-bold text-slate-700">
                        {isAr ? 'رقم الهاتف / واتساب *' : 'Téléphone / WhatsApp *'}
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+212 6..."
                        dir="ltr"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-indigo-500 focus:bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-bold text-slate-700">
                        {isAr ? 'مجال المشروع أو المنتج' : 'Secteur / Produit'}
                      </label>
                      <input
                        type="text"
                        value={businessType}
                        onChange={(e) => setBusinessType(e.target.value)}
                        placeholder={isAr ? 'متجر إلكتروني، عيادة، تطبيق...' : 'E-commerce, clinique, app...'}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-indigo-500 focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-bold text-slate-700">
                        {isAr ? 'الباقة المختارة' : 'Pack sélectionné'}
                      </label>
                      <select
                        value={selectedPackage}
                        onChange={(e) => setSelectedPackage(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:bg-white"
                      >
                        {packages.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.name[lang]} ({p.priceLabel[lang]})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-slate-700">
                      {isAr ? 'تفاصيل إضافية عن طلبك' : 'Détails de votre projet'}
                    </label>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={
                        isAr
                          ? 'أخبرنا عن أهدافك: عدد الطلبيات اليومي، نوع التطبيق أو التصاميم المطلوبة...'
                          : 'Parlez-nous de vos objectifs : volume de commandes, type d’app ou créatives...'
                      }
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-indigo-500 focus:bg-white"
                    />
                  </div>

                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-indigo-600/20 transition hover:brightness-110"
                  >
                    <Send className="h-4 w-4" />
                    <span>{isAr ? 'تأكيد وإرسال الطلب الآن' : 'Envoyer et confirmer ma demande'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
