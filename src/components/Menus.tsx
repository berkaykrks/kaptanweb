'use client';
import { FaAnchor } from 'react-icons/fa';
import { GiShipWheel } from 'react-icons/gi';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

export default function Menus() {
  const { ref, isVisible } = useScrollAnimation();
  const menuler = [
    {
      isim: 'KAHVALTI\nMENÜSÜ',
      icerik: ['Beyaz Peynir', 'Kaşar Peyniri', 'Zeytin Çeşitleri', 'Domates & Salatalık', 'Bal, Tereyağı & Reçel', 'Simit & Ekmek', 'Sigara Böreği', 'Haşlanmış Yumurta', 'Çay', 'Kahve']
    },
    {
      isim: 'KOKTEYL\nMENÜ 1',
      icerik: ['Cips & Çerez İkramı', 'Dilimlenmiş Havuç & Salatalık', 'Peynir Çeşitleri', 'Sigara Böreği', 'Limitsiz Soft İçecekler']
    },
    {
      isim: 'KOKTEYL\nMENÜ 2',
      icerik: ['Cips & Çerez İkramı', 'Dilimlenmiş Havuç & Salatalık', 'Peynir Çeşitleri', 'Kanepe Çeşitleri', 'Sigara Böreği', 'Çıtır Tavuk Atıştırmalıkları', 'Soğan Halkası', 'Mevsim Meyveleri', 'Limitsiz Soft İçecekler']
    },
    {
      isim: 'EKONOMİK\nMENÜ',
      icerik: ['Tavuk Izgara', 'Pilav', 'Patates Kızartması', 'Salata Tabağı', 'Limitsiz Soft İçecekler']
    },
    {
      isim: 'YEMEKLİ\nMENÜ 1',
      icerik: ['GİRİŞ KOKTEYLİ', 'Cips & Çerez', 'Dilimlenmiş Havuç & Salatalık', 'Sigara Böreği', 'Patates Kızartması', 'Salata Tabağı', 'Izgara Çupra', 'Tereyağlı Karides', 'Mevsim Meyveleri', 'Limitsiz Soft İçecekler']
    },
    {
      isim: 'YEMEKLİ\nMENÜ 2',
      icerik: ['GİRİŞ KOKTEYLİ', 'Cips & Çerez', 'Dilimlenmiş Havuç & Salatalık', 'Sigara Böreği', 'Salata Tabağı', 'Karışık Izgara', 'Mevsim Meyveleri', 'Limitsiz Soft İçecekler']
    },
    {
      isim: 'ALKOLLÜ\nMENÜ',
      icerik: ['Cips & Çerez İkramı', 'Dilimlenmiş Havuç & Salatalık', 'Peynir Çeşitleri', 'Kanepe Çeşitleri', 'Sigara Böreği', 'Mevsim Meyveleri', 'Rakı (Limitli Servis)', 'Bira (Limitli Servis)', 'Şarap (Limitli Servis)', 'Limitsiz Soft İçecekler']
    },
    {
      isim: 'VIP ALKOLLÜ\nMENÜ',
      icerik: ['Cips & Çerez İkramı', 'Dilimlenmiş Havuç & Salatalık', 'Peynir Çeşitleri', 'Premium (Kokteyl Çeşitleri)', 'Özel Kanepe Çeşitleri', 'Sigara Böreği', 'Soğan Halkası', 'Mevsim Meyve Tabağı', 'Viski', 'Votka', 'Bacardi', 'Tekila', 'Şarap', 'Bira', 'Limitsiz Soft İçecekler']
    }
  ];

  return (
    <section ref={ref} id="menuler" className={`py-24 px-6 max-w-[95rem] mx-auto scroll-invisible ${isVisible ? 'scroll-animate-fade-up' : ''}`}>
      <div className="text-center mb-16">
        <h2 className="text-5xl md:text-6xl text-[#facc15] font-[cursive] tracking-wider drop-shadow-[0_0_15px_rgba(250,204,21,0.6)] mb-4">
          Lezzetli Menüler
        </h2>
        <p className="text-slate-300 text-sm md:text-base">Damak tadınıza uygun özenle hazırlanmış menü seçeneklerimiz</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {menuler.map((menu, idx) => (
          <div 
            key={idx} 
            // Parşömen kâğıdı rengi, gölgeler ve dış altın çerçeve
            className="relative bg-[#e6d8c3] text-[#1a2b4c] rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.5)] p-1.5 transition-transform hover:-translate-y-2 duration-300"
          >
            {/* İç ince çerçeve ve içerik alanı */}
            <div className="border border-[#b89b5c]/60 rounded-lg h-full p-6 flex flex-col relative overflow-hidden">
              
              {/* Opsiyonel: Eğer kartların altına o köprü/deniz silüeti resmini koymak istersen, 
                  public klasörüne 'menu-bg.png' adında transparan bir resim atıp aşağıdaki satırı aktif edebilirsin. */}
              {/* <div className="absolute bottom-0 left-0 w-full h-32 bg-[url('/menu-bg.png')] bg-cover bg-bottom opacity-30 pointer-events-none"></div> */}

              {/* KART BAŞLIĞI (İkonlar ve Yazı) */}
              <div className="flex items-center justify-between mb-4 relative z-10">
                <FaAnchor className="text-3xl text-[#1a2b4c]" />
                <h3 className="text-center font-bold text-lg md:text-xl text-[#1a2b4c] tracking-widest whitespace-pre-line leading-tight flex-1 px-2">
                  {menu.isim}
                </h3>
                <GiShipWheel className="text-4xl text-[#b89b5c]" />
              </div>

              {/* Altın Ayraç Çizgisi */}
              <div className="flex items-center justify-center gap-2 mb-6 relative z-10">
                <div className="h-[1px] w-12 bg-[#b89b5c]"></div>
                <div className="w-1.5 h-1.5 rounded-full bg-[#b89b5c]"></div>
                <div className="h-[1px] w-12 bg-[#b89b5c]"></div>
              </div>

              {/* MENÜ İÇERİĞİ (Maddeler) */}
              <ul className="text-[13px] md:text-[14px] space-y-2.5 font-semibold flex-grow relative z-10">
                {menu.icerik.map((madde, i) => (
                  <li key={i} className="flex items-start gap-3">
                    {/* Resimdeki küçük yemek ikonları yerine sade ve şık bir stil kullandık */}
                    <span className="text-[#b89b5c] mt-1 flex-shrink-0">
                      <FaAnchor className="text-[10px]" />
                    </span> 
                    <span className="leading-snug">{madde}</span>
                  </li>
                ))}
              </ul>

              {/* KARTIN EN ALTINDAKİ ÇAPA */}
              <div className="mt-8 flex justify-center relative z-10">
                <FaAnchor className="text-xl text-[#b89b5c]" />
              </div>
              
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}