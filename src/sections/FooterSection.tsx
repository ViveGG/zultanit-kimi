import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../context/LanguageContext';
import { MapPin, Clock, Instagram, Facebook, Star, Moon } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function FooterSection() {
  const { t, language } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;

    if (!section || !content) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        content.children,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: content,
            start: 'top 90%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={sectionRef}
      id="footer"
      className="relative py-10 sm:py-14 lg:py-20"
      style={{ background: 'linear-gradient(180deg, #2C0808 0%, #1A0505 100%)' }}
    >
      {/* Subtle logo watermark - background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.015] pointer-events-none">
        <img src="/images/logo.png" alt="" className="h-48 sm:h-64 lg:h-80 w-auto" />
      </div>

      {/* Decorative top border */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent" />
      
      {/* Background decorations */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] lg:w-[600px] lg:h-[600px] bg-[#D4AF37]/3 rounded-full blur-[80px] sm:blur-[120px] lg:blur-[150px] pointer-events-none" />
      
      {/* Stars decoration - hidden on small mobile */}
      <Star className="absolute top-12 sm:top-20 left-[8%] sm:left-[10%] w-3 sm:w-4 h-3 sm:h-4 text-[#D4AF37]/20 twinkle hidden sm:block" />
      <Star className="absolute top-20 sm:top-32 right-[10%] sm:right-[15%] w-2 sm:w-3 h-2 sm:h-3 text-[#D4AF37]/15 twinkle hidden sm:block" style={{ animationDelay: '1s' }} />
      <Moon className="absolute bottom-24 sm:bottom-40 right-[8%] sm:right-[10%] w-4 sm:w-6 h-4 sm:h-6 text-[#D4AF37]/10 hidden sm:block" />

      <div className="relative z-10 px-4 sm:px-6 lg:px-[10vw]">
        <div ref={contentRef} className="max-w-[1200px] mx-auto">
          {/* Main Footer Content */}
          <div className="text-center mb-8 sm:mb-10 lg:mb-12">
            {/* Logo */}
            <img 
              src="/images/logo.png" 
              alt="Zultanit" 
              className="h-14 sm:h-16 lg:h-24 w-auto object-contain mx-auto mb-3 sm:mb-4"
            />
            <p className="font-cinzel text-xs sm:text-sm tracking-[0.2em] text-[#C9B896] uppercase">
              {t.footer.tagline}
            </p>
          </div>

          {/* Ornamental Divider */}
          <div className="flex items-center justify-center gap-3 sm:gap-4 mb-8 sm:mb-10 lg:mb-12">
            <div className="h-[1px] w-10 sm:w-14 lg:w-16 bg-gradient-to-r from-transparent to-[#D4AF37]/50" />
            <img src="/images/logo.png" alt="" className="h-4 sm:h-5 w-auto opacity-30" />
            <div className="h-[1px] w-10 sm:w-14 lg:w-16 bg-gradient-to-l from-transparent to-[#D4AF37]/50" />
          </div>

          {/* Info Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-4 lg:gap-8 mb-8 sm:mb-10 lg:mb-12 py-6 sm:py-8 border-y border-[#D4AF37]/20">
            {/* Address */}
            <div className="flex flex-col items-center text-center">
              <div className="w-8 sm:w-10 h-8 sm:h-10 rounded-full bg-[#D4AF37]/10 flex items-center justify-center mb-2 sm:mb-3">
                <MapPin className="w-4 sm:w-5 h-4 sm:h-5 text-[#D4AF37]" />
              </div>
              <span className="font-cinzel text-[10px] sm:text-xs tracking-wider text-[#C9B896] uppercase mb-1 sm:mb-2">
                {language === 'ro' ? 'Adresă' : 'Address'}
              </span>
              <span className="font-inter text-xs sm:text-sm text-[#F5E6C8]/90">
                Strada Sfântul Andrei<br />
                Strada Trei Ierarhi 70<br />
                700028 Iași, România
              </span>
            </div>

            {/* Hours */}
            <div className="flex flex-col items-center text-center">
              <div className="w-8 sm:w-10 h-8 sm:h-10 rounded-full bg-[#D4AF37]/10 flex items-center justify-center mb-2 sm:mb-3">
                <Clock className="w-4 sm:w-5 h-4 sm:h-5 text-[#D4AF37]" />
              </div>
              <span className="font-cinzel text-[10px] sm:text-xs tracking-wider text-[#C9B896] uppercase mb-1 sm:mb-2">
                {language === 'ro' ? 'Program' : 'Hours'}
              </span>
              <span className="font-inter text-xs sm:text-sm text-[#F5E6C8]/90">
                {language === 'ro' ? 'Luni - Duminică' : 'Monday - Sunday'}<br />
                12:00 - 23:00
              </span>
            </div>

            {/* Social */}
            <div className="flex flex-col items-center text-center">
              <div className="w-8 sm:w-10 h-8 sm:h-10 rounded-full bg-[#D4AF37]/10 flex items-center justify-center mb-2 sm:mb-3">
                <Instagram className="w-4 sm:w-5 h-4 sm:h-5 text-[#D4AF37]" />
              </div>
              <span className="font-cinzel text-[10px] sm:text-xs tracking-wider text-[#C9B896] uppercase mb-1 sm:mb-2">
                {language === 'ro' ? 'Social' : 'Social'}
              </span>
              <div className="flex gap-3 sm:gap-4">
                <a
                  href="#"
                  className="font-inter text-xs sm:text-sm text-[#F5E6C8]/90 hover:text-[#D4AF37] transition-colors flex items-center gap-1.5 sm:gap-2"
                >
                  <Instagram className="w-3.5 sm:w-4 h-3.5 sm:h-4" />
                  {t.footer.social.instagram}
                </a>
                <a
                  href="#"
                  className="font-inter text-xs sm:text-sm text-[#F5E6C8]/90 hover:text-[#D4AF37] transition-colors flex items-center gap-1.5 sm:gap-2"
                >
                  <Facebook className="w-3.5 sm:w-4 h-3.5 sm:h-4" />
                  {t.footer.social.facebook}
                </a>
              </div>
            </div>
          </div>

          {/* Legal */}
          <div className="text-center">
            <span className="font-inter text-[10px] sm:text-xs text-[#C9B896]/60">
              {t.footer.legal}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}