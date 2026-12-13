import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Smartphone,
  Megaphone,
  Share2,
  Clapperboard,
  Check,
  ArrowUpLeft,
  ArrowUpRight,
} from 'lucide-react';
import { Lang, SERVICE_PILLARS, ServiceId } from '../data/agencyData';

interface ServicesSectionProps {
  lang: Lang;
  activeServiceId: ServiceId;
  onSelectService: (id: ServiceId) => void;
  onOrderService: (id: ServiceId) => void;
}

const ICONS: Record<ServiceId, React.ElementType> = {
  'digital-products': Smartphone,
  'ads-confirmation': Megaphone,
  'social-media': Share2,
  'design-montage': Clapperboard,
};

const LIGHT_ACCENTS: Record<ServiceId, { text: string; bg: string; badge: string }> = {
  'digital-products': { text: '#4F46E5', bg: '#EEF2FF', badge: 'bg-indigo-50 text-indigo-700 border-indigo-200' },
  'ads-confirmation': { text: '#D97706', bg: '#FFFBEB', badge: 'bg-amber-50 text-amber-700 border-amber-200' },
  'social-media': { text: '#059669', bg: '#ECFDF5', badge: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  'design-montage': { text: '#E11D48', bg: '#FFF1F2', badge: 'bg-rose-50 text-rose-700 border-rose-200' },
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  lang,
  activeServiceId,
  onSelectService,
  onOrderService,
}) => {
  const isAr = lang === 'ar';
  const ArrowIcon = isAr ? ArrowUpLeft : ArrowUpRight;
  const activeService = SERVICE_PILLARS.find((s) => s.id === activeServiceId) || SERVICE_PILLARS[0];
  const activeColors = LIGHT_ACCENTS[activeService.id];

  return (
    <section id="services" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-extrabold tracking-wider text-indigo-600">
              {isAr ? 'أركان الوكالة الأربعة' : 'NOS 4 PILIERS D’EXPERTISE'}
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-4xl">
              {isAr ? 'خدمات رقمية متكاملة من الفكرة حتى تأكيد البيع' : 'Des services digitaux pensés pour convertir'}
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-600">
            {isAr
              ? 'اختر أي خدمة لاستعراض التفاصيل، خطة العمل، والنتائج المتوقعة لمشروعك.'
              : 'Sélectionnez un service pour explorer les livrables, la méthodologie et l’impact concret.'}
          </p>
        </div>

        {/* 4 Selector Tabs */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICE_PILLARS.map((service) => {
            const Icon = ICONS[service.id];
            const isSelected = service.id === activeServiceId;
            const palette = LIGHT_ACCENTS[service.id];
            return (
              <button
                key={service.id}
                onClick={() => onSelectService(service.id)}
                className={`group flex flex-col items-start rounded-2xl border p-4 text-start transition-all duration-200 ${
                  isSelected
                    ? 'border-indigo-500 bg-white shadow-lg shadow-indigo-500/10 ring-2 ring-indigo-500/15'
                    : 'border-slate-200/80 bg-white/75 hover:border-indigo-300 hover:bg-white'
                }`}
              >
                <div
                  className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: palette.bg,
                    color: palette.text,
                  }}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <span className="text-[11px] font-semibold text-slate-500">{service.badge[lang]}</span>
                <h3 className="mt-1 text-sm font-bold leading-snug text-slate-900 group-hover:text-indigo-700">
                  {service.title[lang]}
                </h3>
              </button>
            );
          })}
        </div>

        {/* Active Service Spotlight */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeService.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="mt-6 overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-8 lg:p-10"
          >
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className={`inline-block rounded-full border px-3 py-1 text-xs font-bold ${activeColors.badge}`}>
                  {activeService.badge[lang]}
                </span>
                <h3 className="mt-3 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                  {activeService.title[lang]}
                </h3>
                <p className="mt-2 text-sm font-bold text-indigo-600">{activeService.subtitle[lang]}</p>
                <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {activeService.description[lang]}
                </p>

                {/* Metrics */}
                <div className="mt-6 grid grid-cols-3 gap-3">
                  {activeService.metrics.map((m) => (
                    <div
                      key={m.label[lang]}
                      className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-3.5"
                    >
                      <div className="font-latin text-lg font-extrabold text-slate-900 sm:text-xl">
                        {m.value}
                      </div>
                      <div className="mt-0.5 text-[11px] font-medium text-slate-500">{m.label[lang]}</div>
                    </div>
                  ))}
                </div>

                {/* Deliverables */}
                <div className="mt-6 space-y-2.5">
                  {activeService.deliverables[lang].map((item) => (
                    <div key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-indigo-700">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Workflow Steps */}
                <div className="mt-7 grid gap-3 sm:grid-cols-3">
                  {activeService.workflow.map((step, idx) => (
                    <div
                      key={step.title[lang]}
                      className="rounded-xl border border-slate-200/80 bg-[#faf9f6] p-3.5"
                    >
                      <div className="font-latin text-xs font-extrabold text-indigo-600">0{idx + 1}</div>
                      <div className="mt-1 text-xs font-bold text-slate-900">{step.title[lang]}</div>
                      <div className="mt-1 text-[11px] leading-relaxed text-slate-600">
                        {step.detail[lang]}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <button
                    onClick={() => onOrderService(activeService.id)}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3 text-sm font-extrabold text-white shadow-md shadow-indigo-600/20 transition hover:brightness-110"
                  >
                    <span>{isAr ? 'اطلب هذه الخدمة الآن' : 'Commander ce service'}</span>
                    <ArrowIcon className="h-4 w-4" />
                  </button>
                  {activeService.id === 'digital-products' && (
                    <a
                      href="#store"
                      className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-bold text-slate-800 transition hover:border-indigo-300 hover:bg-indigo-50"
                    >
                      {isAr ? 'استعرض المنتجات الجاهزة' : 'Voir le catalogue'}
                    </a>
                  )}
                </div>
              </div>

              {/* Image Showcase */}
              <div className="lg:col-span-5">
                <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-lg">
                  <img
                    src={activeService.image}
                    alt={activeService.title[lang]}
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/45 via-transparent to-transparent" />
                  <div className="absolute bottom-4 start-4 end-4 flex items-center justify-between rounded-xl border border-white/60 bg-white/90 px-4 py-2.5 backdrop-blur-md">
                    <span className="text-xs font-bold text-slate-900">Celya Digital Agence</span>
                    <span className="text-xs font-extrabold text-indigo-600">
                      {isAr ? 'ضمان الجودة والنتائج' : 'Qualité & Résultats'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
