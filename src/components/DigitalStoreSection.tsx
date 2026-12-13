import React, { useState } from 'react';
import {
  ShoppingBag,
  Sparkles,
  Check,
  Eye,
  X,
  Database,
} from 'lucide-react';
import { DigitalProduct, Lang } from '../data/agencyData';

interface DigitalStoreSectionProps {
  lang: Lang;
  products: DigitalProduct[];
  isSynced?: boolean;
  onAddToCart: (product: DigitalProduct) => void;
  onOpenAdmin?: () => void;
}

type CategoryFilter = 'all' | 'boost' | 'starter' | 'pro' | 'business';

export const DigitalStoreSection: React.FC<DigitalStoreSectionProps> = ({
  lang,
  products,
  isSynced = false,
  onAddToCart,
  onOpenAdmin,
}) => {
  const isAr = lang === 'ar';
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const [previewProduct, setPreviewProduct] = useState<DigitalProduct | null>(null);
  const [addedId, setAddedId] = useState<string | null>(null);

  const categories: { id: CategoryFilter; label: string }[] = [
    { id: 'all', label: isAr ? 'جميع الباقات' : 'Tous les packs' },
    { id: 'boost', label: 'Pack Boost' },
    { id: 'starter', label: 'Pack Starter' },
    { id: 'pro', label: 'Pack Pro' },
    { id: 'business', label: 'Pack Business' },
  ];

  const filteredProducts =
    filter === 'all'
      ? products
      : products.filter((p) => p.category === filter);

  const handleAdd = (product: DigitalProduct) => {
    onAddToCart(product);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1300);
  };

  return (
    <section id="store" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-extrabold text-indigo-600">
              <Sparkles className="h-3.5 w-3.5 text-amber-500" />
              <span>{isAr ? 'باقات وعروض Celya الرقمية' : 'PACKS & OFFRES CELYA DIGITAL'}</span>
              {isSynced && (
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  {isAr ? 'تحديث تلقائي Supabase' : 'Live Supabase'}
                </span>
              )}
            </div>
            <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-4xl">
              {isAr ? 'اختر الباقة المناسبة لمشروعك الرقمي' : 'Choisissez le pack adapté à votre croissance'}
            </h2>
          </div>

          {/* Filter Pills + Supabase Sync Button */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                  filter === cat.id
                    ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-600/20'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-indigo-300 hover:text-indigo-700'
                }`}
              >
                {cat.label}
              </button>
            ))}
            {onOpenAdmin && (
              <button
                type="button"
                onClick={onOpenAdmin}
                className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-xs font-bold text-indigo-700 transition hover:bg-indigo-100"
              >
                <Database className="h-3.5 w-3.5" />
                <span>{isAr ? 'مزامنة Supabase' : 'Sync Supabase'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Promo Banner */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-indigo-200 bg-gradient-to-r from-indigo-50 via-violet-50 to-amber-50 px-5 py-3 text-xs sm:text-sm">
          <span className="font-bold text-indigo-900">
            {isAr
              ? '🎁 عرض خاص: استخدم كود الخصم CELYA10 داخل السلة للحصول على خصم إضافي 10% على أي باقة!'
              : '🎁 Offre spéciale : utilisez le code CELYA10 dans le panier pour obtenir -10% supplémentaires !'}
          </span>
          <span className="rounded-lg border border-indigo-300 bg-white px-3 py-1 font-latin text-xs font-extrabold tracking-widest text-indigo-700 shadow-xs">
            CELYA10
          </span>
        </div>

        {/* Pack Cards Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product) => {
            const isAdded = addedId === product.id;
            const isFeatured = product.id === 'pack-pro';
            return (
              <div
                key={product.id}
                className={`group flex flex-col overflow-hidden rounded-3xl border bg-white transition duration-300 hover:-translate-y-1.5 ${
                  isFeatured
                    ? 'border-indigo-400 shadow-xl shadow-indigo-950/10 ring-2 ring-indigo-500/15'
                    : 'border-slate-200/90 shadow-sm hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-950/5'
                }`}
              >
                {/* Framed Full Poster Showcase */}
                <div className="relative flex items-center justify-center bg-gradient-to-b from-slate-100 via-indigo-50/40 to-white p-3.5">
                  <div className="relative aspect-[9/15] w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-[#0b1729] shadow-md">
                    <img
                      src={product.image}
                      alt={product.name[lang]}
                      className="h-full w-full object-contain transition duration-500 group-hover:scale-[1.02]"
                    />
                  </div>

                  {product.badge && (
                    <span className="absolute start-6 top-6 rounded-full bg-amber-400 px-3 py-1 text-[11px] font-extrabold text-slate-900 shadow-md">
                      {product.badge[lang]}
                    </span>
                  )}

                  <button
                    onClick={() => setPreviewProduct(product)}
                    className="absolute end-6 top-6 inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-white/95 px-3 py-1.5 text-[11px] font-bold text-slate-800 shadow-sm backdrop-blur-md transition hover:bg-indigo-600 hover:text-white"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>{isAr ? 'تكبير' : 'Agrandir'}</span>
                  </button>
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col p-5 pt-3">
                  <h3 className="text-lg font-extrabold leading-snug text-slate-900">
                    {product.name[lang]}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {product.tagline[lang]}
                  </p>

                  {/* Checklist */}
                  <div className="mt-4 space-y-2">
                    {product.features[lang].slice(0, 3).map((feat) => (
                      <div key={feat} className="flex items-start gap-2 text-xs text-slate-700">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-indigo-600" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Price & CTA */}
                  <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4 mt-5">
                    <div>
                      <span className="font-latin text-xl font-extrabold text-indigo-600">
                        {product.priceRange[lang]}
                      </span>
                    </div>

                    <button
                      onClick={() => handleAdd(product)}
                      className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-extrabold transition ${
                        isAdded
                          ? 'bg-emerald-600 text-white'
                          : isFeatured
                            ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-600/20 hover:brightness-110'
                            : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-600 hover:text-white'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>{isAr ? 'تمت الإضافة' : 'Ajouté'}</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="h-3.5 w-3.5" />
                          <span>{isAr ? 'أضف للسلة' : 'Ajouter'}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick View Modal */}
      {previewProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
          onClick={() => setPreviewProduct(null)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setPreviewProduct(null)}
              className="absolute end-5 top-5 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-xs hover:text-slate-900"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="grid items-center gap-6 md:grid-cols-12">
              <div className="md:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#0b1729]">
                  <img
                    src={previewProduct.image}
                    alt={previewProduct.name[lang]}
                    className="w-full object-contain"
                  />
                </div>
              </div>

              <div className="md:col-span-7">
                {previewProduct.badge && (
                  <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-extrabold text-indigo-700">
                    {previewProduct.badge[lang]}
                  </span>
                )}

                <h3 className="mt-3 text-xl font-extrabold text-slate-900 sm:text-2xl">
                  {previewProduct.name[lang]}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {previewProduct.description[lang]}
                </p>

                <div className="mt-5 space-y-2.5">
                  <div className="text-xs font-bold text-slate-500">
                    {isAr ? 'محتويات الباقة:' : 'Contenu du pack :'}
                  </div>
                  {previewProduct.features[lang].map((feat) => (
                    <div key={feat} className="flex items-center gap-2 text-sm text-slate-700">
                      <Check className="h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
                  <span className="font-latin text-2xl font-extrabold text-indigo-600">
                    {previewProduct.priceRange[lang]}
                  </span>

                  <button
                    onClick={() => {
                      handleAdd(previewProduct);
                      setPreviewProduct(null);
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3 text-sm font-extrabold text-white shadow-md shadow-indigo-600/20"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    <span>{isAr ? 'أضف إلى السلة الآن' : 'Ajouter au panier'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
