import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../context/LanguageContext';
import { MapPin, Navigation, Clock, Phone } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function LocationSection() {
  const { language } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const map = mapRef.current;

    if (!section || !content || !map) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        content.children,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: content,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        map,
        { scale: 0.95, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: map,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const mapUrl = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2718.527848384847!2d27.5892!3d47.1665!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40cafb7a00000000%3A0x0!2zU3RyYWRhIFNmw6JudHVsIEFuZHJlaSwgU3RyYWRhIFRyZWkgSWVyYXJoaSA3MCwgNzAwMDI4IElhw59p!5e0!3m2!1sen!2sro!4v1700000000000!5m2!1sen!2sro`;

  return (
    <section
      ref={sectionRef}
      id="location"
      className="relative py-12 sm:py-16 lg:py-24"
      style={{ background: 'linear-gradient(180deg, #1A0505 0%, #2C0808 100%)' }}
    >
      {/* Subtle logo watermark */}
      <div className="absolute top-8 right-4 sm:right-8 opacity-[0.02] pointer-events-none">
        <img src="/images/logo.png" alt="" className="h-24 sm:h-32 w-auto" />
      </div>

      {/* Decorative elements */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent" />
      <div className="absolute bottom-1/4 left-0 w-[150px] h-[150px] lg:w-[300px] lg:h-[300px] bg-[#D4AF37]/5 rounded-full blur-[60px] lg:blur-[100px] pointer-events-none" />

      <div className="relative z-10 px-4 sm:px-6 lg:px-[10vw]">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-10 lg:mb-12">
          <div className="flex items-center justify-center gap-3 lg:gap-4 mb-4 sm:mb-6">
            <div className="h-[1px] w-12 sm:w-16 lg:w-24 bg-gradient-to-r from-transparent to-[#D4AF37]" />
            <img src="/images/logo.png" alt="" className="h-5 sm:h-6 w-auto opacity-50" />
            <div className="h-[1px] w-12 sm:w-16 lg:w-24 bg-gradient-to-l from-transparent to-[#D4AF37]" />
          </div>
          <span className="eyebrow block mb-3 lg:mb-4 text-[10px] lg:text-xs">{language === 'ro' ? 'LOCAȚIE' : 'LOCATION'}</span>
          <h2 className="font-cormorant text-[clamp(24px,6vw,52px)] font-semibold text-[#F5E6C8] leading-[1.0]">
            {language === 'ro' ? 'Ne Găsiți Aici' : 'Find Us Here'}
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 max-w-[1400px] mx-auto">
          {/* Info Cards */}
          <div ref={contentRef} className="space-y-4 sm:space-y-6">
            {/* Address Card */}
            <div className="card-luxury p-4 sm:p-6">
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-full bg-[#D4AF37]/20 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 sm:w-6 h-5 sm:h-6 text-[#D4AF37]" />
                </div>
                <div>
                  <h3 className="font-cormorant text-lg sm:text-xl font-semibold text-[#D4AF37] mb-1 sm:mb-2">
                    {language === 'ro' ? 'Adresă' : 'Address'}
                  </h3>
                  <p className="font-inter text-sm text-[#F5E6C8]">
                    Strada Sfântul Andrei<br />
                    Strada Trei Ierarhi 70<br />
                    700028 Iași, România
                  </p>
                </div>
              </div>
            </div>

            {/* Hours Card */}
            <div className="card-luxury p-4 sm:p-6">
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-full bg-[#D4AF37]/20 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 sm:w-6 h-5 sm:h-6 text-[#D4AF37]" />
                </div>
                <div>
                  <h3 className="font-cormorant text-lg sm:text-xl font-semibold text-[#D4AF37] mb-1 sm:mb-2">
                    {language === 'ro' ? 'Program' : 'Hours'}
                  </h3>
                  <div className="font-inter text-sm text-[#F5E6C8] space-y-1">
                    <div className="flex justify-between gap-4 sm:gap-8">
                      <span className="text-[#C9B896]">{language === 'ro' ? 'Luni - Joi' : 'Monday - Thursday'}</span>
                      <span>12:00 - 22:00</span>
                    </div>
                    <div className="flex justify-between gap-4 sm:gap-8">
                      <span className="text-[#C9B896]">{language === 'ro' ? 'Vineri - Sâmbătă' : 'Friday - Saturday'}</span>
                      <span>12:00 - 23:00</span>
                    </div>
                    <div className="flex justify-between gap-4 sm:gap-8">
                      <span className="text-[#C9B896]">{language === 'ro' ? 'Duminică' : 'Sunday'}</span>
                      <span>13:00 - 21:00</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Card */}
            <div className="card-luxury p-4 sm:p-6">
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-full bg-[#D4AF37]/20 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 sm:w-6 h-5 sm:h-6 text-[#D4AF37]" />
                </div>
                <div>
                  <h3 className="font-cormorant text-lg sm:text-xl font-semibold text-[#D4AF37] mb-1 sm:mb-2">
                    {language === 'ro' ? 'Contact' : 'Contact'}
                  </h3>
                  <p className="font-inter text-sm text-[#F5E6C8]">
                    +40 755 123 456<br />
                    <span className="text-[#C9B896]">info@zultanit.ro</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Directions Button */}
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=Strada+Sfântul+Andrei,+Strada+Trei+Ierarhi+70,+700028+Iași,+România"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary w-full flex items-center justify-center gap-2 text-sm py-2.5 sm:py-3"
            >
              <Navigation className="w-4 h-4" />
              {language === 'ro' ? 'Obține Indicații' : 'Get Directions'}
            </a>
          </div>

          {/* Google Maps */}
          <div ref={mapRef} className="relative">
            <div className="card-luxury p-1.5 sm:p-2 h-full min-h-[300px] sm:min-h-[400px]">
              <iframe
                src={mapUrl}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '300px', borderRadius: '6px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Zultanit Location"
              />
            </div>
            
            {/* Map overlay decoration - hidden on mobile */}
            <div className="absolute -top-3 sm:-top-4 -right-3 sm:-right-4 w-6 sm:w-8 h-6 sm:h-8 border-t-2 border-r-2 border-[#D4AF37]/50 rounded-tr-lg hidden sm:block" />
            <div className="absolute -bottom-3 sm:-bottom-4 -left-3 sm:-left-4 w-6 sm:w-8 h-6 sm:h-8 border-b-2 border-l-2 border-[#D4AF37]/50 rounded-bl-lg hidden sm:block" />
          </div>
        </div>
      </div>
    </section>
  );
}