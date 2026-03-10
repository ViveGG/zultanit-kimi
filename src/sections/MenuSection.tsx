import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../context/LanguageContext';
import { ChevronDown } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface MenuCategory {
  key: string;
  title: string;
  items: { name: string; description: string; price: string }[];
}

export default function MenuSection() {
  const { t, language } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const headline = headlineRef.current;
    const content = contentRef.current;

    if (!section || !headline || !content) return;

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
        content.children,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: content,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const menuCategories: MenuCategory[] = [
    { key: 'starters', title: t.menu.starters.title, items: t.menu.starters.items },
    { key: 'mains', title: t.menu.mains.title, items: t.menu.mains.items },
    { key: 'garnishes', title: t.menu.garnishes.title, items: t.menu.garnishes.items },
    { key: 'international', title: t.menu.international.title, items: t.menu.international.items },
    { key: 'desserts', title: t.menu.desserts.title, items: t.menu.desserts.items },
    { key: 'drinks', title: t.menu.drinks.title, items: t.menu.drinks.items },
    { key: 'beer', title: t.menu.beer.title, items: t.menu.beer.items },
    { key: 'coffee', title: t.menu.coffee.title, items: t.menu.coffee.items },
    { key: 'wine', title: t.menu.wine.title, items: t.menu.wine.items },
    { key: 'cocktails', title: t.menu.cocktails.title, items: t.menu.cocktails.items },
    { key: 'houseDrinks', title: t.menu.houseDrinks.title, items: t.menu.houseDrinks.items },
  ];

  const toggleCategory = (key: string) => {
    setExpandedCategory(expandedCategory === key ? null : key);
  };

  return (
    <section
      ref={sectionRef}
      id="menu"
      className="relative py-16 lg:py-24"
      style={{ background: 'linear-gradient(180deg, #2C0808 0%, #1A0505 50%, #2C0808 100%)' }}
    >
      {/* Subtle logo watermark - top right */}
      <div className="absolute top-8 right-4 sm:right-8 opacity-[0.03] pointer-events-none">
        <img src="/images/logo.png" alt="" className="h-32 sm:h-48 lg:h-64 w-auto" />
      </div>
      
      {/* Subtle logo watermark - bottom left */}
      <div className="absolute bottom-20 left-4 sm:left-8 opacity-[0.03] pointer-events-none rotate-12">
        <img src="/images/logo.png" alt="" className="h-24 sm:h-32 lg:h-48 w-auto" />
      </div>

      {/* Decorative glow */}
      <div className="absolute top-0 right-0 w-[300px] h-[300px] lg:w-[500px] lg:h-[500px] bg-[#D4AF37]/5 rounded-full blur-[100px] lg:blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[200px] h-[200px] lg:w-[400px] lg:h-[400px] bg-[#D4AF37]/3 rounded-full blur-[80px] lg:blur-[120px] pointer-events-none" />
      
      {/* Ottoman Pattern */}
      <div className="absolute inset-0 ottoman-pattern opacity-10" />

      {/* Top border */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent" />

      <div className="relative z-10 px-4 sm:px-6 lg:px-[10vw]">
        {/* Headline */}
        <div ref={headlineRef} className="text-center mb-10 lg:mb-16">
          {/* Ornamental Header */}
          <div className="flex items-center justify-center gap-3 lg:gap-4 mb-4 lg:mb-6">
            <div className="h-[1px] w-12 lg:w-20 bg-gradient-to-r from-transparent to-[#D4AF37]" />
            <img src="/images/logo.png" alt="" className="h-10 sm:h-12 w-auto opacity-70" />
            <div className="h-[1px] w-12 lg:w-20 bg-gradient-to-l from-transparent to-[#D4AF37]" />
          </div>

          <span className="eyebrow block mb-3 lg:mb-4 text-[10px] lg:text-xs">{language === 'ro' ? 'MENIUL NOSTRU' : 'OUR MENU'}</span>
          <h2 className="font-cormorant text-[clamp(28px,5vw,52px)] font-semibold text-[#F5E6C8] leading-[1.0]">
            {t.menu.title}
          </h2>
        </div>

        {/* Menu Content - Mobile Accordion / Desktop Grid */}
        <div ref={contentRef} className="max-w-[1400px] mx-auto">
          {/* Desktop: Grid Layout */}
          <div className="hidden lg:grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {menuCategories.map((category) => (
              <div key={category.key} className="card-luxury p-5 hover:border-[#D4AF37]/60 transition-all duration-300">
                {/* Category Title with Bigger Logo */}
                <h3 className="font-cormorant text-xl font-semibold text-[#D4AF37] pb-3 mb-4 border-b border-[#D4AF37]/30 flex items-center gap-3">
                  <img src="/images/logo.png" alt="" className="h-10 w-auto opacity-80" />
                  {category.title}
                </h3>

                {/* Items */}
                <div className="space-y-3">
                  {category.items.map((item, i) => (
                    <div key={i} className="group">
                      <div className="flex justify-between items-baseline gap-2">
                        <h4 className="font-cormorant text-base font-medium text-[#F5E6C8] group-hover:text-[#D4AF37] transition-colors leading-tight">
                          {item.name}
                        </h4>
                        <span className="font-cormorant text-base text-[#D4AF37] flex-shrink-0">{item.price} RON</span>
                      </div>
                      <p className="font-inter text-xs text-[#C9B896] leading-relaxed mt-0.5">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Mobile: Accordion Layout */}
          <div className="lg:hidden space-y-3">
            {menuCategories.map((category) => (
              <div key={category.key} className="card-luxury overflow-hidden">
                {/* Accordion Header */}
                <button
                  onClick={() => toggleCategory(category.key)}
                  className="w-full p-4 flex items-center justify-between text-left"
                >
                  <h3 className="font-cormorant text-lg font-semibold text-[#D4AF37] flex items-center gap-3">
                    <img src="/images/logo.png" alt="" className="h-8 w-auto opacity-80" />
                    {category.title}
                  </h3>
                  <ChevronDown 
                    className={`w-5 h-5 text-[#D4AF37] transition-transform duration-300 ${
                      expandedCategory === category.key ? 'rotate-180' : ''
                    }`} 
                  />
                </button>

                {/* Accordion Content */}
                <div 
                  className={`overflow-hidden transition-all duration-300 ${
                    expandedCategory === category.key ? 'max-h-[800px] opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="px-4 pb-4 space-y-3">
                    {category.items.map((item, i) => (
                      <div key={i} className="py-2 border-b border-[#D4AF37]/10 last:border-0">
                        <div className="flex justify-between items-baseline gap-2">
                          <h4 className="font-cormorant text-base font-medium text-[#F5E6C8]">
                            {item.name}
                          </h4>
                          <span className="font-cormorant text-sm text-[#D4AF37] flex-shrink-0">{item.price} RON</span>
                        </div>
                        <p className="font-inter text-xs text-[#C9B896] leading-relaxed mt-1">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}