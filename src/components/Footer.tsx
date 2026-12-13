import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, MessageCircle, ShieldCheck } from 'lucide-react';
import { Lang } from '../data/agencyData';

interface FooterProps {
  lang: Lang;
}

export const Footer: React.FC<FooterProps> = ({ lang }) => {
  const isAr = lang === 'ar';

  return (
    <>
      <footer className="border-t border-slate-200 bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-4">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600">
                  <Sparkles className="h-4 w-4 text-white" />
                </div>
                <span className="font-latin text-lg font-extrabold text-slate-900">
                  Celya <span className="gold-gradient-text">Digital Agence</span>
                </span>
              </div>
              <p className="mt-3 max-w-md text-xs leading-relaxed text-slate-600">
                {isAr
                  ? 'وكالة رقمية متخصصة في بيع التطبيقات والمنتجات الرقمية، إطلاق وإدارة الحملات الإعلانية مع تأكيد الطلبيات، إدارة صفحات السوشيال ميديا، والتصميم والمونتاج الاحترافي.'
                  : 'Agence digitale spécialisée en vente d’applications & produits digitaux, publicité & confirmation de commandes, social media management et design & montage.'}
              </p>
              <div className="mt-4 flex flex-wrap gap-2 text-[11px] font-bold text-slate-700">
                <span className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1">
                  {isAr ? 'فاس • الرمز البريدي 30000' : 'Ville Fès • 30000'}
                </span>
                <span className="rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 font-latin text-emerald-700" dir="ltr">
                  WhatsApp: 06 04 81 33 39
                </span>
              </div>
              <p className="mt-2.5 font-latin text-[11px] font-semibold text-slate-500">
                {isAr
                  ? 'الدفع المتاح: تحويل بنكي (CIH • Attijari) & Cash Plus'
                  : 'Paiement : Virement bancaire (CIH • Attijari) & Cash Plus'}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-extrabold text-slate-900">
                {isAr ? 'خدماتنا الأساسية' : 'Nos services'}
              </h4>
              <ul className="mt-3 space-y-2 text-xs font-medium text-slate-600">
                <li>
                  <a href="#store" className="hover:text-indigo-600">
                    {isAr ? 'بيع التطبيقات والمنتجات الرقمية' : 'Apps & Produits Digitaux'}
                  </a>
                </li>
                <li>
                  <a href="#simulator" className="hover:text-indigo-600">
                    {isAr ? 'حملات إعلانية & تأكيد الطلبيات' : 'Ads & Confirmation COD'}
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-indigo-600">
                    {isAr ? 'إدارة صفحات السوشيال ميديا' : 'Social Media Management'}
                  </a>
                </li>
                <li>
                  <a href="#portfolio" className="hover:text-indigo-600">
                    {isAr ? 'تصميم & مونتاج' : 'Design & Montage'}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-extrabold text-slate-900">
                {isAr ? 'روابط سريعة' : 'Liens rapides'}
              </h4>
              <ul className="mt-3 space-y-2 text-xs font-medium text-slate-600">
                <li>
                  <a href="#services" className="hover:text-indigo-600">
                    {isAr ? 'آلية العمل' : 'Méthodologie'}
                  </a>
                </li>
                <li>
                  <a href="#store" className="hover:text-indigo-600">
                    {isAr ? 'كود الخصم CELYA10' : 'Code promo CELYA10'}
                  </a>
                </li>
                <li>
                  <a href="/#contact" className="hover:text-indigo-600">
                    {isAr ? 'اطلب عرض سعر' : 'Demander un devis'}
                  </a>
                </li>
                <li>
                  <Link
                    to="/privacy-policy"
                    className="inline-flex items-center gap-1.5 font-bold text-slate-700 hover:text-indigo-600"
                  >
                    <ShieldCheck className="h-3.5 w-3.5 text-indigo-600" />
                    <span>{isAr ? 'سياسة الخصوصية' : 'Politique de Confidentialité'}</span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-100 pt-6 text-xs text-slate-500 sm:flex-row">
            <span className="font-latin">© 2026 Celya Digital Agence. All rights reserved.</span>
            <div className="flex items-center gap-4">
              <Link to="/privacy-policy" className="font-bold text-slate-600 hover:text-indigo-600">
                {isAr ? 'سياسة الخصوصية' : 'Politique de Confidentialité'}
              </Link>
              <span>•</span>
              <span>
                {isAr ? '✨ صُنع بإبداع لتحويل حضورك الرقمي إلى مبيعات' : '✨ Créativité & Performance Digitale'}
              </span>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Quick WhatsApp Button */}
      <a
        href="https://wa.me/212604813339"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 end-5 z-40 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 px-4 py-3 text-xs font-bold text-white shadow-xl shadow-emerald-700/25 transition hover:scale-105 hover:brightness-110"
      >
        <MessageCircle className="h-4 w-4" />
        <span className="font-latin" dir="ltr">06 04 81 33 39</span>
      </a>
    </>
  );
};
