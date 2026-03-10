import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../context/LanguageContext';
import { Star, Quote, Moon } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function ReviewsSection() {
  const { t, language } = useLanguage();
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
        { y: 40, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.7,
          stagger: 0.12,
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

  return (
    <section
      ref={sectionRef}
      id="reviews"
      className="relative py-12 sm:py-16 lg:py-24"
      style={{ background: 'linear-gradient(180deg, #1A0505 0%, #2C0808 100%)' }}
    >
      {/* Subtle logo watermark - top left */}
      <div className="absolute top-8 left-4 sm:left-8 opacity-[0.02] pointer-events-none">
        <img src="/images/logo.png" alt="" className="h-24 sm:h-32 w-auto" />
      </div>
      
      {/* Subtle logo watermark - bottom right */}
      <div className="absolute bottom-16 right-4 sm:right-8 opacity-[0.02] pointer-events-none -rotate-12">
        <img src="/images/logo.png" alt="" className="h-20 sm:h-28 w-auto" />
      </div>

      {/* Decorative glow */}
      <div className="absolute bottom-0 left-0 w-[200px] h-[200px] lg:w-[400px] lg:h-[400px] bg-[#D4AF37]/5 rounded-full blur-[80px] lg:blur-[120px] pointer-events-none" />
      
      {/* Ottoman Pattern */}
      <div className="absolute inset-0 ottoman-pattern opacity-10" />

      {/* Top border */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent" />

      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <Star className="absolute top-[10%] left-[8%] w-4 lg:w-5 h-4 lg:h-5 text-[#D4AF37]/20 twinkle hidden sm:block" />
        <Moon className="absolute top-[15%] right-[10%] w-6 lg:w-8 h-6 lg:h-8 text-[#D4AF37]/10 hidden sm:block" />
        <Star className="absolute bottom-[20%] right-[5%] w-3 lg:w-4 h-3 lg:h-4 text-[#D4AF37]/15 twinkle hidden sm:block" style={{ animationDelay: '0.8s' }} />
      </div>

      <div className="relative z-10 px-4 sm:px-6 lg:px-[10vw]">
        {/* Headline */}
        <div ref={headlineRef} className="text-center mb-8 sm:mb-12 lg:mb-16">
          {/* Ornamental Header */}
          <div className="flex items-center justify-center gap-3 lg:gap-4 mb-4 sm:mb-6">
            <div className="h-[1px] w-12 lg:w-20 bg-gradient-to-r from-transparent to-[#D4AF37]" />
            <img src="/images/logo.png" alt="" className="h-5 sm:h-6 w-auto opacity-50" />
            <div className="h-[1px] w-12 lg:w-20 bg-gradient-to-l from-transparent to-[#D4AF37]" />
          </div>

          <span className="eyebrow block mb-3 lg:mb-4 text-[10px] lg:text-xs">{language === 'ro' ? 'RECENZII' : 'REVIEWS'}</span>
          <h2 className="font-cormorant text-[clamp(24px,6vw,52px)] font-semibold text-[#F5E6C8] leading-[1.0]">
            {t.reviews.title}
          </h2>
        </div>

        {/* Review Cards */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6 max-w-[1400px] mx-auto"
        >
          {t.reviews.items.map((review, i) => (
            <div
              key={i}
              className="card-luxury p-4 sm:p-5 lg:p-6 flex flex-col h-full hover:border-[#D4AF37]/70 transition-all duration-300 hover:-translate-y-1"
            >
              {/* Quote Icon */}
              <Quote className="w-6 sm:w-8 h-6 sm:h-8 text-[#D4AF37]/40 mb-3 sm:mb-4" />

              {/* Review Text */}
              <p className="font-inter text-xs sm:text-sm text-[#F5E6C8]/90 leading-relaxed flex-grow mb-4 sm:mb-6">
                "{review.text}"
              </p>

              {/* Rating */}
              <div className="flex gap-0.5 sm:gap-1 mb-3 sm:mb-4">
                {[...Array(review.rating)].map((_, j) => (
                  <Star key={j} className="w-3 sm:w-4 h-3 sm:h-4 fill-[#D4AF37] text-[#D4AF37]" />
                ))}
              </div>

              {/* Reviewer Name */}
              <div className="pt-3 sm:pt-4 border-t border-[#D4AF37]/20 flex items-center gap-2">
                <img src="/images/logo.png" alt="" className="h-4 w-auto opacity-40" />
                <span className="font-cormorant text-base sm:text-lg font-medium text-[#D4AF37]">
                  {review.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}