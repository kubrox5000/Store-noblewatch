import React, { useState } from 'react';
import {
  Truck,
  ShieldCheck,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Clock,
  ChevronDown,
  HelpCircle,
  Search,
  CheckCircle2,
  Instagram,
  Facebook,
  Youtube,
  Package,
  Banknote,
  Lock,
  Zap,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useLanguage } from '../context/LanguageContext';
import { localizeFaqItem } from '../i18n/storefront';
import { buildWhatsAppUrl, buildTelHref, sanitizePhoneText } from '../utils/constants';

export const Footer: React.FC = () => {
  const {
    settings,
    setActivePolicyModal,
    setSelectedCategory,
    setActiveProductId,
    setIsTrackingOpen,
    setIsWarrantyCheckOpen,
  } = useStore();
  const { lang, isFr } = useLanguage();

  const [openFaqId, setOpenFaqId] = useState<string | null>(null);

  const toggleFaq = (id: string) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  const handleCategoryClick = (cat: string) => {
    setActiveProductId(null);
    setSelectedCategory(cat);
    const el = document.getElementById('products-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleGoHome = () => {
    setActiveProductId(null);
    setSelectedCategory('all');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer
      className={`perf-section bg-white text-black border-t border-gray-200 selection:bg-[#c5a869] selection:text-black ${
        isFr ? 'text-left' : 'text-right'
      }`}
    >
      {/* 4. FAQ Section */}
      {settings?.faqs && settings.faqs.length > 0 && (
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-4xl mx-auto px-4 py-14">
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#fefaf0] border border-[#c5a869]/40 text-xs font-bold text-[#996515] mb-3">
                <HelpCircle className="w-3.5 h-3.5 text-[#b8860b]" />
                <span>{isFr ? 'Réponses claires et rapides' : 'إجابات واضحة وسريعة'}</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-black">
                {isFr ? 'Questions fréquentes de nos clients' : 'الأسئلة الأكثر تداولاً من زبائننا'}
              </h3>
              <p className="text-xs text-black/85 font-medium mt-2">
                {isFr
                  ? 'Tout savoir sur la commande, les délais de livraison et le paiement à la réception'
                  : 'كل ما تود معرفته عن طريقة الطلب، مدة التوصيل، والدفع عند الاستلام'}
              </p>
            </div>

            <div className="space-y-3">
              {settings.faqs.map((faqRaw, idx) => {
                const faq = localizeFaqItem(faqRaw, idx, lang);
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="rounded-2xl bg-[#fafafa] border border-gray-200 hover:border-[#c5a869]/50 transition overflow-hidden shadow-xs"
                  >
                    <button
                      onClick={() => toggleFaq(faq.id)}
                      className={`w-full p-4 flex items-center justify-between gap-4 font-bold text-xs sm:text-sm text-black hover:text-[#996515] cursor-pointer transition ${
                        isFr ? 'text-left' : 'text-right'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#c5a869]" />
                        <span>{faq.question}</span>
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#b8860b] transition-transform duration-200 flex-shrink-0 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="px-5 pb-5 pt-3 text-xs text-black font-medium leading-relaxed border-t border-gray-200 bg-white animate-in fade-in duration-200">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* 5. Main Footer Columns (4 Columns) */}
      <div className="bg-white max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          {/* Column 1: Brand & Identity */}
          <div className="space-y-5">
            <button
              onClick={handleGoHome}
              className={`text-3xl font-serif font-black tracking-tight text-black flex items-center gap-2.5 group cursor-pointer ${
                isFr ? 'text-left' : 'text-right'
              }`}
            >
              <div className="w-9 h-9 rounded-full p-0.5 bg-gradient-to-br from-[#dfb76c] via-[#c5a869] to-[#9d7e35] shadow-md flex-shrink-0 group-hover:scale-105 transition-transform">
                <img
                  src="/favicon.svg"
                  alt="Luxwatch Logo"
                  width={36}
                  height={36}
                  className="w-full h-full rounded-full object-contain"
                />
              </div>
              <div className="flex items-center">
                <span className="gold-gradient-text italic group-hover:scale-105 transition-transform">L</span>
                <span>uxwatch</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#c5a869] mx-1 inline-block"></span>
              </div>
            </button>

            <p className="text-xs text-black/85 font-medium leading-relaxed">
              {isFr
                ? 'La marque marocaine de référence pour les montres de luxe et accessoires haut de gamme pour homme et femme. Nous sélectionnons des matériaux d’exception et des designs raffinés avec paiement à la livraison.'
                : 'العلامة المغربية الرائدة في بيع جميع أنواع ساعات اليد الفاخرة والإكسسوارات الراقية للرجال والنساء. نحرص على انتقاء أجود الخامات وأفخم التصاميم لنمنحك إطلالة متكاملة وساحرة في كل لحظة، مع تجربة تسوق آمنة وسلسة عبر الدفع عند الاستلام.'}
            </p>

            <div className="space-y-3 pt-1">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#fefaf0] border border-[#c5a869]/40 text-xs text-[#996515] font-semibold">
                <span>{isFr ? '🇲🇦 Boutique e-commerce marocaine 100% fiable' : '🇲🇦 متجر إلكتروني مغربي موثوق 100%'}</span>
              </div>

              {/* Social media links */}
              {(() => {
                const safeSocialUrl = (url?: string, fallback?: string) => {
                  const clean = String(url || '').trim();
                  if (!clean) return fallback || '#';
                  if (/^https?:\/\//i.test(clean)) return clean;
                  if (clean.startsWith('//')) return `https:${clean}`;
                  return `https://${clean.replace(/^\/+/, '')}`;
                };
                return (
              <div className="flex items-center gap-2 pt-1">
                <a
                  href={buildWhatsAppUrl(
                    settings?.whatsappNumber || settings?.socialLinks?.whatsapp,
                    isFr
                      ? 'Bonjour, je souhaite contacter le service client Luxwatch.'
                      : 'السلام عليكم، أريد التواصل مع خدمة العملاء في متجر Luxwatch'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 hover:bg-emerald-600 hover:text-white flex items-center justify-center transition shadow-xs"
                  title={isFr ? 'Contacter sur WhatsApp' : 'تواصل عبر واتساب'}
                >
                  <MessageCircle className="w-4 h-4" />
                </a>

                <a
                  href={safeSocialUrl(settings?.socialLinks?.instagram, 'https://instagram.com/luxwatch.ma')}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-xl bg-gray-50 border border-gray-200 text-gray-700 hover:text-black hover:border-[#c5a869] hover:bg-[#fefaf0] flex items-center justify-center transition shadow-xs"
                  title="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>

                <a
                  href={safeSocialUrl(settings?.socialLinks?.facebook, 'https://facebook.com/luxwatch.ma')}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-9 h-9 rounded-xl bg-gray-50 border border-gray-200 text-gray-700 hover:text-black hover:border-[#c5a869] hover:bg-[#fefaf0] flex items-center justify-center transition shadow-xs"
                  title="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>

                <a
                  href={safeSocialUrl(settings?.socialLinks?.tiktok, 'https://tiktok.com/@luxwatch.ma')}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok"
                  className="w-9 h-9 rounded-xl bg-gray-50 border border-gray-200 text-gray-700 hover:text-black hover:border-[#c5a869] hover:bg-[#fefaf0] flex items-center justify-center transition shadow-xs"
                  title="TikTok"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298-.002.595.042.88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.66a6.34 6.34 0 0 0 10.81 4.48 6.26 6.26 0 0 0 1.9-4.48V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-.9-.07z" />
                  </svg>
                </a>

                <a
                  href={safeSocialUrl(settings?.socialLinks?.youtube, 'https://youtube.com/@luxwatch')}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="w-9 h-9 rounded-xl bg-gray-50 border border-gray-200 text-gray-700 hover:text-black hover:border-[#c5a869] hover:bg-[#fefaf0] flex items-center justify-center transition shadow-xs"
                  title="YouTube"
                >
                  <Youtube className="w-4 h-4" />
                </a>
              </div>
                );
              })()}
            </div>
          </div>

          {/* Column 2: Navigation & Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-black tracking-wider flex items-center gap-2">
              <span className="w-2 h-2 rounded-sm bg-[#c5a869]" />
              <span>{isFr ? 'Liens rapides' : 'روابط سريعة'}</span>
            </h4>
            <ul className="space-y-2.5 text-xs text-black">
              <li>
                <button
                  onClick={handleGoHome}
                  className="text-black hover:text-[#996515] font-semibold transition flex items-center gap-2 cursor-pointer"
                >
                  <span className="text-[#b8860b]">›</span>
                  <span>{isFr ? 'Accueil' : 'الصفحة الرئيسية'}</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleCategoryClick('all')}
                  className="text-black hover:text-[#996515] font-semibold transition flex items-center gap-2 cursor-pointer"
                >
                  <span className="text-[#b8860b]">›</span>
                  <span>{isFr ? 'Toutes les montres & accessoires' : 'جميع الساعات والإكسسوارات'}</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleCategoryClick('men')}
                  className="text-black hover:text-[#996515] font-semibold transition flex items-center gap-2 cursor-pointer"
                >
                  <span className="text-[#b8860b]">›</span>
                  <span>{isFr ? 'Montres Homme' : 'ساعات رجالية'}</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleCategoryClick('women')}
                  className="text-black hover:text-[#996515] font-semibold transition flex items-center gap-2 cursor-pointer"
                >
                  <span className="text-[#b8860b]">›</span>
                  <span>{isFr ? 'Montres Femme' : 'ساعات نسائية'}</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleCategoryClick('men-accessories')}
                  className="text-black hover:text-[#996515] font-semibold transition flex items-center gap-2 cursor-pointer"
                >
                  <span className="text-[#b8860b]">›</span>
                  <span>{isFr ? 'Accessoires Homme (Bracelets & Portefeuilles)' : 'إكسسوارات رجالية (أساور ومحافظ)'}</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleCategoryClick('women-accessories')}
                  className="text-black hover:text-[#996515] font-semibold transition flex items-center gap-2 cursor-pointer"
                >
                  <span className="text-[#b8860b]">›</span>
                  <span>{isFr ? 'Accessoires Femme (Parures & Bracelets)' : 'إكسسوارات نسائية (أطقم وأساور)'}</span>
                </button>
              </li>
              <li className="pt-2 space-y-2">
                <button
                  onClick={() => setIsTrackingOpen(true)}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-[#996515] hover:bg-amber-100/80 text-xs font-bold transition cursor-pointer w-full"
                >
                  <Search className="w-3.5 h-3.5 text-[#b8860b]" />
                  <span>{isFr ? 'Suivre votre commande au Maroc 🚚' : 'تتبع حالة طلبيتك بالمغرب 🚚'}</span>
                </button>
                <button
                  onClick={() => setIsWarrantyCheckOpen(true)}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 hover:bg-emerald-100/80 text-xs font-bold transition cursor-pointer w-full"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{isFr ? 'Vérifier votre certificat de garantie' : 'تحقق من شهادة الضمان الرسمية'}</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Customer Care & Policies */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-black tracking-wider flex items-center gap-2">
              <span className="w-2 h-2 rounded-sm bg-[#c5a869]" />
              <span>{isFr ? 'Informations & Politiques' : 'معلومات مهمة وسياسات'}</span>
            </h4>
            <ul className="space-y-2.5 text-xs text-black">
              <li>
                <button
                  onClick={() => setActivePolicyModal('shipping')}
                  className="text-black hover:text-[#996515] font-semibold transition flex items-center gap-2 cursor-pointer"
                >
                  <span className="text-[#b8860b]">›</span>
                  <span>{isFr ? 'Politique de livraison gratuite' : 'سياسة التوصيل والشحن المجاني'}</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActivePolicyModal('returns')}
                  className="text-black hover:text-[#996515] font-semibold transition flex items-center gap-2 cursor-pointer"
                >
                  <span className="text-[#b8860b]">›</span>
                  <span>{isFr ? 'Échanges et retours (7 jours)' : 'سياسة الاستبدال والإرجاع (7 أيام)'}</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActivePolicyModal('warranty')}
                  className="text-black hover:text-[#996515] font-semibold transition flex items-center gap-2 cursor-pointer"
                >
                  <span className="text-[#b8860b]">›</span>
                  <span>{isFr ? 'Certificat de garantie officiel (1 an)' : 'شهادة الضمان الرسمي المعتمد (سنة واحدة)'}</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActivePolicyModal('privacy')}
                  className="text-black hover:text-[#996515] font-semibold transition flex items-center gap-2 cursor-pointer"
                >
                  <span className="text-[#b8860b]">›</span>
                  <span>{isFr ? 'Politique de confidentialité' : 'سياسة الخصوصية وحماية بيانات الزبائن'}</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActivePolicyModal('terms')}
                  className="text-black hover:text-[#996515] font-semibold transition flex items-center gap-2 cursor-pointer"
                >
                  <span className="text-[#b8860b]">›</span>
                  <span>{isFr ? 'Conditions générales d’utilisation' : 'شروط الاستخدام وأحكام الطلب'}</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Direct Support */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-black tracking-wider flex items-center gap-2">
              <span className="w-2 h-2 rounded-sm bg-[#c5a869]" />
              <span>{isFr ? 'Contacter le service client' : 'تواصل مع خدمة العملاء'}</span>
            </h4>
            <div className="space-y-3 text-xs">
              <a
                href={buildTelHref(settings?.contactPhone)}
                className="flex items-center gap-3 p-2.5 rounded-xl bg-[#fafafa] border border-gray-200 hover:border-[#c5a869] hover:text-black transition group"
                dir="ltr"
              >
                <div className="w-8 h-8 rounded-lg bg-[#fefaf0] border border-[#c5a869]/30 flex items-center justify-center text-[#b8860b] group-hover:scale-105 transition-transform flex-shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div className={`flex-1 ${isFr ? 'text-left' : 'text-right'}`}>
                  <span className="text-[10px] text-black/70 font-medium block">
                    {isFr ? 'Appel téléphonique direct' : 'اتصال هاتفي مباشر'}
                  </span>
                  <span className="font-bold text-black font-mono" dir="ltr">
                    {sanitizePhoneText(settings?.contactPhone) || '+212 6 12 34 56 78'}
                  </span>
                </div>
              </a>

              <a
                href={buildWhatsAppUrl(
                  settings?.whatsappNumber,
                  isFr
                    ? 'Bonjour, je souhaite obtenir des informations sur les montres et accessoires Luxwatch.'
                    : 'السلام عليكم، أريد الاستفسار عن ساعات وإكسسوارات متجر Luxwatch'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 hover:bg-emerald-100/80 text-emerald-900 hover:text-emerald-950 transition group"
              >
                <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-700 group-hover:scale-105 transition-transform flex-shrink-0">
                  <MessageCircle className="w-4 h-4" />
                </div>
                <div className="flex-1">
                  <span className="text-[10px] text-emerald-800 block">
                    {isFr ? 'Réponse rapide 24h/24' : 'رد فوري على مدار الساعة'}
                  </span>
                  <span className="font-bold">
                    {isFr ? 'Discussion WhatsApp directe 💬' : 'محادثة واتساب مباشرة 💬'}
                  </span>
                </div>
              </a>

              <div className="flex items-start gap-2.5 text-black pt-1">
                <Mail className="w-4 h-4 text-[#b8860b] flex-shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[11px] text-black/70 font-medium">
                    {isFr ? 'E-mail officiel :' : 'البريد الإلكتروني الرسمي:'}
                  </span>
                  <a
                    href={`mailto:${settings?.contactEmail || 'contact@luxwatch.ma'}`}
                    className="text-black hover:text-[#996515] font-semibold transition font-mono text-[11px] underline underline-offset-2"
                  >
                    {settings?.contactEmail || 'contact@luxwatch.ma'}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2.5 text-black">
                <MapPin className="w-4 h-4 text-[#b8860b] flex-shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[11px] text-black/70 font-medium">
                    {isFr ? 'Siège social & entrepôt :' : 'المقر الرئيسي ومستودع الشحن:'}
                  </span>
                  <span className="text-black font-semibold">
                    {isFr ? 'Casablanca, Royaume du Maroc 🇲🇦' : 'الدار البيضاء، المملكة المغربية 🇲🇦'}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-2.5 text-black">
                <Clock className="w-4 h-4 text-[#b8860b] flex-shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[11px] text-black/70 font-medium">
                    {isFr ? 'Horaires d’ouverture :' : 'أوقات العمل والتأكيد:'}
                  </span>
                  <span className="text-black font-semibold">
                    {isFr ? 'Lundi - Samedi : 09h00 - 20h00' : 'الإثنين - السبت: 09:00 ص - 08:00 م'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 6. Moroccan Logistics & Trust Payment Badges */}
      <div className="border-t border-gray-200 py-6 px-4 bg-[#fafafa]">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-4 text-xs text-black">
          {/* Certified Payment Method Card */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 w-full lg:w-auto">
            <span className="text-black font-semibold whitespace-nowrap flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#b8860b] flex-shrink-0" />
              <span>{isFr ? 'Paiement & livraison agréés :' : 'طريقة الدفع والشحن المعتمدة:'}</span>
            </span>

            <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white border border-[#c5a869]/50 shadow-xs max-w-full">
              <span className="w-6 h-6 rounded-lg bg-[#fefaf0] border border-[#c5a869]/40 text-[#b8860b] flex items-center justify-center flex-shrink-0">
                <Banknote className="w-3.5 h-3.5" />
              </span>
              <span className="text-black font-bold text-xs whitespace-nowrap">
                {isFr ? 'Paiement en espèces à la livraison' : 'الدفع نقداً عند الاستلام'}
              </span>
              <span className="px-1.5 py-0.5 rounded bg-[#fefaf0] border border-[#c5a869]/50 text-[#996515] font-mono font-extrabold text-[10px] tracking-wider flex-shrink-0">
                COD
              </span>
            </div>
          </div>

          {/* Logistics Partners & Guarantees */}
          <div className="flex flex-wrap items-center justify-center gap-2 text-[11px]">
            <span className="px-2.5 py-1.5 rounded-lg bg-[#fefaf0] border border-[#c5a869]/50 text-[#996515] font-semibold inline-flex items-center gap-1.5 whitespace-nowrap">
              <Zap className="w-3 h-3 text-[#b8860b]" />
              <span>Luxwatch Express</span>
            </span>
            <span className="px-2.5 py-1.5 rounded-lg bg-white border border-gray-200 text-black font-medium inline-flex items-center gap-1.5 whitespace-nowrap">
              <Package className="w-3 h-3 text-gray-700" />
              <span>Ozon Express</span>
            </span>
            <span className="px-2.5 py-1.5 rounded-lg bg-white border border-gray-200 text-black font-medium inline-flex items-center gap-1.5 whitespace-nowrap">
              <Truck className="w-3 h-3 text-gray-700" />
              <span>Ameex.ma</span>
            </span>
            <span className="px-2.5 py-1.5 rounded-lg bg-white border border-gray-200 text-black font-medium inline-flex items-center gap-1.5 whitespace-nowrap">
              <Truck className="w-3 h-3 text-gray-700" />
              <span>Amana Express</span>
            </span>
            <span className="px-2.5 py-1.5 rounded-lg bg-white border border-gray-200 text-black font-medium inline-flex items-center gap-1.5 whitespace-nowrap">
              <Package className="w-3 h-3 text-gray-700" />
              <span>CTM Messagerie</span>
            </span>
            <span className="px-2.5 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 font-semibold inline-flex items-center gap-1.5 whitespace-nowrap">
              <CheckCircle2 className="w-3 h-3 text-emerald-600" />
              <span>{isFr ? 'Échange gratuit garanti' : 'ضمان استبدال مجاني'}</span>
            </span>
            <span className="px-2.5 py-1.5 rounded-lg bg-white border border-gray-200 text-black font-medium inline-flex items-center gap-1.5 whitespace-nowrap">
              <Lock className="w-3 h-3 text-[#b8860b]" />
              <span>{isFr ? 'Données 100% protégées' : '100% حماية البيانات'}</span>
            </span>
          </div>
        </div>
      </div>

      {/* 7. Bottom Copyright Bar */}
      <div className="border-t border-gray-200 pt-5 pb-24 lg:pb-5 px-4 bg-[#f8f9fb] text-xs">
        <div
          className={`max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-center ${
            isFr ? 'sm:text-left' : 'sm:text-right'
          }`}
        >
          <p className="text-black font-medium">
            {isFr ? (
              <>
                Tous droits réservés &copy; {currentYear} <strong className="text-black font-serif">Luxwatch</strong> Maroc — Montres & Accessoires de Luxe.
              </>
            ) : (
              <>
                جميع الحقوق محفوظة &copy; {currentYear} متجر <strong className="text-black font-serif">Luxwatch</strong> المغربي للساعات والإكسسوارات الفاخرة.
              </>
            )}
          </p>

          <p className="text-black font-medium flex items-center justify-center sm:justify-end gap-1.5">
            <span>
              {isFr
                ? 'Conçu avec passion pour les amateurs d’élégance au Maroc 🇲🇦'
                : 'صُنع بشغف لخدمة عشاق الأناقة في المغرب 🇲🇦'}
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
};
