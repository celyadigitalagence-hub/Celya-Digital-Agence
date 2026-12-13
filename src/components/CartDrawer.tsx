import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, CheckCircle2, Tag, MessageCircle, Mail } from 'lucide-react';
import { DigitalProduct, Lang } from '../data/agencyData';

export interface CartItem {
  product: DigitalProduct;
  quantity: number;
}

interface CartDrawerProps {
  lang: Lang;
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  lang,
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClearCart,
}) => {
  const isAr = lang === 'ar';
  const unit = isAr ? 'د.م.' : 'DH';
  const [promoInput, setPromoInput] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('CIH Bank');
  const [orderDone, setOrderDone] = useState<{
    ref: string;
    whatsappUrl: string;
    mailtoUrl: string;
  } | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal - discount;

  const applyPromo = () => {
    if (promoInput.trim().toUpperCase() === 'CELYA10') {
      setPromoApplied(true);
    }
  };

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerPhone.trim()) return;
    const ref = `DIG-${Math.floor(10000 + Math.random() * 89999)}`;

    const itemsText = items
      .map((i) => `- ${i.product.name[lang]} (${i.product.priceRange[lang]}) × ${i.quantity}`)
      .join('\n');
    const msg = [
      `🛍️ طلب منتجات رقمية — Celya Digital Agence`,
      `المرجع: #${ref}`,
      `واتساب العميل: ${customerPhone}`,
      `البريد: ${customerEmail || '-'}`,
      `طريقة الدفع: ${paymentMethod}`,
      `المنتجات:\n${itemsText}`,
      `الإجمالي التقديري: ${total.toLocaleString()} ${unit}`,
    ].join('\n');

    const whatsappUrl = `https://wa.me/212604813339?text=${encodeURIComponent(msg)}`;
    const mailtoUrl = `mailto:celyadigitalagece@gmail.com?subject=${encodeURIComponent(
      `طلب متجر رقمي #${ref}`
    )}&body=${encodeURIComponent(msg)}`;

    setOrderDone({ ref, whatsappUrl, mailtoUrl });
    onClearCart();
    try {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    } catch {
      // Ignore popup restrictions
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-sm" onClick={onClose}>
      <div
        className="flex h-full w-full max-w-md flex-col border-s border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-indigo-600" />
            <h3 className="text-base font-extrabold text-slate-900">
              {isAr ? 'سلة المنتجات والتطبيقات' : 'Votre panier digital'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-600 hover:text-slate-900"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto bg-[#faf9f6] p-5">
          {orderDone ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <CheckCircle2 className="h-14 w-14 text-emerald-600" />
              <h4 className="mt-4 text-lg font-extrabold text-slate-900">
                {isAr ? 'تم تأكيد طلبك الرقمي!' : 'Commande confirmée !'}
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                {isAr
                  ? 'سيتم إرسال روابط التحميل والتثبيت والتواصل معك عبر واتساب خلال دقائق.'
                  : 'Vos accès de téléchargement et l’installation seront envoyés sur WhatsApp / Email.'}
              </p>
              <div className="mt-4 rounded-xl border border-slate-200 bg-white px-4 py-2.5 font-latin text-sm font-extrabold text-indigo-600">
                #{orderDone.ref}
              </div>
              <div className="mt-4 flex flex-col gap-2 w-full">
                <a
                  href={orderDone.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-5 py-2.5 text-xs font-extrabold text-white hover:bg-emerald-700"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{isAr ? 'إرسال عبر واتساب 0604813339' : 'Envoyer sur WhatsApp 0604813339'}</span>
                </a>
                <a
                  href={orderDone.mailtoUrl}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-indigo-600 px-5 py-2.5 text-xs font-extrabold text-white hover:bg-indigo-700"
                >
                  <Mail className="h-4 w-4" />
                  <span>{isAr ? 'إرسال عبر Gmail' : 'Envoyer par Gmail'}</span>
                </a>
              </div>
              <button
                onClick={() => {
                  setOrderDone(null);
                  onClose();
                }}
                className="mt-6 rounded-full bg-indigo-600 px-6 py-2.5 text-xs font-extrabold text-white"
              >
                {isAr ? 'العودة للمتجر' : 'Retour à la boutique'}
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center text-slate-500">
              <ShoppingBag className="h-12 w-12 text-slate-300" />
              <p className="mt-3 text-sm font-bold text-slate-700">
                {isAr ? 'السلة فارغة حالياً' : 'Votre panier est vide'}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                {isAr
                  ? 'أضف تطبيقات أو قوالب رقمية للبدء.'
                  : 'Ajoutez une application ou un pack digital pour commencer.'}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-xs"
                >
                  <img
                    src={product.image}
                    alt={product.name[lang]}
                    className="h-16 w-16 shrink-0 rounded-xl object-cover"
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="line-clamp-2 text-xs font-bold text-slate-900">
                          {product.name[lang]}
                        </h4>
                        <span className="font-latin text-[10px] font-semibold text-slate-500">
                          {product.priceRange[lang]}
                        </span>
                      </div>
                      <button
                        onClick={() => onRemove(product.id)}
                        className="text-slate-400 hover:text-rose-500"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="font-latin text-sm font-extrabold text-indigo-600">
                        {(product.price * quantity).toLocaleString()} {unit}
                      </span>
                      <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1">
                        <button
                          onClick={() => onUpdateQty(product.id, -1)}
                          className="text-slate-600 hover:text-slate-900"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="font-latin text-xs font-bold text-slate-900">{quantity}</span>
                        <button
                          onClick={() => onUpdateQty(product.id, 1)}
                          className="text-slate-600 hover:text-slate-900"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Promo Code */}
              <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-xs">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="absolute start-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder={isAr ? 'كود الخصم: CELYA10' : 'Code promo : CELYA10'}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pe-3 ps-8 font-latin text-xs text-slate-900 outline-none focus:border-indigo-500 focus:bg-white"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={applyPromo}
                    className="rounded-xl bg-indigo-50 px-3.5 text-xs font-bold text-indigo-700 hover:bg-indigo-600 hover:text-white"
                  >
                    {isAr ? 'تطبيق' : 'Appliquer'}
                  </button>
                </div>
                {promoApplied && (
                  <p className="mt-2 text-[11px] font-bold text-emerald-600">
                    {isAr ? '✓ تم تفعيل خصم 10% بنجاح' : '✓ Code -10% appliqué !'}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer Checkout */}
        {items.length > 0 && !orderDone && (
          <form onSubmit={handleCheckout} className="border-t border-slate-200 bg-white p-5">
            <div className="mb-3 space-y-1.5 text-xs">
              <div className="flex justify-between text-slate-500">
                <span>{isAr ? 'المجموع الفرعي' : 'Sous-total'}</span>
                <span className="font-latin">{subtotal.toLocaleString()} {unit}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between font-bold text-emerald-600">
                  <span>{isAr ? 'خصم CELYA10' : 'Remise CELYA10'}</span>
                  <span className="font-latin">-{discount.toLocaleString()} {unit}</span>
                </div>
              )}
              <div className="flex justify-between border-t border-slate-100 pt-2 text-sm font-extrabold text-slate-900">
                <span>{isAr ? 'الإجمالي' : 'Total'}</span>
                <span className="font-latin text-base text-indigo-600">{total.toLocaleString()} {unit}</span>
              </div>
            </div>

            <div className="space-y-2">
              <div>
                <label className="mb-1 block text-[11px] font-bold text-slate-600">
                  {isAr ? 'طريقة الدفع (تحويل بنكي / Cash Plus):' : 'Mode de paiement (Virement / Cash Plus) :'}
                </label>
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-bold text-slate-900 outline-none focus:border-indigo-500 focus:bg-white"
                >
                  <option value="CIH Bank">{isAr ? 'تحويل بنكي — CIH Bank' : 'Virement — CIH Bank'}</option>
                  <option value="Attijariwafa Bank">{isAr ? 'تحويل بنكي — Attijariwafa Bank' : 'Virement — Attijariwafa Bank'}</option>
                  <option value="Cash Plus">Cash Plus</option>
                </select>
              </div>
              <input
                type="tel"
                required
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder={isAr ? 'رقم واتساب للاستلام الفوري *' : 'Numéro WhatsApp *'}
                dir="ltr"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-900 outline-none focus:border-indigo-500 focus:bg-white"
              />
              <input
                type="email"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                placeholder={isAr ? 'البريد الإلكتروني (اختياري)' : 'Email (optionnel)'}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-900 outline-none focus:border-indigo-500 focus:bg-white"
              />
            </div>

            <button
              type="submit"
              className="mt-3 w-full rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 py-3 text-xs font-extrabold text-white shadow-md shadow-indigo-600/20 transition hover:brightness-110"
            >
              {isAr ? 'تأكيد طلب المنتجات الرقمية' : 'Confirmer la commande digitale'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
