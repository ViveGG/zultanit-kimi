import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../context/LanguageContext';
import { Star, Moon } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function ExperienceSection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const textBlockRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    const textBlock = textBlockRef.current;
    const cta = ctaRef.current;

    if (!section || !bg || !textBlock) return;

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
        .fromTo(bg, { scale: 1.12, opacity: 0.6, y: '10vh' }, { scale: 1, opacity: 1, y: 0, ease: 'none' }, 0)
        .fromTo(bg, { scale: 1, y: 0, opacity: 1 }, { scale: 1.05, y: '-8vh', opacity: 0.35, ease: 'power2.in' }, 0.7);

      // Text block animation
      scrollTl
        .fromTo(textBlock, { y: '18vh', opacity: 0, rotateX: 22 }, { y: 0, opacity: 1, rotateX: 0, ease: 'none' }, 0.05)
        .fromTo(textBlock, { y: 0, opacity: 1 }, { y: '-10vh', opacity: 0.25, ease: 'power2.in' }, 0.7);

      // CTA animation
      if (cta) {
        scrollTl
          .fromTo(cta, { scale: 0.92, opacity: 0 }, { scale: 1, opacity: 1, ease: 'none' }, 0.12)
          .fromTo(cta, { scale: 1, opacity: 1 }, { scale: 0.96, opacity: 0.2, ease: 'power2.in' }, 0.7);
      }
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="section-pinned flex items-center justify-center"
    >
      {/* Background Image */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundImage: 'url(/images/candlelit_table.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* Radial Vignette Overlay */}
      <div className="absolute inset-0 gradient-overlay-radial" />
      
      {/* Subtle logo watermark */}
      <div className="absolute bottom-10 left-10 opacity-[0.02] pointer-events-none">
        <img src="/images/logo.png" alt="" className="h-32 sm:h-40 w-auto" />
      </div>
      
      {/* Ottoman Pattern */}
      <div className="absolute inset-0 ottoman-pattern opacity-20" />

      {/* Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <Star className="absolute top-[15%] left-[10%] w-6 lg:w-6 h-6 lg:h-6 text-[#D4AF37]/30 twinkle hidden sm:block" />
        <Star className="absolute top-[20%] right-[15%] w-4 lg:w-4 h-4 lg:h-4 text-[#D4AF37]/25 twinkle hidden sm:block" style={{ animationDelay: '0.5s' }} />
        <Moon className="absolute bottom-[25%] left-[8%] w-8 lg:w-8 h-8 lg:h-8 text-[#D4AF37]/15 hidden sm:block" />
        <Star className="absolute bottom-[30%] right-[12%] w-5 lg:w-5 h-5 lg:h-5 text-[#D4AF37]/20 twinkle hidden sm:block" style={{ animationDelay: '1s' }} />
      </div>

      {/* Content */}
      <div
        ref={textBlockRef}
        className="relative z-10 text-center px-6 max-w-[min(720px,78vw)]"
        style={{ perspective: '1000px' }}
      >
        {/* Ornamental Header */}
        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#D4AF37]" />
          <img src="/images/logo.png" alt="" className="h-5 w-auto opacity-50" />
          <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#D4AF37]" />
        </div>

        {/* Eyebrow */}
        <span className="eyebrow block mb-4">{t.experience.eyebrow}</span>

        {/* Headline */}
        <h2 className="font-cormorant text-[clamp(34px,3.6vw,52px)] font-semibold text-[#F5E6C8] leading-[1.0] mb-6">
          {t.experience.headline}
        </h2>

        {/* Body */}
        <p className="font-inter text-base lg:text-lg text-[#C9B896] leading-relaxed mb-8">
          {t.experience.body}
        </p>

        {/* CTA */}
        <button
          ref={ctaRef}
          onClick={() => scrollToSection('reservations')}
          className="btn-primary"
        >
          {t.experience.cta}
        </button>
      </div>

      {/* Bottom Micro Line */}
      <div className="absolute bottom-[4vh] left-1/2 -translate-x-1/2">
        <span className="font-cinzel text-xs tracking-[0.2em] text-[#C9B896]/60 uppercase">
          {t.experience.microLine}
        </span>
      </div>
    </section>
  );
}