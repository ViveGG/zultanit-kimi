import { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Menu, X } from 'lucide-react';

export default function Navigation() {
  const { t, language, setLanguage } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#2C0808]/95 backdrop-blur-md py-2'
            : 'bg-transparent py-2'
        }`}
        style={{
          borderBottom: isScrolled ? '1px solid rgba(212,175,55,0.2)' : 'none'
        }}
      >
        <div className="w-full px-3 sm:px-4 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => scrollToSection('hero')}
            className="flex items-center"
          >
            <img 
              src="/images/logo.png" 
              alt="Zultanit" 
              className="h-10 sm:h-12 lg:h-16 w-auto object-contain"
            />
          </button>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-6">
            <button
              onClick={() => scrollToSection('offers')}
              className="font-inter text-sm text-[#F5E6C8]/90 hover:text-[#D4AF37] transition-colors"
            >
              {language === 'ro' ? 'Oferte' : 'Offers'}
            </button>
            <button
              onClick={() => scrollToSection('menu')}
              className="font-inter text-sm text-[#F5E6C8]/90 hover:text-[#D4AF37] transition-colors"
            >
              {t.nav.menu}
            </button>
            <button
              onClick={() => scrollToSection('reservations')}
              className="font-inter text-sm text-[#F5E6C8]/90 hover:text-[#D4AF37] transition-colors"
            >
              {t.nav.reservations}
            </button>
            <button
              onClick={() => scrollToSection('reviews')}
              className="font-inter text-sm text-[#F5E6C8]/90 hover:text-[#D4AF37] transition-colors"
            >
              {t.nav.privateDining}
            </button>
            <button
              onClick={() => scrollToSection('location')}
              className="font-inter text-sm text-[#F5E6C8]/90 hover:text-[#D4AF37] transition-colors"
            >
              {language === 'ro' ? 'Locație' : 'Location'}
            </button>

            {/* Language Switcher */}
            <div className="flex items-center gap-2 ml-3 border-l border-[#D4AF37]/30 pl-5">
              <button
                onClick={() => setLanguage('ro')}
                className={`text-xs font-cinzel tracking-wider transition-colors ${
                  language === 'ro' ? 'text-[#D4AF37]' : 'text-[#C9B896] hover:text-[#F5E6C8]'
                }`}
              >
                RO
              </button>
              <span className="text-[#D4AF37]/50">|</span>
              <button
                onClick={() => setLanguage('en')}
                className={`text-xs font-cinzel tracking-wider transition-colors ${
                  language === 'en' ? 'text-[#D4AF37]' : 'text-[#C9B896] hover:text-[#F5E6C8]'
                }`}
              >
                EN
              </button>
            </div>

            {/* CTA Button */}
            <button
              onClick={() => scrollToSection('reservations')}
              className="btn-primary ml-3 py-2 px-5 text-xs"
            >
              {t.nav.bookTable}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-[#D4AF37] p-2"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 bg-[#2C0808]/98 backdrop-blur-lg transition-all duration-500 lg:hidden ${
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-5 px-6">
          {/* Logo in mobile menu */}
          <img 
            src="/images/logo.png" 
            alt="Zultanit" 
            className="h-16 w-auto object-contain mb-2"
          />
          
          <button
            onClick={() => scrollToSection('offers')}
            className="font-cormorant text-xl text-[#F5E6C8] hover:text-[#D4AF37] transition-colors"
          >
            {language === 'ro' ? 'Oferte' : 'Offers'}
          </button>
          <button
            onClick={() => scrollToSection('menu')}
            className="font-cormorant text-xl text-[#F5E6C8] hover:text-[#D4AF37] transition-colors"
          >
            {t.nav.menu}
          </button>
          <button
            onClick={() => scrollToSection('reservations')}
            className="font-cormorant text-xl text-[#F5E6C8] hover:text-[#D4AF37] transition-colors"
          >
            {t.nav.reservations}
          </button>
          <button
            onClick={() => scrollToSection('reviews')}
            className="font-cormorant text-xl text-[#F5E6C8] hover:text-[#D4AF37] transition-colors"
          >
            {t.nav.privateDining}
          </button>
          <button
            onClick={() => scrollToSection('location')}
            className="font-cormorant text-xl text-[#F5E6C8] hover:text-[#D4AF37] transition-colors"
          >
            {language === 'ro' ? 'Locație' : 'Location'}
          </button>

          {/* Language Switcher Mobile */}
          <div className="flex items-center gap-4 mt-4">
            <button
              onClick={() => setLanguage('ro')}
              className={`text-sm font-cinzel tracking-wider transition-colors ${
                language === 'ro' ? 'text-[#D4AF37]' : 'text-[#C9B896]'
              }`}
            >
              ROMÂNĂ
            </button>
            <span className="text-[#D4AF37]/50">|</span>
            <button
              onClick={() => setLanguage('en')}
              className={`text-sm font-cinzel tracking-wider transition-colors ${
                language === 'en' ? 'text-[#D4AF37]' : 'text-[#C9B896]'
              }`}
            >
              ENGLISH
            </button>
          </div>

          <button
            onClick={() => scrollToSection('reservations')}
            className="btn-secondary mt-4"
          >
            {t.nav.bookTable}
          </button>
        </div>
      </div>
    </>
  );
}