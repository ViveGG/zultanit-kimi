import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../context/LanguageContext';
import { Download, Mail, Phone, Calendar, Users, Clock, MessageSquare } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';

gsap.registerPlugin(ScrollTrigger);

export default function ReservationsSection() {
  const { t, language } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    partySize: '',
    notes: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showError, setShowError] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const headline = headlineRef.current;
    const form = formRef.current;

    if (!section || !headline || !form) return;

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
        form,
        { x: '6vw', opacity: 0, rotateY: 10 },
        {
          x: 0,
          opacity: 1,
          rotateY: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: form,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      console.log('Reservation data:', formData);
      setShowSuccess(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        partySize: '',
        notes: '',
      });
    } catch (error) {
      setShowError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section
      ref={sectionRef}
      id="reservations"
      className="relative py-12 sm:py-16 lg:py-24"
      style={{ background: 'linear-gradient(180deg, #2C0808 0%, #1A0505 50%, #2C0808 100%)' }}
    >
      {/* Subtle logo watermark - center left */}
      <div className="absolute top-1/2 left-4 sm:left-8 -translate-y-1/2 opacity-[0.02] pointer-events-none">
        <img src="/images/logo.png" alt="" className="h-32 sm:h-48 w-auto" />
      </div>

      {/* Decorative elements */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent" />
      <div className="absolute top-1/2 right-0 w-[200px] h-[200px] lg:w-[400px] lg:h-[400px] bg-[#D4AF37]/5 rounded-full blur-[80px] lg:blur-[120px] pointer-events-none -translate-y-1/2" />
      
      {/* Corner decorations - hidden on mobile */}
      <div className="corner-decoration top-left hidden lg:block" />
      <div className="corner-decoration top-right hidden lg:block" />
      <div className="corner-decoration bottom-left hidden lg:block" />
      <div className="corner-decoration bottom-right hidden lg:block" />

      <div className="relative z-10 px-4 sm:px-6 lg:px-[10vw]">
        {/* Ornamental Header */}
        <div className="flex items-center justify-center gap-3 lg:gap-4 mb-8 lg:mb-12">
          <div className="h-[1px] w-12 lg:w-20 bg-gradient-to-r from-transparent to-[#D4AF37]" />
          <img src="/images/logo.png" alt="" className="h-5 sm:h-6 w-auto opacity-50" />
          <div className="h-[1px] w-12 lg:w-20 bg-gradient-to-l from-transparent to-[#D4AF37]" />
        </div>

        <div className="flex flex-col lg:flex-row gap-8 sm:gap-10 lg:gap-16 max-w-[1400px] mx-auto">
          {/* Left Column - Text */}
          <div ref={headlineRef} className="lg:w-[42%] lg:pr-8">
            <span className="eyebrow block mb-3 lg:mb-4 text-[10px] lg:text-xs">{language === 'ro' ? 'REZERVĂRI' : 'RESERVATIONS'}</span>
            <h2 className="font-cormorant text-[clamp(28px,6vw,52px)] font-semibold text-[#F5E6C8] leading-[1.0] mb-4 sm:mb-6">
              {t.reservations.headline}
            </h2>
            <p className="font-inter text-sm sm:text-base text-[#C9B896] leading-relaxed mb-6 sm:mb-8">
              {t.reservations.body}
            </p>

            {/* Contact Info Cards */}
            <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
              <div className="card-luxury p-3 sm:p-4 flex items-center gap-3 sm:gap-4">
                <div className="w-9 sm:w-10 h-9 sm:h-10 rounded-full bg-[#D4AF37]/20 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-4 sm:w-5 h-4 sm:h-5 text-[#D4AF37]" />
                </div>
                <div>
                  <span className="font-cinzel text-[10px] sm:text-xs text-[#C9B896] uppercase tracking-wider block">Email</span>
                  <span className="font-inter text-xs sm:text-sm text-[#F5E6C8]">reservations@zultanit.ro</span>
                </div>
              </div>
              
              <div className="card-luxury p-3 sm:p-4 flex items-center gap-3 sm:gap-4">
                <div className="w-9 sm:w-10 h-9 sm:h-10 rounded-full bg-[#D4AF37]/20 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-4 sm:w-5 h-4 sm:h-5 text-[#D4AF37]" />
                </div>
                <div>
                  <span className="font-cinzel text-[10px] sm:text-xs text-[#C9B896] uppercase tracking-wider block">{language === 'ro' ? 'Telefon' : 'Phone'}</span>
                  <span className="font-inter text-xs sm:text-sm text-[#F5E6C8]">+40 755 123 456</span>
                </div>
              </div>
            </div>

            {/* Download Wine List */}
            <button className="flex items-center gap-2 text-[#D4AF37] hover:text-[#E8C547] transition-colors group">
              <Download className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
              <span className="font-cinzel text-xs sm:text-sm tracking-wider uppercase">{t.reservations.downloadWine}</span>
            </button>
          </div>

          {/* Right Column - Form */}
          <div
            ref={formRef}
            className="lg:w-[58%]"
            style={{ perspective: '1000px' }}
          >
            <div className="card-luxury p-4 sm:p-6 lg:p-8 relative overflow-hidden">
              {/* Decorative corner accents - hidden on mobile */}
              <div className="absolute top-0 left-0 w-6 lg:w-8 h-6 lg:h-8 border-t-2 border-l-2 border-[#D4AF37]/40 rounded-tl-lg hidden sm:block" />
              <div className="absolute top-0 right-0 w-6 lg:w-8 h-6 lg:h-8 border-t-2 border-r-2 border-[#D4AF37]/40 rounded-tr-lg hidden sm:block" />
              <div className="absolute bottom-0 left-0 w-6 lg:w-8 h-6 lg:h-8 border-b-2 border-l-2 border-[#D4AF37]/40 rounded-bl-lg hidden sm:block" />
              <div className="absolute bottom-0 right-0 w-6 lg:w-8 h-6 lg:h-8 border-b-2 border-r-2 border-[#D4AF37]/40 rounded-br-lg hidden sm:block" />

              {/* Small logo in form header */}
              <div className="flex items-center justify-center mb-4 sm:mb-6">
                <img src="/images/logo.png" alt="" className="h-8 sm:h-10 w-auto opacity-40" />
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5 relative z-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  {/* Name */}
                  <div className="relative">
                    <label className="block font-cinzel text-[10px] sm:text-xs tracking-wider text-[#C9B896] uppercase mb-1.5 sm:mb-2">
                      {t.reservations.form.name}
                    </label>
                    <div className="relative">
                      <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#D4AF37]/60" />
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="input-luxury pl-9 sm:pl-10 text-sm"
                        placeholder={language === 'ro' ? 'Numele dvs.' : 'Your name'}
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="relative">
                    <label className="block font-cinzel text-[10px] sm:text-xs tracking-wider text-[#C9B896] uppercase mb-1.5 sm:mb-2">
                      {t.reservations.form.email}
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#D4AF37]/60" />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="input-luxury pl-9 sm:pl-10 text-sm"
                        placeholder="email@example.com"
                      />
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="relative">
                    <label className="block font-cinzel text-[10px] sm:text-xs tracking-wider text-[#C9B896] uppercase mb-1.5 sm:mb-2">
                      {t.reservations.form.phone}
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#D4AF37]/60" />
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="input-luxury pl-9 sm:pl-10 text-sm"
                        placeholder="+40 7xx xxx xxx"
                      />
                    </div>
                  </div>

                  {/* Date */}
                  <div className="relative">
                    <label className="block font-cinzel text-[10px] sm:text-xs tracking-wider text-[#C9B896] uppercase mb-1.5 sm:mb-2">
                      {t.reservations.form.date}
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#D4AF37]/60" />
                      <input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        required
                        className="input-luxury pl-9 sm:pl-10 text-sm"
                      />
                    </div>
                  </div>

                  {/* Time */}
                  <div className="relative">
                    <label className="block font-cinzel text-[10px] sm:text-xs tracking-wider text-[#C9B896] uppercase mb-1.5 sm:mb-2">
                      {t.reservations.form.time}
                    </label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#D4AF37]/60" />
                      <input
                        type="time"
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        required
                        min="17:00"
                        max="22:00"
                        className="input-luxury pl-9 sm:pl-10 text-sm"
                      />
                    </div>
                  </div>

                  {/* Party Size */}
                  <div className="relative">
                    <label className="block font-cinzel text-[10px] sm:text-xs tracking-wider text-[#C9B896] uppercase mb-1.5 sm:mb-2">
                      {t.reservations.form.partySize}
                    </label>
                    <div className="relative">
                      <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#D4AF37]/60" />
                      <select
                        name="partySize"
                        value={formData.partySize}
                        onChange={handleChange}
                        required
                        className="input-luxury pl-9 sm:pl-10 text-sm appearance-none"
                      >
                        <option value="">{language === 'ro' ? 'Selectează' : 'Select'}</option>
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                          <option key={num} value={num}>
                            {num} {num === 1 ? (language === 'ro' ? 'persoană' : 'person') : (language === 'ro' ? 'persoane' : 'people')}
                          </option>
                        ))}
                        <option value="9+">9+ {language === 'ro' ? 'persoane' : 'people'}</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Notes */}
                <div className="relative">
                  <label className="block font-cinzel text-[10px] sm:text-xs tracking-wider text-[#C9B896] uppercase mb-1.5 sm:mb-2">
                    {t.reservations.form.notes}
                  </label>
                  <div className="relative">
                    <MessageSquare className="absolute left-3 top-3 w-4 h-4 text-[#D4AF37]/60" />
                    <textarea
                      name="notes"
                      value={formData.notes}
                      onChange={handleChange}
                      rows={3}
                      className="input-luxury pl-9 sm:pl-10 resize-none text-sm"
                      placeholder={language === 'ro' ? 'Cerințe speciale, alergii, ocazie...' : 'Special requests, allergies, occasion...'}
                    />
                  </div>
                </div>

                {/* Submit */}
                <button 
                  type="submit" 
                  className="w-full btn-secondary flex items-center justify-center gap-2 text-sm py-2.5 sm:py-3"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 sm:w-5 h-4 sm:h-5 border-2 border-[#2C0808] border-t-transparent rounded-full animate-spin" />
                      <span>{language === 'ro' ? 'Se trimite...' : 'Sending...'}</span>
                    </>
                  ) : (
                    <span>{t.reservations.form.submit}</span>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Success Dialog */}
      <Dialog open={showSuccess} onOpenChange={setShowSuccess}>
        <DialogContent className="card-luxury border-[#D4AF37]/40 mx-4">
          <DialogHeader>
            <div className="mx-auto w-12 sm:w-16 h-12 sm:h-16 bg-[#D4AF37]/20 rounded-full flex items-center justify-center mb-3 sm:mb-4">
              <img src="/images/logo.png" alt="" className="h-6 sm:h-8 w-auto opacity-60" />
            </div>
            <DialogTitle className="font-cormorant text-xl sm:text-2xl text-[#F5E6C8] text-center">
              {language === 'ro' ? 'Mulțumim!' : 'Thank You!'}
            </DialogTitle>
            <DialogDescription className="font-inter text-xs sm:text-sm text-[#C9B896] text-center">
              {language === 'ro' 
                ? 'Rezervarea dvs. a fost înregistrată. Vă vom contacta în curând pentru confirmare.' 
                : 'Your reservation has been received. We will contact you soon for confirmation.'}
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>

      {/* Error Dialog */}
      <Dialog open={showError} onOpenChange={setShowError}>
        <DialogContent className="card-luxury border-red-500/40 mx-4">
          <DialogHeader>
            <DialogTitle className="font-cormorant text-xl sm:text-2xl text-[#F5E6C8] text-center">
              {language === 'ro' ? 'Eroare' : 'Error'}
            </DialogTitle>
            <DialogDescription className="font-inter text-xs sm:text-sm text-[#C9B896] text-center">
              {language === 'ro' 
                ? 'A apărut o eroare. Vă rugăm să încercați din nou sau să ne contactați telefonic.' 
                : 'An error occurred. Please try again or contact us by phone.'}
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </section>
  );
}