import React, { useState } from 'react';
import { Calculator, TrendingUp, PhoneCall, ShieldCheck, ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import { Lang } from '../data/agencyData';

interface CampaignSimulatorProps {
  lang: Lang;
  onBookWithSimulation: (summary: string) => void;
}

export const CampaignSimulator: React.FC<CampaignSimulatorProps> = ({
  lang,
  onBookWithSimulation,
}) => {
  const isAr = lang === 'ar';
  const ArrowIcon = isAr ? ArrowUpLeft : ArrowUpRight;

  const [monthlyAdBudget, setMonthlyAdBudget] = useState(10000);
  const [costPerLead, setCostPerLead] = useState(20);
  const [avgOrderValue, setAvgOrderValue] = useState(350);
  const [withCelya, setWithCelya] = useState(true);
  const unit = isAr ? 'د.م.' : 'DH';

  const confirmationRate = withCelya ? 0.82 : 0.52;
  const upsellFactor = withCelya ? 1.14 : 1.0;

  const totalLeads = Math.round(monthlyAdBudget / costPerLead);
  const confirmedOrders = Math.round(totalLeads * confirmationRate);
  const estimatedRevenue = Math.round(confirmedOrders * avgOrderValue * upsellFactor);
  const roas = (estimatedRevenue / monthlyAdBudget).toFixed(1);

  const baselineConfirmed = Math.round(totalLeads * 0.52);
  const extraConfirmed = Math.max(0, confirmedOrders - baselineConfirmed);

  const handleBook = () => {
    const summary = isAr
      ? `طلب باقة إعلانات + تأكيد طلبيات (ميزانية مقترحة: ${monthlyAdBudget.toLocaleString()} د.م./شهر، متوسط قيمة الطلب: ${avgOrderValue} د.م.، طلبيات مؤكدة متوقعة: ${confirmedOrders})`
      : `Demande Ads + Confirmation (Budget: ${monthlyAdBudget.toLocaleString()} DH/mois, Panier: ${avgOrderValue} DH, Commandes estimées: ${confirmedOrders})`;
    onBookWithSimulation(summary);
  };

  return (
    <section id="simulator" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-indigo-200/80 bg-gradient-to-br from-indigo-50/90 via-white to-amber-50/80 p-6 shadow-xl shadow-indigo-950/5 sm:p-10">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Controls */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white px-3.5 py-1 text-xs font-bold text-indigo-700 shadow-xs">
                <Calculator className="h-3.5 w-3.5" />
                <span>
                  {isAr ? 'حاسبة الحملات وتأكيد الطلبيات التفاعلية' : 'Simulateur Ads & Confirmation COD'}
                </span>
              </div>

              <h2 className="mt-4 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                {isAr
                  ? 'شاهد كيف يضاعف فريق تأكيد الطلبيات أرباح حملتك الإعلانية'
                  : 'Visualisez l’impact de notre centre de confirmation sur votre ROAS'}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                {isAr
                  ? 'أغلب المتاجر تخسر 40% من ميزانيتها بسبب التأخير في الاتصال أو ضعف الإقناع. جرّب الأرقام بنفسك:'
                  : 'Sans rappel rapide, près de 45% des leads sont perdus. Ajustez les curseurs pour simuler vos résultats :'}
              </p>

              {/* Toggle Celya vs Standard */}
              <div className="mt-6 flex rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xs">
                <button
                  onClick={() => setWithCelya(true)}
                  className={`flex-1 rounded-xl py-2.5 text-xs font-bold transition sm:text-sm ${
                    withCelya
                      ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {isAr ? 'مع فريق تأكيد Celya (82% تأكيد + Upsell)' : 'Avec Celya Confirmation (82% + Upsell)'}
                </button>
                <button
                  onClick={() => setWithCelya(false)}
                  className={`flex-1 rounded-xl py-2.5 text-xs font-bold transition sm:text-sm ${
                    !withCelya ? 'bg-slate-200 text-slate-900' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {isAr ? 'تأكيد تقليدي متأخر (52%)' : 'Confirmation standard (52%)'}
                </button>
              </div>

              {/* Sliders */}
              <div className="mt-7 space-y-5">
                <div>
                  <div className="mb-2 flex justify-between text-xs font-bold">
                    <span className="text-slate-700">
                      {isAr ? 'الميزانية الإعلانية الشهرية' : 'Budget publicitaire mensuel'}
                    </span>
                    <span className="font-latin text-sm font-extrabold text-indigo-600">
                      {monthlyAdBudget.toLocaleString()} {unit}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={3000}
                    max={50000}
                    step={1000}
                    value={monthlyAdBudget}
                    onChange={(e) => setMonthlyAdBudget(Number(e.target.value))}
                    className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-indigo-600"
                  />
                </div>

                <div>
                  <div className="mb-2 flex justify-between text-xs font-bold">
                    <span className="text-slate-700">
                      {isAr ? 'تكلفة الطلبية / الرسالة (CPL)' : 'Coût par lead (CPL)'}
                    </span>
                    <span className="font-latin text-sm font-extrabold text-indigo-600">
                      {costPerLead} {unit}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={8}
                    max={80}
                    step={2}
                    value={costPerLead}
                    onChange={(e) => setCostPerLead(Number(e.target.value))}
                    className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-indigo-600"
                  />
                </div>

                <div>
                  <div className="mb-2 flex justify-between text-xs font-bold">
                    <span className="text-slate-700">
                      {isAr ? 'متوسط سعر المنتج أو الخدمة' : 'Valeur moyenne commande / service'}
                    </span>
                    <span className="font-latin text-sm font-extrabold text-indigo-600">
                      {avgOrderValue} {unit}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={150}
                    max={1500}
                    step={10}
                    value={avgOrderValue}
                    onChange={(e) => setAvgOrderValue(Number(e.target.value))}
                    className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-indigo-600"
                  />
                </div>
              </div>
            </div>

            {/* Right Results Panel */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-6">
              <div>
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <span className="text-xs font-bold text-slate-500">
                    {isAr ? 'التقدير الشهري المتوقع' : 'PROJECTION MENSUELLE ESTIMÉE'}
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      withCelya
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {withCelya
                      ? isAr
                        ? 'مُفعّل: تأكيد Celya السريع'
                        : 'Mode Celya Activé'
                      : isAr
                        ? 'بدون تأكيد احترافي'
                        : 'Mode Standard'}
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <div className="text-xs font-semibold text-slate-600">
                      {isAr ? 'إجمالي الطلبيات الواردة' : 'Leads générés'}
                    </div>
                    <div className="mt-1 font-latin text-2xl font-extrabold text-slate-900">
                      {totalLeads}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                      <PhoneCall className="h-3.5 w-3.5" />
                      <span>{isAr ? 'الطلبيات المؤكدة' : 'Commandes confirmées'}</span>
                    </div>
                    <div className="mt-1 font-latin text-2xl font-extrabold text-emerald-700">
                      {confirmedOrders}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
                    <div className="text-xs font-bold text-amber-800">
                      {isAr ? 'المبيعات المتوقعة' : 'Chiffre d’affaires estimé'}
                    </div>
                    <div className="mt-1 font-latin text-2xl font-extrabold text-amber-700">
                      {estimatedRevenue.toLocaleString()} {unit}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-indigo-200 bg-indigo-50 p-4">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-700">
                      <TrendingUp className="h-3.5 w-3.5" />
                      <span>{isAr ? 'العائد الإعلاني ROAS' : 'ROAS estimé'}</span>
                    </div>
                    <div className="mt-1 font-latin text-2xl font-extrabold text-indigo-700">
                      {roas}x
                    </div>
                  </div>
                </div>

                {withCelya && extraConfirmed > 0 && (
                  <div className="mt-4 flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-800">
                    <ShieldCheck className="h-5 w-5 shrink-0 text-emerald-600" />
                    <span>
                      {isAr
                        ? `فريق Celya ينقذ لك نحو +${extraConfirmed} طلبية إضافية شهرياً مقارنة بالتأكيد التقليدي!`
                        : `Notre équipe récupère environ +${extraConfirmed} commandes confirmées supplémentaires par mois !`}
                    </span>
                  </div>
                )}
              </div>

              <button
                onClick={handleBook}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3.5 text-sm font-extrabold text-white shadow-md shadow-indigo-600/20 transition hover:brightness-110"
              >
                <span>
                  {isAr ? 'اطلب خطة حملات وتأكيد بهذه الأرقام' : 'Lancer une campagne avec cet objectif'}
                </span>
                <ArrowIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
