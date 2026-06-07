import { FaWhatsapp, FaInstagram, FaEnvelope, FaPhoneAlt, FaAnchor, FaMapMarkerAlt } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer id="iletisim" className="bg-[#0b1528] border-t-2 border-[#d4af37] text-white font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Ana Grid Alanı */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-12">
          
          {/* 1. Sütun: Logolar ve Açıklama */}
          <div className="flex flex-col h-full justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <FaAnchor className="w-8 h-8 text-[#d4af37]" />
                <div>
                  <span className="text-xl font-bold text-[#d4af37] block leading-tight tracking-wide">
                    KAPTAN ORGANİZASYON
                  </span>
                  <span className="text-xs text-gray-400 tracking-wider font-semibold">
                    YAT VE TEKNE KİRALAMA
                  </span>
                </div>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed mb-6">
                İstanbul Boğazı'nda unutulmaz anlar yaşatmak için buradayız. 
                Yatlarımız ve teknelerimizle özel günlerinizi daha da özel kılıyoruz.
              </p>
            </div>
            
            {/* Lokasyon Bilgisi */}
            <div className="flex items-center gap-2 text-gray-300 text-sm mt-4 lg:mt-auto">
              <FaMapMarkerAlt className="w-5 h-5 text-[#d4af37] shrink-0" />
              <span>İstanbul, Türkiye</span>
            </div>
          </div>

          {/* 2. Sütun: Hızlı Bağlantılar */}
          <div className="flex flex-col h-full lg:pl-12">
            <span className="text-lg font-semibold text-[#d4af37] block mb-6 tracking-wide uppercase">
              Hızlı Bağlantılar
            </span>
            <nav className="space-y-4">
              {['Tekneler', 'Yatlar', 'Menüler', 'Hizmetler', 'İletişim'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace('ü', 'u').replace('ı', 'i')}`}
                  className="block text-gray-300 hover:text-[#d4af37] transition-colors duration-200 text-sm font-medium"
                >
                  {item}
                </a>
              ))}
            </nav>
          </div>

          {/* 3. Sütun: Bize Ulaşın Kartı */}
          <div className="flex flex-col h-full">
            <div className="bg-[#f4ebd0] p-6 sm:p-8 rounded-2xl border-2 border-[#d4af37]/40 shadow-xl relative overflow-hidden h-full flex flex-col justify-between">
              
              {/* Arka plandaki şeffaf çapa simgesi */}
              <div className="absolute top-4 right-4 opacity-5 pointer-events-none">
                <FaAnchor className="w-24 h-24 text-[#0b1528]" />
              </div>

              {/* İletişim Bilgileri */}
              <div className="relative z-10">
                <span className="text-xl font-bold text-[#0b1528] block mb-6 uppercase tracking-wide">
                  Bize Ulaşın
                </span>
                
                <div className="flex flex-col gap-4 w-full">
                  {/* Telefon */}
                  <a href="tel:+905368621629" className="group flex items-center gap-4 w-fit transition-colors duration-300">
                    <div className="w-10 h-10 shrink-0 rounded-full bg-[#d4af37]/10 border-2 border-[#d4af37]/30 flex items-center justify-center group-hover:bg-[#d4af37]/20 group-hover:border-[#d4af37] transition-all duration-300">
                      <FaPhoneAlt className="text-[#d4af37] text-sm" />
                    </div>
                    <span className="text-[#0b1528] group-hover:text-[#d4af37] transition-colors duration-300 text-base font-semibold">
                      +90 536 862 16 29
                    </span>
                  </a>

                  {/* E-posta (Güncellendi) */}
                  <a href="mailto:oceanbluee_@hotmail.com" className="group flex items-center gap-4 w-fit transition-colors duration-300">
                    <div className="w-10 h-10 shrink-0 rounded-full bg-[#d4af37]/10 border-2 border-[#d4af37]/30 flex items-center justify-center group-hover:bg-[#d4af37]/20 group-hover:border-[#d4af37] transition-all duration-300">
                      <FaEnvelope className="text-[#d4af37] text-sm" />
                    </div>
                    <span className="text-[#0b1528] group-hover:text-[#d4af37] transition-colors duration-300 text-base font-semibold break-all">
                      oceanbluee_@hotmail.com
                    </span>
                  </a>

                  {/* Instagram */}
                  <a href="https://www.instagram.com/KAPTAN_ORGANIZASYON" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 w-fit transition-colors duration-300">
                    <div className="w-10 h-10 shrink-0 rounded-full bg-[#d4af37]/10 border-2 border-[#d4af37]/30 flex items-center justify-center group-hover:bg-[#d4af37]/20 group-hover:border-[#d4af37] transition-all duration-300">
                      <FaInstagram className="text-[#d4af37] text-sm" />
                    </div>
                    <span className="text-[#0b1528] group-hover:text-[#d4af37] transition-colors duration-300 text-base font-semibold">
                      @KAPTAN_ORGANIZASYON
                    </span>
                  </a>
                </div>
              </div>

              {/* Büyük Yeşil WhatsApp Butonu */}
              <div className="relative z-10 mt-8">
                <a 
                  href="https://wa.me/905368621629?text=Merhaba%2C%20KAPTAN%20ORGAN%C4%B0ZASYON'dan%20teklif%20almak%20istiyorum." 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-full h-14 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold transition-all duration-300 rounded-xl shadow-[0_8px_20px_-5px_rgba(37,211,102,0.4)] hover:shadow-[0_12px_25px_-5px_rgba(37,211,102,0.6)] flex items-center justify-center gap-3 group tracking-wide text-md"
                >
                  <FaWhatsapp className="w-6 h-6" />
                  <span>WHATSAPP'TAN TEKLİF AL</span>
                </a>
              </div>

            </div>
          </div>

        </div>

        {/* Alt Çizgi Geçişi */}
        <div className="h-px bg-gradient-to-r from-transparent via-[#d4af37] to-transparent mb-8"></div>

        {/* Telif Hakkı ve Sözleşmeler */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-gray-400 text-sm">
          <p>© {new Date().getFullYear()} Kaptan Organizasyon. Tüm hakları sablıdır.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-[#d4af37] transition-colors duration-200">Gizlilik Politikası</a>
            <a href="#" className="hover:text-[#d4af37] transition-colors duration-200">Kullanım Şartları</a>
          </div>
        </div>

      </div>
    </footer>
  );
}