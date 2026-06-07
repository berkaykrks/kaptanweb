"use client";

import { FaPhoneAlt, FaWhatsapp, FaEnvelope, FaMapMarkerAlt, FaInstagram, FaFacebookF } from 'react-icons/fa';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

export default function Contact() {
  const { ref, isVisible } = useScrollAnimation();
  // Form gönderimini şimdilik engellemek için basit bir fonksiyon
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Form başarıyla gönderildi! (Bu bir demo bildirimidir)");
  };

  return (
    <section ref={ref} id="iletisim" className={`py-24 px-6 max-w-7xl mx-auto scroll-invisible ${isVisible ? 'scroll-animate-fade-up' : ''}`}>
      {/* BAŞLIK KISMI */}
      <div className="text-center mb-16">
        <h2 className="text-5xl md:text-6xl text-[#facc15] font-[cursive] tracking-wider drop-shadow-[0_0_15px_rgba(250,204,21,0.6)] mb-4">
          İletişim
        </h2>
        <p className="text-slate-300 text-sm md:text-base border border-slate-700/50 inline-block px-6 py-2 rounded-full bg-[#111827]/50">
          Size en iyi hizmeti sunmak için buradayız. Bizimle iletişime geçin
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        
        {/* SOL TARAF: İLETİŞİM BİLGİLERİ */}
        <div className="flex flex-col gap-6">
          <div className="bg-[#111827] border border-slate-700/50 rounded-2xl p-8 shadow-2xl flex-grow">
            <h3 className="text-[#facc15] text-xl font-bold tracking-wider mb-8 uppercase border-b border-slate-700 pb-4">
              İLETİŞİM BİLGİLERİ
            </h3>

            <div className="space-y-6">
              {/* Telefon */}
              <div className="flex items-center gap-5 p-4 rounded-xl bg-[#1f2937]/30 hover:bg-[#1f2937] transition-colors border border-transparent hover:border-slate-700">
                <div className="border border-[#facc15]/40 rounded-full p-4 text-[#facc15]">
                  <FaPhoneAlt className="text-xl" />
                </div>
                <div>
                  <p className="text-slate-400 text-sm mb-1">Telefon</p>
                  <a href="tel:+905368621629" className="text-slate-200 font-semibold hover:text-[#facc15] transition-colors">+90 536 862 16 29</a>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="flex items-center gap-5 p-4 rounded-xl bg-[#1f2937]/30 hover:bg-[#1f2937] transition-colors border border-transparent hover:border-slate-700">
                <div className="border border-[#facc15]/40 rounded-full p-4 text-[#facc15]">
                  <FaWhatsapp className="text-xl" />
                </div>
                <div>
                  <p className="text-slate-400 text-sm mb-1">WhatsApp</p>
                  <a href="https://wa.me/905368621629" target="_blank" rel="noopener noreferrer" className="text-slate-200 font-semibold hover:text-[#facc15] transition-colors">Hemen Mesaj Gönder</a>
                </div>
              </div>

              {/* E-posta */}
              <div className="flex items-center gap-5 p-4 rounded-xl bg-[#1f2937]/30 hover:bg-[#1f2937] transition-colors border border-transparent hover:border-slate-700">
                <div className="border border-[#facc15]/40 rounded-full p-4 text-[#facc15]">
                  <FaEnvelope className="text-xl" />
                </div>
                <div>
                  <p className="text-slate-400 text-sm mb-1">E-posta</p>
                  <a href="mailto:info@kaptanorganizasyon.com" className="text-slate-200 font-semibold hover:text-[#facc15] transition-colors">info@kaptanorganizasyon.com</a>
                </div>
              </div>

              {/* Adres */}
              <div className="flex items-center gap-5 p-4 rounded-xl bg-[#1f2937]/30 hover:bg-[#1f2937] transition-colors border border-transparent hover:border-slate-700">
                <div className="border border-[#facc15]/40 rounded-full p-4 text-[#facc15]">
                  <FaMapMarkerAlt className="text-xl" />
                </div>
                <div>
                  <p className="text-slate-400 text-sm mb-1">Adres</p>
                  <p className="text-slate-200 font-semibold">İstanbul, Türkiye</p>
                </div>
              </div>
            </div>

            {/* Sosyal Medya */}
            <div className="mt-8 pt-6 border-t border-slate-700">
              <p className="text-slate-400 text-sm mb-4">Sosyal Medya</p>
              <div className="flex gap-4">
                <a href="#" className="border border-[#facc15]/40 text-[#facc15] p-3 rounded-full hover:bg-[#facc15] hover:text-[#111827] transition-all">
                  <FaInstagram className="text-lg" />
                </a>
                <a href="#" className="border border-[#facc15]/40 text-[#facc15] p-3 rounded-full hover:bg-[#facc15] hover:text-[#111827] transition-all">
                  <FaFacebookF className="text-lg" />
                </a>
              </div>
            </div>
          </div>

          {/* WhatsApp Teklif Butonu */}
          <a 
            href="https://wa.me/905368621629" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-3 bg-[#25D366] text-white py-4 rounded-xl font-bold text-lg hover:bg-green-500 transition-colors shadow-lg"
          >
            <FaWhatsapp className="text-2xl" />
            WHATSAPP'TAN TEKLİF AL
          </a>
        </div>

        {/* SAĞ TARAF: FORM (BİZE ULAŞIN) */}
        <div className="bg-[#111827] border border-slate-700/50 rounded-2xl p-8 shadow-2xl">
          <h3 className="text-[#facc15] text-xl font-bold tracking-wider mb-8 uppercase border-b border-slate-700 pb-4">
            BİZE ULAŞIN
          </h3>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-slate-300 text-sm mb-2">Ad Soyad *</label>
              <input 
                type="text" 
                required
                placeholder="Adınız ve soyadınız" 
                className="w-full bg-[#1f2937] border border-slate-600 rounded-lg px-4 py-3 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-[#facc15] focus:ring-1 focus:ring-[#facc15] transition-all"
              />
            </div>

            <div>
              <label className="block text-slate-300 text-sm mb-2">Telefon *</label>
              <input 
                type="tel" 
                required
                placeholder="0555 123 45 67" 
                className="w-full bg-[#1f2937] border border-slate-600 rounded-lg px-4 py-3 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-[#facc15] focus:ring-1 focus:ring-[#facc15] transition-all"
              />
            </div>

            <div>
              <label className="block text-slate-300 text-sm mb-2">Etkinlik Tarihi *</label>
              <input 
                type="date" 
                required
                className="w-full bg-[#1f2937] border border-slate-600 rounded-lg px-4 py-3 text-slate-200 focus:outline-none focus:border-[#facc15] focus:ring-1 focus:ring-[#facc15] transition-all [color-scheme:dark]"
              />
            </div>

            <div>
              <label className="block text-slate-300 text-sm mb-2">Kişi Sayısı *</label>
              <input 
                type="text" 
                required
                placeholder="Kaç kişi olacaksınız?" 
                className="w-full bg-[#1f2937] border border-slate-600 rounded-lg px-4 py-3 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-[#facc15] focus:ring-1 focus:ring-[#facc15] transition-all"
              />
            </div>

            <div>
              <label className="block text-slate-300 text-sm mb-2">Mesaj</label>
              <textarea 
                rows={4}
                placeholder="Etkinliğiniz hakkında detaylar..." 
                className="w-full bg-[#1f2937] border border-slate-600 rounded-lg px-4 py-3 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-[#facc15] focus:ring-1 focus:ring-[#facc15] transition-all resize-none"
              ></textarea>
            </div>

            <button 
              type="submit" 
              className="w-full bg-[#facc15] hover:bg-yellow-300 text-[#111827] font-bold py-4 rounded-lg transition-colors mt-4"
            >
              Gönder
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}