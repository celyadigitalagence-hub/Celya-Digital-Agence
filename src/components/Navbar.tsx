import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Sparkles, ShoppingBag, Menu, X, Globe } from 'lucide-react';
import { Lang } from '../data/agencyData';

interface NavbarProps {
  lang: Lang;
  onToggleLang: () => void;
  cartCount: number;
  onOpenCart: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onToggleLang,
  cartCount,
  onOpenCart,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navLinks = [
    { href: '#services', label: lang === 'ar' ? 'خدماتنا' : 'Services' },
    { href: '#simulator', label: lang === 'ar' ? 'حاسبة التأكيد' : 'Simulateur ROI' },
    { href: '#store', label: lang === 'ar' ? 'المتجر الرقمي' : 'Boutique Apps' },
    { href: '#portfolio', label: lang === 'ar' ? 'أعمالنا' : 'Portfolio' },
    { href: '#contact', label: lang === 'ar' ? 'اطلب خدمة' : 'Commander' },
  ];

  const handleSectionClick = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      e.preventDefault();
      navigate('/');
      setTimeout(() => {
        const id = hash.replace('#', '');
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link to="/" className="group flex items-center gap-3">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 via-violet-600 to-amber-500 shadow-md shadow-indigo-500/20 transition-transform duration-300 group-hover:scale-105">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="font-latin text-base font-extrabold tracking-tight text-slate-900 sm:text-lg">
              Celya <span className="gold-gradient-text">Digital Agence</span>
            </span>
            <span className="text-[11px] font-medium text-slate-500">
              {lang === 'ar' ? 'تطبيقات • إعلانات • سوشيال ميديا • مونتاج' : 'Apps • Ads & COD • Social • Design'}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleSectionClick(e, item.href)}
              className="text-sm font-semibold text-slate-600 transition-colors hover:text-indigo-600"
            >
              {item.label}
            </a>
          ))}
          <Link
            to="/privacy-policy"
            className={`text-sm font-semibold transition-colors hover:text-indigo-600 ${
              location.pathname === '/privacy-policy' ? 'text-indigo-600 font-extrabold' : 'text-slate-600'
            }`}
          >
            {lang === 'ar' ? 'سياسة الخصوصية' : 'Confidentialité'}
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={onToggleLang}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
            title="Switch Language"
          >
            <Globe className="h-3.5 w-3.5 text-indigo-600" />
            <span>{lang === 'ar' ? 'FR' : 'العربية'}</span>
          </button>

          <button
            onClick={onOpenCart}
            className="relative inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-800 shadow-xs transition hover:border-indigo-300 hover:bg-indigo-50/60"
            aria-label="Open Cart"
          >
            <ShoppingBag className="h-4 w-4 text-indigo-600" />
            <span className="hidden sm:inline">{lang === 'ar' ? 'السلة' : 'Panier'}</span>
            {cartCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-indigo-600 px-1 text-[11px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </button>

          <a
            href="#contact"
            onClick={(e) => handleSectionClick(e, '#contact')}
            className="hidden rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2 text-xs font-bold text-white shadow-md shadow-indigo-600/20 transition hover:brightness-110 sm:inline-flex"
          >
            {lang === 'ar' ? 'ابدأ مشروعك' : 'Lancer un projet'}
          </a>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 md:hidden"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleSectionClick(e, item.href)}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-700"
              >
                {item.label}
              </a>
            ))}
            <Link
              to="/privacy-policy"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-50"
            >
              {lang === 'ar' ? 'سياسة الخصوصية' : 'Politique de Confidentialité'}
            </Link>
            <a
              href="#contact"
              onClick={(e) => handleSectionClick(e, '#contact')}
              className="mt-1 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2.5 text-center text-sm font-bold text-white"
            >
              {lang === 'ar' ? 'احصل على استشارة مجانية' : 'Consultation gratuite'}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
