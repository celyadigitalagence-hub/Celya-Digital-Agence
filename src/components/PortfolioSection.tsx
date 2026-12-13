import React, { useState } from 'react';
import { ArrowUpLeft, ArrowUpRight, X, CheckCircle2 } from 'lucide-react';
import { Lang, PORTFOLIO_ITEMS, PortfolioItem } from '../data/agencyData';

interface PortfolioSectionProps {
  lang: Lang;
  onOrderSimilar: (title: string) => void;
}

type PortfolioFilter = 'all' | 'design' | 'montage' | 'social' | 'apps';

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  lang,
  onOrderSimilar,
}) => {
  const isAr = lang === 'ar';
  const ArrowIcon = isAr ? ArrowUpLeft : ArrowUpRight;

  const [filter, setFilter] = useState<PortfolioFilter>('all');
  const [selected, setSelected] = useState<PortfolioItem | null>(null);

  const tabs: { id: PortfolioFilter; label: string }[] = [
    { id: 'all', label: isAr ? 'كل الأعمال' : 'Tout voir' },
    { id: 'montage', label: isAr ? 'مونتاج وحملات' : 'Montage & Ads' },
    { id: 'social', label: isAr ? 'إدارة سوشيال ميديا' : 'Social Media' },
    { id: 'design', label: isAr ? 'تصميم وهوية' : 'Design & Branding' },
    { id: 'apps', label: isAr ? 'تطبيقات' : 'Applications' },
  ];

  const items =
    filter === 'all'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === filter);

  return (
    <section id="portfolio" className="relative border-y border-slate-200/80 bg-[#f3f5fc] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-extrabold tracking-wider text-indigo-600">
              {isAr ? 'نماذج من نتائج عملائنا' : 'ÉTUDES DE CAS & RÉALISATIONS'}
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-4xl">
              {isAr ? 'معرض التصميم، المونتاج، وإدارة الحملات' : 'Design, Montage Vidéo & Campagnes qui performent'}
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                  filter === tab.id
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-indigo-300 hover:text-indigo-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {items.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelected(item)}
              className="group cursor-pointer overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-950/5"
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-slate-100">
                <img
                  src={item.image}
                  alt={item.title[lang]}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/35 via-transparent to-transparent" />
                <span className="absolute start-4 top-4 rounded-full border border-white/60 bg-white/95 px-3.5 py-1 text-xs font-extrabold text-indigo-700 shadow-sm backdrop-blur-md">
                  {item.resultBadge[lang]}
                </span>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="font-latin font-bold text-slate-700">{item.client}</span>
                  <span className="inline-flex items-center gap-1 font-extrabold text-indigo-600">
                    {isAr ? 'تفاصيل المشروع' : 'Voir l’étude'}
                    <ArrowIcon className="h-3.5 w-3.5" />
                  </span>
                </div>
                <h3 className="mt-2 text-lg font-extrabold text-slate-900 sm:text-xl">
                  {item.title[lang]}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description[lang]}
                </p>

                <div className="mt-5 grid grid-cols-3 gap-2.5 border-t border-slate-100 pt-4">
                  {item.metrics.map((m) => (
                    <div key={m.label[lang]}>
                      <div className="font-latin text-base font-extrabold text-slate-900">{m.value}</div>
                      <div className="text-[11px] font-medium text-slate-500">{m.label[lang]}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelected(null)}
              className="absolute end-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-600 hover:text-slate-900"
            >
              <X className="h-4 w-4" />
            </button>

            <img
              src={selected.image}
              alt={selected.title[lang]}
              className="aspect-[16/9] w-full rounded-2xl object-cover"
            />
            <div className="mt-5 flex items-center gap-3">
              <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-extrabold text-indigo-700">
                {selected.resultBadge[lang]}
              </span>
              <span className="font-latin text-xs font-bold text-slate-500">
                {selected.client}
              </span>
            </div>
            <h3 className="mt-3 text-xl font-extrabold text-slate-900 sm:text-2xl">
              {selected.title[lang]}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {selected.description[lang]}
            </p>

            <div className="mt-5 space-y-2 rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <div className="text-xs font-bold text-slate-500">
                {isAr ? 'أبرز المخرجات المنفّذة:' : 'Livrables réalisés :'}
              </div>
              {selected.deliverables[lang].map((d) => (
                <div key={d} className="flex items-center gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{d}</span>
                </div>
              ))}
            </div>

            <button
              onClick={() => {
                onOrderSimilar(selected.title[lang]);
                setSelected(null);
              }}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3 text-sm font-extrabold text-white"
            >
              <span>{isAr ? 'اطلب مشروعاً مشابهاً لعلامتك' : 'Commander un projet similaire'}</span>
              <ArrowIcon className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
