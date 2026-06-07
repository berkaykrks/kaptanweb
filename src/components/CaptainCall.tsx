'use client';
import { FaWhatsapp } from 'react-icons/fa';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

export default function CaptainCall() {
  const { ref, isVisible } = useScrollAnimation();
  return (
    <section ref={ref} className={`py-12 px-6 max-w-5xl mx-auto scroll-invisible ${isVisible ? 'scroll-animate-fade-up' : ''}`}>
      {/* 
        Dış Çerçeve: Tasarımdaki ince sarı çerçeveyi modern bir glow (parlama) efektiyle birleştirdik.
      */}
      <div className="bg-[#0f172a] border border-[#facc15]/50 rounded-[2rem] p-8 md:p-12 shadow-[0_0_30px_rgba(250,204,21,0.1)] flex flex-col md:flex-row items-center justify-between gap-10 relative overflow-hidden group hover:shadow-[0_0_40px_rgba(250,204,21,0.2)] transition-shadow duration-500">
        
        {/* Arka plan için çok hafif, merkeze vuran bir sarı ışık efekti */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#facc15]/5 to-transparent pointer-events-none"></div>

        {/* SOL TARAF: Müşterinin Görseli */}
        <div className="w-full md:w-[45%] flex justify-center relative z-10">
          <img 
            src="/kaptan-cagrisi.png" // Orijinal resmi public klasörüne bu isimle kaydedebilirsin
            alt="Kaptan İletişim Çağrısı" 
            className="w-full max-w-sm object-contain drop-shadow-2xl group-hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* SAĞ TARAF: Konuşma Balonu ve Buton */}
        <div className="w-full md:w-[55%] flex flex-col items-center md:items-start relative z-10">
          
          {/* Tasarımdaki Sarı Metin Kutusu (Konuşma balonu şekline getirildi) */}
          <div className="bg-[#facc15] text-[#050b14] rounded-2xl p-6 md:p-8 shadow-xl mb-8 relative w-full">
            {/* Sola bakan üçgen (Masaüstü için balon oku) */}
            <div className="absolute -left-4 top-1/2 -translate-y-1/2 w-0 h-0 border-y-[15px] border-y-transparent border-r-[20px] border-r-[#facc15] hidden md:block drop-shadow-[-2px_0_2px_rgba(0,0,0,0.1)]"></div>
            {/* Yukarı bakan üçgen (Mobil için balon oku) */}
            <div className="absolute left-1/2 -top-4 -translate-x-1/2 w-0 h-0 border-x-[15px] border-x-transparent border-b-[20px] border-b-[#facc15] md:hidden"></div>

            <p className="text-xl md:text-2xl font-semibold leading-relaxed text-center md:text-left tracking-wide">
              "Damak tadımıza uygun menümüzü seçtik, yatımızı da seçtik. Kaptan sizi WhatsApp'tan iletişime bekliyor."
            </p>
          </div>

          {/* Yeşil WhatsApp Butonu */}
          <a 
            href="https://wa.me/905368621629" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-full md:w-auto flex justify-center items-center gap-3 bg-[#25D366] text-white px-10 py-4 rounded-xl text-lg font-bold hover:bg-[#1ebd57] transition-all shadow-[0_0_20px_rgba(37,211,102,0.3)] hover:shadow-[0_0_30px_rgba(37,211,102,0.6)] hover:-translate-y-1"
          >
            <FaWhatsapp className="text-3xl" />
            WHATSAPP'TAN TEKLİF AL
          </a>
        </div>

      </div>
    </section>
  );
}