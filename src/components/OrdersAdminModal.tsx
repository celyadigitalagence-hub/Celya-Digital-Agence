import React, { useEffect, useState } from 'react';
import {
  X,
  Database,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  RefreshCw,
  UploadCloud,
} from 'lucide-react';
import { DigitalProduct, Lang } from '../data/agencyData';
import {
  getSupabaseUrl,
  seedProductsToSupabase,
  setSupabaseUrl,
  SUPABASE_PUBLISHABLE_KEY,
  SUPABASE_REGION,
  SUPABASE_SQL_SCHEMA,
  testSupabaseConnection,
} from '../lib/supabase';

interface OrdersAdminModalProps {
  lang: Lang;
  isOpen: boolean;
  onClose: () => void;
  products: DigitalProduct[];
  catalogSynced: boolean;
  onUpdateProductPrice: (id: string, newPrice: number) => void;
  onRefreshCatalog: () => Promise<{ synced: boolean; count: number }>;
}

export const OrdersAdminModal: React.FC<OrdersAdminModalProps> = ({
  lang,
  isOpen,
  onClose,
  products,
  catalogSynced,
  onUpdateProductPrice,
  onRefreshCatalog,
}) => {
  const isAr = lang === 'ar';
  const [urlInput, setUrlInput] = useState('');
  const [status, setStatus] = useState<'idle' | 'testing' | 'ok' | 'error'>('idle');
  const [statusMsg, setStatusMsg] = useState('');
  const [copiedSql, setCopiedSql] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setUrlInput(getSupabaseUrl());
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSaveAndTest = async (e: React.FormEvent) => {
    e.preventDefault();
    setSupabaseUrl(urlInput);
    setStatus('testing');
    const res = await testSupabaseConnection(urlInput);
    if (res.ok) {
      await onRefreshCatalog();
      setStatus('ok');
      setStatusMsg(
        isAr
          ? 'تم الاتصال بقاعدة بيانات Supabase (eu-west-1) وتحديث المنتجات والأسعار تلقائياً!'
          : 'Connexion Supabase (eu-west-1) réussie et prix synchronisés !'
      );
    } else {
      setStatus('error');
      setStatusMsg(
        res.message === 'MISSING_URL'
          ? isAr
            ? 'يرجى إدخال رابط مشروع Supabase أولاً (https://xxxx.supabase.co)'
            : 'Veuillez saisir l’URL de votre projet Supabase'
          : res.message
      );
    }
  };

  const handleSeedCatalog = async () => {
    setSupabaseUrl(urlInput);
    setSeeding(true);
    const res = await seedProductsToSupabase(products);
    setSeeding(false);
    if (res.ok) {
      await onRefreshCatalog();
      setStatus('ok');
      setStatusMsg(
        isAr
          ? 'تم رفع المنتجات والأسعار الحالية إلى Supabase بنجاح!'
          : 'Produits et prix envoyés vers Supabase avec succès !'
      );
    } else {
      setStatus('error');
      setStatusMsg(
        res.message === 'MISSING_URL'
          ? isAr
            ? 'أدخل رابط مشروع Supabase أولاً ثم اضغط رفع المنتجات والأسعار'
            : 'Saisissez d’abord l’URL du projet Supabase'
          : res.message
      );
    }
  };

  const handleRefreshNow = async () => {
    setSupabaseUrl(urlInput);
    if (!urlInput.trim()) {
      setStatus('error');
      setStatusMsg(
        isAr
          ? 'أدخل رابط مشروع Supabase أولاً ثم اضغط تحديث الأسعار'
          : 'Saisissez d’abord l’URL du projet Supabase'
      );
      return;
    }
    setRefreshing(true);
    const res = await onRefreshCatalog();
    setRefreshing(false);
    if (res.synced) {
      setStatus('ok');
      setStatusMsg(
        isAr
          ? `تم تحديث أسعار ${res.count} منتجات من Supabase بنجاح!`
          : `Prix de ${res.count} produits mis à jour depuis Supabase !`
      );
    } else {
      setStatus('error');
      setStatusMsg(
        isAr
          ? 'تعذر الجلب من Supabase — تأكد من رفع المنتجات أولاً أو من صلاحيات جدول digital_products'
          : 'Impossible de charger depuis Supabase — vérifiez la table digital_products'
      );
    }
  };

  const copySql = async () => {
    try {
      await navigator.clipboard.writeText(SUPABASE_SQL_SCHEMA);
      setCopiedSql(true);
      setTimeout(() => setCopiedSql(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute end-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-600 hover:text-slate-900"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <Database className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-lg font-extrabold text-slate-900">
              {isAr ? 'ربط المنتجات والأسعار بـ Supabase' : 'Supabase : Produits & Prix dynamiques'}
            </h3>
            <p className="text-xs text-slate-500">
              {catalogSynced
                ? isAr
                  ? '● متصل مباشرة: المنتجات والأسعار تتحدث تلقائياً من Supabase'
                  : '● Connecté : produits et prix synchronisés en temps réel'
                : isAr
                  ? 'مربوط بالمنتجات والأسعار فقط — أدخل رابط المشروع لتفعيل المزامنة التلقائية'
                  : 'Produits & prix uniquement — saisissez l’URL du projet pour synchroniser'}
            </p>
          </div>
        </div>

        {/* Region & Publishable Key */}
        <div className="mt-5 grid gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-3">
          <div>
            <div className="text-[11px] font-bold text-slate-500">
              {isAr ? 'المنطقة (Region):' : 'Région :'}
            </div>
            <div className="mt-1 font-latin text-xs font-extrabold text-emerald-700" dir="ltr">
              {SUPABASE_REGION}
            </div>
          </div>
          <div className="sm:col-span-2">
            <div className="text-[11px] font-bold text-slate-500">
              {isAr ? 'المفتاح القابل للنشر (Publishable Key):' : 'Clé publique :'}
            </div>
            <div className="mt-1 break-all font-latin text-xs font-bold text-indigo-700" dir="ltr">
              {SUPABASE_PUBLISHABLE_KEY}
            </div>
          </div>
        </div>

        {/* Project URL Form */}
        <form onSubmit={handleSaveAndTest} className="mt-4 space-y-3">
          <label className="block text-xs font-bold text-slate-700">
            {isAr ? 'رابط مشروع Supabase (Project URL):' : 'URL du projet Supabase :'}
          </label>
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              type="url"
              dir="ltr"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder="https://your-project-ref.supabase.co"
              className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-latin text-xs text-slate-900 outline-none focus:border-indigo-500 focus:bg-white"
            />
            <button
              type="submit"
              disabled={status === 'testing'}
              className="rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-extrabold text-white hover:bg-indigo-700 disabled:opacity-60"
            >
              {status === 'testing'
                ? isAr
                  ? 'جاري الفحص...'
                  : 'Test...'
                : isAr
                  ? 'حفظ واختبار الربط'
                  : 'Enregistrer & Tester'}
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleSeedCatalog}
              disabled={seeding}
              className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-xs font-bold text-indigo-700 hover:bg-indigo-100 disabled:opacity-60"
            >
              <UploadCloud className="h-3.5 w-3.5" />
              <span>
                {seeding
                  ? isAr
                    ? 'جاري الرفع...'
                    : 'Envoi...'
                  : isAr
                    ? 'رفع المنتجات والأسعار الحالية إلى Supabase'
                    : 'Envoyer produits & prix vers Supabase'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => void handleRefreshNow()}
              disabled={refreshing}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-60"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? 'animate-spin' : ''}`} />
              <span>
                {refreshing
                  ? isAr
                    ? 'جاري التحديث...'
                    : 'Mise à jour...'
                  : isAr
                    ? 'تحديث الأسعار من Supabase الآن'
                    : 'Rafraîchir depuis Supabase'}
              </span>
            </button>
          </div>

          {status === 'ok' && (
            <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-bold text-emerald-700">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{statusMsg}</span>
            </div>
          )}
          {status === 'error' && (
            <div className="flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs font-semibold text-amber-800">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{statusMsg}</span>
            </div>
          )}
        </form>

        {/* Live Product Prices Quick Editor */}
        <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50/80 p-4">
          <div className="mb-2.5 text-xs font-extrabold text-slate-800">
            {isAr ? 'أسعار المنتجات الحالية (قابلة للتعديل والمزامنة):' : 'Prix actuels des produits (éditables & synchronisables) :'}
          </div>
          <div className="space-y-2">
            {products.map((prod) => (
              <div
                key={prod.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
              >
                <span className="line-clamp-1 font-bold text-slate-800">{prod.name[lang]}</span>
                <div className="flex shrink-0 items-center gap-1.5">
                  <input
                    type="number"
                    min={0}
                    value={prod.price}
                    onChange={(e) => onUpdateProductPrice(prod.id, Number(e.target.value) || 0)}
                    dir="ltr"
                    className="w-24 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-center font-latin font-extrabold text-indigo-700 outline-none focus:border-indigo-500"
                  />
                  <span className="text-[11px] font-bold text-slate-500">
                    {isAr ? 'د.م.' : 'DH'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SQL Setup Helper */}
        <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-900 p-4 text-slate-100">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-300">
              {isAr ? 'كود إنشاء جدول المنتجات والأسعار (digital_products) في Supabase SQL:' : 'SQL Supabase (digital_products) :'}
            </span>
            <button
              type="button"
              onClick={copySql}
              className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-white/20"
            >
              {copiedSql ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
              <span>{copiedSql ? (isAr ? 'تم النسخ' : 'Copié') : isAr ? 'نسخ SQL' : 'Copier'}</span>
            </button>
          </div>
          <pre className="max-h-36 overflow-auto font-latin text-[10px] leading-relaxed text-indigo-200" dir="ltr">
            {SUPABASE_SQL_SCHEMA}
          </pre>
        </div>
      </div>
    </div>
  );
};
