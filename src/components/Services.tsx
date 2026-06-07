'use client';
import { 
  FaHeart, FaGlassCheers, FaBriefcase, 
  FaUsers, FaUtensils, FaPalette, FaCalendarAlt, 
  FaStar, FaCrown, FaMagic
} from 'react-icons/fa';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

interface ServiceItem {
  icon: React.ReactNode;
  title: string;
  desc: string;
}

export default function Services() {
  const { ref, isVisible } = useScrollAnimation();

  const services: ServiceItem[] = [
    { icon: <FaHeart />, title: 'Teknede Düğün', desc: 'Hayalinizdeki düğünü Boğaz manzarasında gerçekleştirin' },
    { icon: <FaMagic />, title: 'Teknede Nişan', desc: 'Unutulmaz bir nişan töreni için özel organizasyon' },
    { icon: <FaGlassCheers />, title: 'Tekne Partileri', desc: 'Eğlence dolu parti organizasyonları' },
    { icon: <FaBriefcase />, title: 'Kurumsal Etkinlikler', desc: 'Profesyonel kurumsal organizasyonlar' },
    { icon: <FaUsers />, title: 'Şirket Toplantıları', desc: 'İş toplantıları için ideal ortam' },
    { icon: <FaUtensils />, title: 'Yemekli Turlar', desc: 'Boğaz turu eşliğinde lezzetli yemekler' },
    { icon: <FaPalette />, title: 'Kına Gecesi', desc: 'Geleneksel kına gecesi organizasyonları' },
    { icon: <FaCalendarAlt />, title: 'Doğum Günü', desc: 'Özel doğum günü kutlamaları' },
    { icon: <FaStar />, title: 'Özel Etkinlikler', desc: 'Talebinize göre şekillenen özel anlar' },
    { icon: <FaUtensils />, title: 'Lezzetli Menüler', desc: 'Usta aşçılarımızın elinden özel menüler' },
    { icon: <FaCrown />, title: 'Canlı Müzik', desc: 'Profesyonel müzisyenler eşliğinde eğlence' },
    { icon: <FaMagic />, title: 'Dekorasyon', desc: 'Temaya uygun özel dekorasyon hizmetleri' },
  ];

  return (
    <section 
      ref={ref} 
      id="hizmetler" 
      className={`py-24 bg-[#0b1528] border-t border-[#d4af37]/20 transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Üst Başlık Alanı */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl text-[#d4af37] font-serif tracking-wider drop-shadow-[0_0_15px_rgba(212,175,55,0.4)] mb-4">
            Hizmetlerimiz
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Etkinliğinizi unutulmaz kılmak için sunduğumuz profesyonel hizmetler
          </p>
        </div>

        {/* 12'li Hizmet Grid Alanı */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-24">
          {services.map((srv, idx) => (
            <div key={idx} className="relative group">
              
              {/* Kart Tasarımı */}
              <div className="bg-[#0b1528]/60 border border-[#d4af37]/10 rounded-2xl p-6 text-center shadow-xl transition-all duration-300 group-hover:-translate-y-2 group-hover:border-[#d4af37]/40 backdrop-blur-sm">
                
                {/* İkon Yuvarlağı */}
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 rounded-full bg-[#d4af37]/10 border-2 border-[#d4af37] flex items-center justify-center group-hover:scale-110 transition-transform duration-300 text-[#d4af37] text-2xl">
                    {srv.icon}
                  </div>
                </div>

                {/* Başlık Belgesi */}
                <h3 className="text-xl font-semibold text-[#d4af37] mb-2 tracking-wide">
                  {srv.title}
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  {srv.desc}
                </p>
              </div>

              {/* Kartın Altındaki İnce Altın Çizgi */}
              <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#d4af37] to-transparent"></div>
            
            </div>
          ))}
        </div>

        {/* Üstteki Güzel Kutu Bırakıldı (Alttaki kopya tamamen silindi) */}
        <section 
          className="relative py-20 px-8 rounded-3xl overflow-hidden shadow-2xl border-2 border-[#d4af37]"
          style={{ 
            background: 'linear-gradient(135deg, #0b1528 0%, #070d1a 100%)',
            boxShadow: 'rgba(201, 151, 61, 0.15) 0px 0px 60px'
          }}
        >
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#d4af37] to-transparent"></div>
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#d4af37] to-transparent"></div>
          
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              
              {/* Kaptan Resmi */}
              <div className="flex justify-center">
                <img 
                  src="https://horizons-cdn.hostinger.com/9f64e356-45d2-492c-8a0d-934f49b0ffdd/687ce630d560847a977f2b7fe607c02a.png" 
                  alt="Kaptan Organizasyon" 
                  className="w-full max-w-sm rounded-2xl" 
                  style={{ boxShadow: 'rgba(201, 151, 61, 0.3) 0px 0px 40px' }}
                  loading="lazy"
                />
              </div>

              {/* Metin Alanı ve WhatsApp Butonu */}
              <div className="text-center lg:text-left">
                
                <div 
                  className="inline-block p-6 rounded-2xl mb-8" 
                  style={{ 
                    background: 'linear-gradient(135deg, #d4af37 0%, #f4ebd0 100%)',
                    boxShadow: 'rgba(201, 151, 61, 0.3) 0px 0px 30px'
                  }}
                >
                  <p className="text-xl md:text-2xl font-bold text-[#0b1528] leading-relaxed">
                    Damak tadımıza uygun menümüzü seçtik, yatımızı da seçtik. Kaptan sizi WhatsApp'tan iletişime bekliyor.
                  </p>
                </div>

                <a 
                  href="https://wa.me/905368621629?text=Merhaba%2C%20KAPTAN%20ORGAN%C4%B0ZASYON'dan%20teklif%20almak%20istiyorum." 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="inline-flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold transition-all duration-300 rounded-xl px-8 py-7 hover:-translate-y-1 w-full lg:w-auto shadow-[0_8px_25px_-5px_rgba(37,211,102,0.5)] hover:shadow-[0_12px_30px_-5px_rgba(37,211,102,0.6)] group"
                >
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    width="24" 
                    height="24" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    className="w-7 h-7 group-hover:animate-[bounce_1s_infinite]"
                  >
                    <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"></path>
                  </svg>
                  <span className="text-lg tracking-wide">WHATSAPP'TAN TEKLİF AL</span>
                </a>

              </div>

            </div>
          </div>
        </section>

      </div>
    </section>
  );
}