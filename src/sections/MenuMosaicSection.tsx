import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../context/LanguageContext';
import { Star, Moon } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function MenuMosaicSection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    const headline = headlineRef.current;
    const cards = cardsRef.current;

    if (!section || !bg || !headline || !cards) return;

    const cardElements = cards.querySelectorAll('.mosaic-card');

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=140%',
          pin: true,
          scrub: 0.7,
        },
      });

      // Background animation
      scrollTl
        .fromTo(bg, { scale: 1.08, opacity: 0.7 }, { scale: 1, opacity: 1, ease: 'none' }, 0)
        .fromTo(bg, { scale: 1, opacity: 1 }, { scale: 1.05, opacity: 0.35, ease: 'power2.in' }, 0.7);

      // Headline animation
      scrollTl
        .fromTo(headline, { y: '-10vh', opacity: 0 }, { y: 0, opacity: 1, ease: 'none' }, 0)
        .fromTo(headline, { y: 0, opacity: 1 }, { y: '-6vh', opacity: 0.25, ease: 'power2.in' }, 0.7);

      // Cards animation (staggered)
      scrollTl
        .fromTo(
          cardElements[0],
          { x: '-18vw', opacity: 0, rotateZ: -2 },
          { x: 0, opacity: 1, rotateZ: 0, ease: 'none' },
          0.08
        )
        .fromTo(
          cardElements[1],
          { y: '16vh', opacity: 0, scale: 0.92 },
          { y: 0, opacity: 1, scale: 1, ease: 'none' },
          0.1
        )
        .fromTo(
          cardElements[2],
          { x: '18vw', opacity: 0, rotateZ: 2 },
          { x: 0, opacity: 1, rotateZ: 0, ease: 'none' },
          0.12
        );

      // Cards exit
      scrollTl.fromTo(
        cardElements,
        { y: 0, opacity: 1 },
        { y: '10vh', opacity: 0.2, ease: 'power2.in', stagger: 0.02 },
        0.7
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const mosaicItems = [
    { label: t.menuMosaic.starters.label, title: t.menuMosaic.starters.title, image: '/images/mezze_spread.jpg' },
    { label: t.menuMosaic.mains.label, title: t.menuMosaic.mains.title, image: '/images/pide.jpg' },
    { label: t.menuMosaic.desserts.label, title: t.menuMosaic.desserts.title, image: '/images/baklava.jpg' },
  ];

  return (
    <section
      ref={sectionRef}
      className="section-pinned flex flex-col items-center justify-center"
    >
      {/* Background Image */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundImage: 'url(/images/restaurant_interior.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* Radial Vignette Overlay */}
      <div className="absolute inset-0 gradient-overlay-radial" />
      
      {/* Ottoman Pattern */}
      <div className="absolute inset-0 ottoman-pattern opacity-15" />

      {/* Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <Star className="absolute top-[12%] left-[15%] w-5 h-5 text-[#D4AF37]/30 twinkle" />
        <Star className="absolute top-[18%] right-[12%] w-4 h-4 text-[#D4AF37]/25 twinkle" style={{ animationDelay: '0.5s' }} />
        <Moon className="absolute bottom-[15%] left-[10%] w-8 h-8 text-[#D4AF37]/15" />
        <Star className="absolute bottom-[20%] right-[15%] w-6 h-6 text-[#D4AF37]/20 twinkle" style={{ animationDelay: '1s' }} />
      </div>

      {/* Headline */}
      <div
        ref={headlineRef}
        className="relative z-10 text-center px-6 mb-8"
        style={{ marginTop: '-10vh' }}
      >
        {/* Ornamental Header */}
        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="h-[1px] w-16 bg-gradient-to-r from-transparent to-[#D4AF37]" />
          <Star className="w-4 h-4 text-[#D4AF37]" />
          <div className="h-[1px] w-16 bg-gradient-to-l from-transparent to-[#D4AF37]" />
        </div>

        <h2 className="font-cormorant text-[clamp(34px,3.6vw,52px)] font-semibold text-[#F5E6C8] leading-[1.0] mb-4">
          {t.menuMosaic.headline}
        </h2>
        <p className="font-inter text-base text-[#C9B896] max-w-[600px] mx-auto">
          {t.menuMosaic.subheadline}
        </p>
      </div>

      {/* Mosaic Cards */}
      <div
        ref={cardsRef}
        className="relative z-10 flex flex-col lg:flex-row gap-4 lg:gap-6 px-6 w-full max-w-[90vw] lg:max-w-[86vw]"
      >
        {mosaicItems.map((item, i) => (
          <button
            key={i}
            onClick={() => scrollToSection('menu')}
            className="mosaic-card group relative flex-1 aspect-[4/3] rounded-[10px] overflow-hidden cursor-pointer"
          >
            {/* Card Image */}
            <div
              className="absolute inset-0 w-full h-full transition-transform duration-500 group-hover:scale-105"
              style={{
                backgroundImage: `url(${item.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            />

            {/* Card Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#2C0808]/95 via-[#2C0808]/50 to-transparent" />

            {/* Card Content */}
            <div className="absolute bottom-0 left-0 right-0 p-5">
              <span className="eyebrow block mb-2 text-[10px]">{item.label}</span>
              <h3 className="font-cormorant text-xl lg:text-2xl font-semibold text-[#F5E6C8] group-hover:text-[#D4AF37] transition-colors">
                {item.title}
              </h3>
            </div>

            {/* Hover Border */}
            <div className="absolute inset-0 border-2 border-[#D4AF37]/0 group-hover:border-[#D4AF37]/60 rounded-[10px] transition-colors duration-300" />
            
            {/* Corner accents */}
            <div className="absolute top-3 left-3 w-4 h-4 border-t border-l border-[#D4AF37]/0 group-hover:border-[#D4AF37]/50 transition-colors" />
            <div className="absolute top-3 right-3 w-4 h-4 border-t border-r border-[#D4AF37]/0 group-hover:border-[#D4AF37]/50 transition-colors" />
            <div className="absolute bottom-3 left-3 w-4 h-4 border-b border-l border-[#D4AF37]/0 group-hover:border-[#D4AF37]/50 transition-colors" />
            <div className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-[#D4AF37]/0 group-hover:border-[#D4AF37]/50 transition-colors" />
          </button>
        ))}
      </div>
    </section>
  );
}