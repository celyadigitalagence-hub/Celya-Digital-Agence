import React, { useState } from 'react';
import {
  ShoppingBag,
  Star,
  Sparkles,
  Check,
  Eye,
  X,
  Clock,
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

type CategoryFilter = 'all' | 'apps' | 'packs' | 'automation';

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
    { id: 'all', label: isAr ? 'الكل' : 'Tous' },
    { id: 'apps', label: isAr ? 'تطبيقات جاهزة' : 'Applications' },
    { id: 'packs', label: isAr ? 'باقات تصميم ومونتاج' : 'Packs Créatifs' },
    { id: 'automation', label: isAr ? 'أتمتة وواتساب' : 'Automatisation' },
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
              <span>{isAr ? 'متجر التطبيقات والمنتجات الرقمية' : 'BOUTIQUE APPS & PRODUITS DIGITAUX'}</span>
              {isSynced && (
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  {isAr ? 'تحديث تلقائي Supabase' : 'Live Supabase'}
                </span>
              )}
            </div>
            <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-4xl">
              {isAr ? 'تطبيقات ومنتجات رقمية جاهزة للإطلاق الفوري' : 'Solutions digitales prêtes à générer du revenu'}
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
              ? '🎁 عرض خاص: استخدم كود الخصم CELYA10 داخل السلة للحصول على خصم إضافي 10% على جميع التطبيقات والباقات!'
              : '🎁 Offre spéciale : utilisez le code CELYA10 dans le panier pour obtenir -10% supplémentaires !'}
          </span>
          <span className="rounded-lg border border-indigo-300 bg-white px-3 py-1 font-latin text-xs font-extrabold tracking-widest text-indigo-700 shadow-xs">
            CELYA10
          </span>
        </div>

        {/* Product Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => {
            const isAdded = addedId === product.id;
            return (
              <div
                key={product.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-950/5"
              >
                {/* Image */}
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                  <img
                    src={product.image}
                    alt={product.name[lang]}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/25 via-transparent to-transparent" />

                  {product.badge && (
                    <span className="absolute start-3 top-3 rounded-full bg-amber-400 px-3 py-1 text-[11px] font-extrabold text-slate-900 shadow-sm">
                      {product.badge[lang]}
                    </span>
                  )}

                  <button
                    onClick={() => setPreviewProduct(product)}
                    className="absolute end-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/70 bg-white/90 px-3 py-1.5 text-[11px] font-bold text-slate-800 backdrop-blur-md transition hover:bg-indigo-600 hover:text-white"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>{isAr ? 'معاينة' : 'Aperçu'}</span>
                  </button>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col p-5">
                  <div className="mb-2 flex items-center justify-between text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1 text-amber-600">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-500" />
                      <span className="font-latin font-bold text-slate-800">{product.rating}</span>
                      <span className="text-slate-400">({product.salesCount})</span>
                    </span>
                    <span className="inline-flex items-center gap-1 font-medium text-slate-500">
                      <Clock className="h-3 w-3" />
                      {product.deliveryTime[lang]}
                    </span>
                  </div>

                  <h3 className="text-base font-extrabold leading-snug text-slate-900">
                    {product.name[lang]}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600">
                    {product.tagline[lang]}
                  </p>

                  {/* Tech badges */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {product.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-latin text-[10px] font-semibold text-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Price & CTA */}
                  <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4 mt-5">
                    <div>
                      <div className="flex items-baseline gap-2">
                        <span className="font-latin text-lg font-extrabold text-indigo-600">
                          {product.priceRange[lang]}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleAdd(product)}
                      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition ${
                        isAdded
                          ? 'bg-emerald-600 text-white'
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"
          onClick={() => setPreviewProduct(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setPreviewProduct(null)}
              className="absolute end-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-600 hover:text-slate-900"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <img
                src={previewProduct.image}
                alt={previewProduct.name[lang]}
                className="aspect-[16/9] w-full object-cover"
              />
            </div>

            <div className="mt-5">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded-full bg-indigo-50 px-3 py-1 font-bold text-indigo-700">
                  {previewProduct.deliveryTime[lang]}
                </span>
                <span className="text-slate-500">
                  ★ {previewProduct.rating} • {previewProduct.salesCount}{' '}
                  {isAr ? 'عملية شراء' : 'ventes'}
                </span>
              </div>

              <h3 className="mt-3 text-xl font-extrabold text-slate-900 sm:text-2xl">
                {previewProduct.name[lang]}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {previewProduct.description[lang]}
              </p>

              <div className="mt-5 space-y-2">
                <div className="text-xs font-bold text-slate-500">
                  {isAr ? 'ما الذي تحصل عليه:' : 'Inclus dans ce produit :'}
                </div>
                {previewProduct.features[lang].map((feat) => (
                  <div key={feat} className="flex items-center gap-2 text-sm text-slate-700">
                    <Check className="h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-latin text-xl font-extrabold text-indigo-600">
                    {previewProduct.priceRange[lang]}
                  </span>
                </div>

                <button
                  onClick={() => {
                    handleAdd(previewProduct);
                    setPreviewProduct(null);
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3 text-sm font-extrabold text-white"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>{isAr ? 'أضف إلى السلة الآن' : 'Ajouter au panier'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
