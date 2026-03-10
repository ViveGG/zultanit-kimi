import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../context/LanguageContext';
import { Check, Star, Moon } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function ChefSelectionSection() {
  const { t, language } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const textBlockRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    const textBlock = textBlockRef.current;
    const card = cardRef.current;

    if (!section || !bg || !textBlock || !card) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        },
      });

      // Background animation
      scrollTl
        .fromTo(bg, { scale: 1.1, opacity: 0.7 }, { scale: 1, opacity: 1, ease: 'none' }, 0)
        .fromTo(bg, { scale: 1, opacity: 1 }, { scale: 1.05, opacity: 0.35, ease: 'power2.in' }, 0.7);

      // Text block animation
      scrollTl
        .fromTo(textBlock, { x: '-12vw', opacity: 0 }, { x: 0, opacity: 1, ease: 'none' }, 0.05)
        .fromTo(textBlock, { x: 0, opacity: 1 }, { x: '-10vw', opacity: 0.25, ease: 'power2.in' }, 0.7);

      // Card animation
      scrollTl
        .fromTo(card, { x: '14vw', opacity: 0, rotateY: 18 }, { x: 0, opacity: 1, rotateY: 0, ease: 'none' }, 0.1)
        .fromTo(card, { x: 0, opacity: 1 }, { x: '10vw', opacity: 0.25, ease: 'power2.in' }, 0.7);
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-pinned flex items-center"
    >
      {/* Background Image */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundImage: 'url(/images/lamb_rice_plate.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 gradient-overlay-left" />
      
      {/* Ottoman Pattern */}
      <div className="absolute inset-0 ottoman-pattern opacity-15" />

      {/* Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <Star className="absolute top-[12%] right-[18%] w-5 h-5 text-[#D4AF37]/30 twinkle" />
        <Star className="absolute top-[18%] left-[6%] w-4 h-4 text-[#D4AF37]/25 twinkle" style={{ animationDelay: '0.6s' }} />
        <Moon className="absolute bottom-[25%] right-[8%] w-8 h-8 text-[#D4AF37]/15" />
      </div>

      {/* Left Text Block */}
      <div
        ref={textBlockRef}
        className="relative z-10 px-6 lg:px-[10vw] max-w-[44vw]"
        style={{ marginTop: '2vh' }}
      >
        {/* Ornamental Header */}
        <div className="flex items-center gap-4 mb-4">
          <div className="h-[1px] w-8 bg-gradient-to-r from-[#D4AF37] to-transparent" />
          <Star className="w-3 h-3 text-[#D4AF37]" />
        </div>

        {/* Eyebrow */}
        <span className="eyebrow block mb-4">{t.chefSelection.eyebrow}</span>

        {/* Headline */}
        <h2 className="font-cormorant text-[clamp(34px,3.6vw,52px)] font-semibold text-[#F5E6C8] leading-[1.0] mb-6">
          {t.chefSelection.headline}
        </h2>

        {/* Body */}
        <p className="font-inter text-base lg:text-lg text-[#C9B896] leading-relaxed">
          {t.chefSelection.body}
        </p>
      </div>

      {/* Right Floating Card */}
      <div
        ref={cardRef}
        className="absolute right-[6vw] top-1/2 -translate-y-1/2 z-10 hidden lg:block"
        style={{ perspective: '1000px' }}
      >
        <div className="card-luxury p-6 w-[28vw] min-w-[280px] max-w-[420px] relative overflow-hidden">
          {/* Corner decorations */}
          <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-[#D4AF37]/40 rounded-tl" />
          <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-[#D4AF37]/40 rounded-tr" />
          <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-[#D4AF37]/40 rounded-bl" />
          <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-[#D4AF37]/40 rounded-br" />

          {/* Card Title */}
          <h3 className="font-cormorant text-2xl font-semibold text-[#D4AF37] mb-4">
            {t.chefSelection.cardTitle}
          </h3>

          {/* Bullets */}
          <ul className="space-y-2 mb-6">
            {t.chefSelection.cardBullets.map((bullet, i) => (
              <li key={i} className="flex items-start gap-3">
                <Check className="w-4 h-4 text-[#D4AF37] mt-0.5 flex-shrink-0" />
                <span className="font-inter text-sm text-[#F5E6C8]/90">{bullet}</span>
              </li>
            ))}
          </ul>

          {/* Price */}
          <div className="flex items-center justify-between mb-4">
            <span className="font-cinzel text-sm text-[#C9B896] uppercase tracking-wider">
              {language === 'ro' ? 'Preț' : 'Price'}
            </span>
            <span className="font-cormorant text-3xl font-semibold text-[#D4AF37]">
              {t.chefSelection.price}
            </span>
          </div>

          {/* CTA */}
          <button className="w-full btn-primary text-center">
            {t.chefSelection.cardCta}
          </button>
        </div>
      </div>
    </section>
  );
}