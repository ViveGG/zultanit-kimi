import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../context/LanguageContext';
import { Star, Utensils, Wine, Leaf, Clock } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface Offer {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  items: string[];
  price: string;
  oldPrice: string;
  badge?: string;
}

export default function OffersSection() {
  const { language } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const headline = headlineRef.current;
    const cards = cardsRef.current;

    if (!section || !headline || !cards) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        headline,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: headline,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        cards.children,
        { y: 50, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.7,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: cards,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const offers: Offer[] = [
    {
      icon: <Clock className="w-6 h-6" />,
      title: language === 'ro' ? 'Meniul Zilei Zultanit' : 'Zultanit Daily Menu',
      subtitle: language === 'ro' ? 'Prânz complet și echilibrat' : 'Complete and balanced lunch',
      items: language === 'ro' 
        ? ['Hummus sau Cacık', 'Köfte turcești', 'Pilaf de orez', 'Limonadă de casă']
        : ['Hummus or Cacık', 'Turkish Köfte', 'Rice Pilaf', 'Homemade Lemonade'],
      price: '70',
      oldPrice: '85',
      badge: language === 'ro' ? 'Cel mai popular' : 'Most Popular',
    },
    {
      icon: <Utensils className="w-6 h-6" />,
      title: language === 'ro' ? 'Festinul Sultanului' : 'Sultan\'s Feast',
      subtitle: language === 'ro' ? 'Experiență culinară gourmet' : 'Gourmet culinary experience',
      items: language === 'ro'
        ? ['Lahmacun crocant', 'Mixed Grill turcesc', 'Baklava cu fistic']
        : ['Crispy Lahmacun', 'Turkish Mixed Grill', 'Pistachio Baklava'],
      price: '90',
      oldPrice: '102',
    },
    {
      icon: <Star className="w-6 h-6" />,
      title: language === 'ro' ? 'Combo Urban: Quick & Tasty' : 'Urban Combo: Quick & Tasty',
      subtitle: language === 'ro' ? 'Masă rapidă și sățioasă' : 'Quick and filling meal',
      items: language === 'ro'
        ? ['Cheeseburger sau Pizza Pepperoni', 'Cartofi prăjiți', 'Pepsi sau Sprite']
        : ['Cheeseburger or Pepperoni Pizza', 'French Fries', 'Pepsi or Sprite'],
      price: '50',
      oldPrice: '58',
    },
    {
      icon: <Wine className="w-6 h-6" />,
      title: language === 'ro' ? 'Seara Meze & Vin' : 'Meze & Wine Evening',
      subtitle: language === 'ro' ? 'Pentru 2 persoane' : 'For 2 people',
      items: language === 'ro'
        ? ['Platou Meze (3 tipuri)', '2 pahare de Vin', 'Künefe de împărțit']
        : ['Meze Platter (3 types)', '2 glasses of Wine', 'Künefe to share'],
      price: '100',
      oldPrice: '135',
      badge: language === 'ro' ? 'Pentru cupluri' : 'For couples',
    },
    {
      icon: <Leaf className="w-6 h-6" />,
      title: language === 'ro' ? 'Pauza Vegetariană' : 'Vegetarian Break',
      subtitle: language === 'ro' ? 'Explozie de prospețime' : 'Burst of freshness',
      items: language === 'ro'
        ? ['Salată turcească', 'İmam Bayıldı', 'Ceai rece de casă']
        : ['Turkish Salad', 'İmam Bayıldı', 'Homemade Iced Tea'],
      price: '60',
      oldPrice: '68',
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="offers"
      className="relative py-16 lg:py-24"
      style={{ background: 'linear-gradient(180deg, #1A0505 0%, #2C0808 50%, #1A0505 100%)' }}
    >
      {/* Subtle logo watermark */}
      <div className="absolute top-8 right-4 sm:right-8 opacity-[0.02] pointer-events-none">
        <img src="/images/logo.png" alt="" className="h-32 sm:h-48 w-auto" />
      </div>
      <div className="absolute bottom-8 left-4 sm:left-8 opacity-[0.02] pointer-events-none -rotate-12">
        <img src="/images/logo.png" alt="" className="h-24 sm:h-32 w-auto" />
      </div>

      {/* Decorative glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-[#D4AF37]/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Top border */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent" />

      <div className="relative z-10 px-4 sm:px-6 lg:px-[10vw]">
        {/* Headline */}
        <div ref={headlineRef} className="text-center mb-10 lg:mb-16">
          <div className="flex items-center justify-center gap-3 lg:gap-4 mb-4 lg:mb-6">
            <div className="h-[1px] w-16 lg:w-24 bg-gradient-to-r from-transparent to-[#D4AF37]" />
            <img src="/images/logo.png" alt="" className="h-8 sm:h-10 w-auto opacity-60" />
            <div className="h-[1px] w-16 lg:w-24 bg-gradient-to-l from-transparent to-[#D4AF37]" />
          </div>

          <span className="eyebrow block mb-3 lg:mb-4 text-[10px] lg:text-xs">
            {language === 'ro' ? 'OFERTE SPECIALE' : 'SPECIAL OFFERS'}
          </span>
          <h2 className="font-cormorant text-[clamp(28px,6vw,52px)] font-semibold text-[#F5E6C8] leading-[1.0] mb-3">
            {language === 'ro' ? 'Promoțiile Zultanit' : 'Zultanit Promotions'}
          </h2>
          <p className="font-inter text-sm sm:text-base text-[#C9B896] max-w-[600px] mx-auto">
            {language === 'ro' 
              ? 'Descoperă meniurile noastre speciale, create pentru a-ți oferi cea mai bună experiență culinară la prețuri avantajoase.'
              : 'Discover our special menus, created to offer you the best culinary experience at advantageous prices.'}
          </p>
        </div>

        {/* Offers Grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 max-w-[1400px] mx-auto"
        >
          {offers.map((offer, i) => (
            <div
              key={i}
              className="card-luxury p-5 sm:p-6 flex flex-col h-full hover:border-[#D4AF37]/70 transition-all duration-300 hover:-translate-y-1 relative overflow-hidden group"
            >
              {/* Badge */}
              {offer.badge && (
                <div className="absolute top-3 right-3 bg-[#D4AF37] text-[#2C0808] px-2 py-1 rounded-full">
                  <span className="font-cinzel text-[10px] font-semibold uppercase tracking-wider">{offer.badge}</span>
                </div>
              )}

              {/* Icon */}
              <div className="w-12 h-12 rounded-full bg-[#D4AF37]/20 flex items-center justify-center mb-4 text-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-[#2C0808] transition-all duration-300">
                {offer.icon}
              </div>

              {/* Title */}
              <h3 className="font-cormorant text-xl sm:text-2xl font-semibold text-[#D4AF37] mb-1">
                {offer.title}
              </h3>
              <p className="font-inter text-xs sm:text-sm text-[#C9B896] mb-4">
                {offer.subtitle}
              </p>

              {/* Items */}
              <ul className="space-y-2 mb-5 flex-grow">
                {offer.items.map((item, j) => (
                  <li key={j} className="flex items-start gap-2">
                    <img src="/images/logo.png" alt="" className="h-3 w-auto opacity-50 mt-1 flex-shrink-0" />
                    <span className="font-inter text-sm text-[#F5E6C8]/90">{item}</span>
                  </li>
                ))}
              </ul>

              {/* Price */}
              <div className="pt-4 border-t border-[#D4AF37]/20 flex items-center justify-between">
                <div className="flex items-baseline gap-2">
                  <span className="font-cormorant text-3xl sm:text-4xl font-bold text-[#D4AF37]">{offer.price}</span>
                  <span className="font-inter text-sm text-[#C9B896]">RON</span>
                </div>
                <div className="text-right">
                  <span className="font-inter text-xs text-[#C9B896]/60 line-through">{offer.oldPrice} RON</span>
                  <div className="font-cinzel text-[10px] text-[#D4AF37]/80 uppercase tracking-wider">
                    {language === 'ro' ? 'Economisești' : 'Save'} {parseInt(offer.oldPrice) - parseInt(offer.price)} RON
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}