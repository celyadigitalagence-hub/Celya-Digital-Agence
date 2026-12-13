import React from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Smartphone,
  Megaphone,
  Share2,
  Clapperboard,
  ArrowUpLeft,
  ArrowUpRight,
  CheckCircle2,
  PhoneCall,
} from 'lucide-react';
import { Lang, ServiceId } from '../data/agencyData';

interface HeroSectionProps {
  lang: Lang;
  onSelectService: (id: ServiceId) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ lang, onSelectService }) => {
  const isAr = lang === 'ar';
  const ArrowIcon = isAr ? ArrowUpLeft : ArrowUpRight;

  const pillars = [
    {
      id: 'digital-products' as ServiceId,
      icon: Smartphone,
      label: isAr ? 'بيع التطبيقات والمنتجات الرقمية' : 'Apps & Produits Digitaux',
      color: 'text-indigo-700 border-indigo-200 bg-indigo-50 hover:bg-indigo-100/80',
    },
    {
      id: 'ads-confirmation' as ServiceId,
      icon: Megaphone,
      label: isAr ? 'حملات إعلانية & تأكيد الطلبيات' : 'Ads & Confirmation COD',
      color: 'text-amber-700 border-amber-200 bg-amber-50 hover:bg-amber-100/80',
    },
    {
      id: 'social-media' as ServiceId,
      icon: Share2,
      label: isAr ? 'إدارة صفحات السوشيال ميديا' : 'Social Media Management',
      color: 'text-emerald-700 border-emerald-200 bg-emerald-50 hover:bg-emerald-100/80',
    },
    {
      id: 'design-montage' as ServiceId,
      icon: Clapperboard,
      label: isAr ? 'تصميم & مونتاج إبداعي' : 'Design & Montage Vidéo',
      color: 'text-rose-700 border-rose-200 bg-rose-50 hover:bg-rose-100/80',
    },
  ];

  const stats = [
    { value: '82%', label: isAr ? 'متوسط نسبة تأكيد الطلبيات' : 'Taux de confirmation moyen' },
    { value: '4.8x', label: isAr ? 'العائد الإعلاني للمتاجر (ROAS)' : 'ROAS moyen e-commerce' },
    { value: '+140', label: isAr ? 'تطبيق ومنتج رقمي مباع' : 'Apps & produits digitaux' },
    { value: '+850', label: isAr ? 'تصميم وفيديو مونتاج' : 'Designs & vidéos livrés' },
  ];

  return (
    <section id="top" className="relative overflow-hidden bg-agency-grid pb-16 pt-12 sm:pb-24 sm:pt-16">
      {/* Soft Pastel Ambient Washes */}
      <div className="pointer-events-none absolute -top-28 start-1/5 h-96 w-96 rounded-full bg-indigo-200/55 blur-[110px]" />
      <div className="pointer-events-none absolute top-20 end-1/6 h-80 w-80 rounded-full bg-amber-200/50 blur-[100px]" />
      <div className="pointer-events-none absolute bottom-0 start-1/2 h-72 w-72 rounded-full bg-rose-100/60 blur-[110px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white/90 px-4 py-1.5 text-xs font-bold text-indigo-700 shadow-xs">
              <Sparkles className="h-3.5 w-3.5 text-amber-500" />
              <span className="font-latin tracking-wide">Celya Digital Agence</span>
              <span className="text-slate-300">•</span>
              <span>{isAr ? 'شريكك المتكامل للنمو والمبيعات' : 'Votre partenaire croissance 360°'}</span>
            </div>

            <h1 className="text-3xl font-extrabold leading-[1.22] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.35rem]">
              {isAr ? (
                <>
                  نُصمّم، نُسوّق،{' '}
                  <span className="gold-gradient-text">ونُؤكّد طلبياتك</span>
                  <br />
                  لتنمو مبيعاتك الرقمية بثقة
                </>
              ) : (
                <>
                  Nous créons, promouvons{' '}
                  <span className="gold-gradient-text">et confirmons vos ventes</span>
                  <br />
                  de bout en bout
                </>
              )}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {isAr
                ? 'وكالة رقمية متكاملة تجمع بين بيع التطبيقات والمنتجات الرقمية، إدارة الحملات الإعلانية مع فريق تأكيد الطلبيات، تسيير صفحات السوشيال ميديا، والتصميم والمونتاج الاحترافي تحت سقف واحد.'
                : 'Agence digitale tout-en-un : vente d’applications & produits digitaux, campagnes publicitaires avec centre de confirmation de commandes, gestion réseaux sociaux et studio design & montage.'}
            </p>

            {/* Interactive 4-Pillar Quick Chips */}
            <div className="mt-7 flex flex-wrap gap-2.5">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <button
                    key={pillar.id}
                    onClick={() => {
                      onSelectService(pillar.id);
                      document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold shadow-xs transition hover:scale-[1.02] ${pillar.color}`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{pillar.label}</span>
                  </button>
                );
              })}
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-7 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-indigo-600/25 transition hover:brightness-110"
              >
                <span>{isAr ? 'اطلب خدمة أو استشارة الآن' : 'Lancer ma campagne / projet'}</span>
                <ArrowIcon className="h-4 w-4" />
              </a>
              <a
                href="#store"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3.5 text-sm font-bold text-slate-800 shadow-sm transition hover:border-indigo-300 hover:bg-indigo-50/50"
              >
                <span>{isAr ? 'تصفّح التطبيقات والمنتجات الرقمية' : 'Explorer la boutique Apps'}</span>
              </a>
            </div>
          </motion.div>

          {/* Visual Showcase Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="relative lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-2.5 shadow-2xl shadow-indigo-950/10">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <img
                  src="/images/hero-studio.png"
                  alt="Celya Digital Agence Studio"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/45 via-transparent to-transparent" />
              </div>

              {/* Floating Live Confirmation Card */}
              <div className="glass-panel absolute bottom-5 start-5 end-5 rounded-2xl p-4 shadow-lg">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                      <PhoneCall className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-extrabold text-slate-900">
                        {isAr ? 'تأكيد الطلبيات المباشر • Live COD' : 'Confirmation Commandes • Live'}
                      </p>
                      <p className="text-[11px] font-medium text-slate-600">
                        {isAr ? 'اتصال وتأكيد خلال أقل من 8 دقائق' : 'Rappel & WhatsApp en moins de 8 min'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-extrabold text-emerald-700">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>82%</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Stats Bar */}
        <div className="mt-12 grid grid-cols-2 gap-4 rounded-2xl border border-slate-200/80 bg-white/95 p-5 shadow-sm sm:grid-cols-4 sm:p-6">
          {stats.map((item) => (
            <div key={item.label} className="text-center sm:text-start">
              <div className="font-latin text-2xl font-extrabold text-indigo-600 sm:text-3xl">
                {item.value}
              </div>
              <div className="mt-1 text-xs font-semibold text-slate-600 sm:text-sm">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
