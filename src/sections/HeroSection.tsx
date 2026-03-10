import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../context/LanguageContext';
import { ChevronDown, Star, Moon } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLImageElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    const content = contentRef.current;

    if (!section || !bg || !content) return;

    const ctx = gsap.context(() => {
      const loadTl = gsap.timeline({ defaults: { ease: 'power2.out' } });

      loadTl
        .fromTo(bg, { scale: 1.08, opacity: 0 }, { scale: 1, opacity: 1, duration: 1 })
        .fromTo(logoRef.current, { y: -20, opacity: 0, scale: 0.9 }, { y: 0, opacity: 1, scale: 1, duration: 0.7 }, '-=0.6')
        .fromTo(eyebrowRef.current, { y: -12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, '-=0.4')
        .fromTo(
          headlineRef.current?.querySelectorAll('.word') || [],
          { y: 28, opacity: 0, rotateX: 18 },
          { y: 0, opacity: 1, rotateX: 0, duration: 0.7, stagger: 0.06 },
          '-=0.3'
        )
        .fromTo(subheadlineRef.current, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, '-=0.4')
        .fromTo(ctaRef.current, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, '-=0.3')
        .fromTo(scrollCueRef.current, { opacity: 0 }, { opacity: 1, duration: 0.5 }, '-=0.2');

      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            gsap.set([logoRef.current, eyebrowRef.current, headlineRef.current, subheadlineRef.current, ctaRef.current], {
              opacity: 1,
              x: 0,
            });
            gsap.set(bg, { scale: 1, x: 0 });
          },
        },
      });

      scrollTl
        .fromTo(content, { x: 0, opacity: 1 }, { x: '-18vw', opacity: 0, ease: 'power2.in' }, 0.7)
        .fromTo(bg, { scale: 1, x: 0 }, { scale: 1.06, x: '6vw' }, 0.7)
        .fromTo(scrollCueRef.current, { opacity: 1 }, { opacity: 0 }, 0.7);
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
      id="hero"
      className="section-pinned flex items-center justify-start"
    >
      {/* Background Image */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundImage: 'url(/images/hero_kebab_platter.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 gradient-overlay-left" />
      
      {/* Subtle logo watermark - background */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 opacity-[0.02] pointer-events-none">
        <img src="/images/logo.png" alt="" className="h-64 sm:h-80 lg:h-[500px] w-auto" />
      </div>
      
      {/* Decorative Pattern Overlay */}
      <div className="absolute inset-0 ottoman-pattern opacity-30" />

      {/* Ottoman Decorations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[15%] right-[15%] hidden sm:block">
          <Moon className="w-8 lg:w-12 h-8 lg:h-12 text-[#D4AF37]/30" />
        </div>
        <Star className="absolute top-[20%] right-[25%] w-3 lg:w-4 h-3 lg:h-4 text-[#D4AF37]/40 hidden sm:block" />
        <Star className="absolute top-[12%] right-[20%] w-2 lg:w-3 h-2 lg:h-3 text-[#D4AF37]/30 hidden sm:block" />
        <Star className="absolute bottom-[30%] right-[10%] w-4 lg:w-5 h-4 lg:h-5 text-[#D4AF37]/25 hidden sm:block" />
        <Star className="absolute top-[40%] left-[5%] w-3 lg:w-4 h-3 lg:h-4 text-[#D4AF37]/20 hidden sm:block" />
        <div className="absolute bottom-[20%] left-[10vw] right-[50vw] h-[1px] bg-gradient-to-r from-[#D4AF37]/50 via-[#D4AF37]/20 to-transparent hidden lg:block" />
      </div>

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-10 px-4 sm:px-6 lg:px-[10vw] w-full lg:max-w-[55vw] pt-16 sm:pt-20"
        style={{ marginTop: '2vh' }}
      >
        {/* Logo */}
        <img 
          ref={logoRef}
          src="/images/logo.png" 
          alt="Zultanit" 
          className="h-16 sm:h-20 lg:h-32 w-auto object-contain mb-4 sm:mb-6"
        />

        {/* Eyebrow */}
        <div ref={eyebrowRef} className="mb-4 sm:mb-6">
          <span className="eyebrow text-[10px] sm:text-xs">{t.hero.eyebrow}</span>
          <div className="gold-rule w-[80px] sm:w-[120px] lg:w-[clamp(120px,14vw,220px)] mt-2 sm:mt-3" />
        </div>

        {/* Headline */}
        <h1
          ref={headlineRef}
          className="font-cormorant text-[clamp(32px,8vw,72px)] font-semibold text-[#F5E6C8] leading-[0.95] tracking-[0.02em] mb-4 sm:mb-6"
          style={{ perspective: '1000px' }}
        >
          {t.hero.headline.split(' ').map((word, i) => (
            <span key={i} className="word inline-block mr-[0.25em]">
              {word}
            </span>
          ))}
        </h1>

        {/* Subheadline */}
        <p
          ref={subheadlineRef}
          className="font-inter text-sm sm:text-base lg:text-lg text-[#C9B896] leading-relaxed max-w-[95%] sm:max-w-[90%] mb-6 sm:mb-8"
        >
          {t.hero.subheadline}
        </p>

        {/* CTAs */}
        <div ref={ctaRef} className="flex flex-col sm:flex-row gap-3 sm:gap-4">
          <button onClick={() => scrollToSection('reservations')} className="btn-secondary text-xs sm:text-sm py-2.5 sm:py-3">
            {t.hero.reserveBtn}
          </button>
          <button onClick={() => scrollToSection('menu')} className="btn-primary text-xs sm:text-sm py-2.5 sm:py-3">
            {t.hero.exploreBtn}
          </button>
        </div>
      </div>

      {/* Scroll Cue */}
      <div
        ref={scrollCueRef}
        className="absolute bottom-[3vh] sm:bottom-[4vh] left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 sm:gap-2"
      >
        <span className="font-cinzel text-[10px] sm:text-xs tracking-[0.2em] text-[#C9B896]/70 uppercase">
          {t.hero.scrollCue}
        </span>
        <ChevronDown className="w-4 sm:w-5 h-4 sm:h-5 text-[#D4AF37]/70 animate-bounce" />
      </div>
    </section>
  );
}