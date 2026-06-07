'use client';
import { useState } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

// Unsplash resimlerini parametrelerle optimize ettik:
// auto=format (en hafif webp/avif formatına çevirir)
// q=75 (kaliteyi bozmadan sıkıştırır)
// w=... (sadece ekranda kapladığı genişlik kadar piksel ister)
const photos = [
  'https://images.unsplash.com/photo-1585719238658-8a97633ee965?auto=format&fit=crop&q=75',
  'https://images.unsplash.com/photo-1562281302-809108fd533c?auto=format&fit=crop&q=75',
  'https://images.unsplash.com/photo-1696765902231-dc5417b07351?auto=format&fit=crop&q=75',
  'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?auto=format&fit=crop&q=75',
  'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=75',
  'https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?auto=format&fit=crop&q=75',
  'https://images.unsplash.com/photo-1605281317010-fe5ffe798166?auto=format&fit=crop&q=75',
  'https://images.unsplash.com/photo-1482905152566-6b2de0c302c2?auto=format&fit=crop&q=75'
];

export default function Gallery() {
  const { ref, isVisible } = useScrollAnimation();
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prevIndex) => (prevIndex === 0 ? photos.length - 1 : prevIndex - 1));
  };

  const handleNext = () => {
    setActiveIndex((prevIndex) => (prevIndex === photos.length - 1 ? 0 : prevIndex + 1));
  };

  return (
    <section ref={ref} id="galeri" className={`py-20 px-6 max-w-7xl mx-auto scroll-invisible transition-all duration-700 ${isVisible ? 'scroll-animate-fade-up' : ''}`}>
      <div className="text-center mb-12">
        <h2 className="text-5xl md:text-6xl text-[#d4af37] font-serif tracking-wider drop-shadow-[0_0_15px_rgba(212,175,55,0.4)] mb-4">
          Galeri
        </h2>
        <p className="text-slate-300 text-sm md:text-base mb-8">Organizasyonlarımızdan unutulmaz anlar</p>
      </div>

      <div className="bg-[#0b1528]/40 p-4 rounded-3xl border border-[#d4af37]/20 backdrop-blur-sm">
        
        {/* Ana Büyük Resim Kutusu */}
        <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden mb-4 group shadow-2xl content-visibility-auto">
          <img 
            src={`${photos[activeIndex]}&w=1200`} // Büyük resim için max 1200px genişlik yeterli
            alt={`Kaptan Organizasyon Galeri ${activeIndex + 1}`} 
            className="w-full h-full object-cover bg-[#0b1528]"
            loading="eager" // Ana resim hızlı yüklensin
          />
          
          {/* Sol Ok */}
          <button 
            onClick={handlePrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-[#d4af37] text-[#0b1528] p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110 shadow-lg z-10"
            aria-label="Önceki görsel"
          >
            <FaChevronLeft className="text-sm md:text-base" />
          </button>
          
          {/* Sağ Ok */}
          <button 
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-[#d4af37] text-[#0b1528] p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110 shadow-lg z-10"
            aria-label="Sonraki görsel"
          >
            <FaChevronRight className="text-sm md:text-base" />
          </button>
        </div>

        {/* Küçük Resimler (Thumbnails) */}
        <div className="grid grid-cols-4 md:grid-cols-8 gap-2">
          {photos.map((url, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`aspect-square w-full overflow-hidden rounded-xl border-2 transition-all duration-200 ${
                activeIndex === index 
                  ? 'border-[#d4af37] scale-[0.98] opacity-100 ring-2 ring-[#d4af37]/30' 
                  : 'border-transparent opacity-60 hover:opacity-100'
              }`}
            >
              <img 
                src={`${url}&w=150&h=150`} // Küçük resimler için sadece 150x150px istiyoruz!
                alt={`Küçük Resim ${index + 1}`} 
                className="w-full h-full object-cover " 
                loading="lazy" // Sayfa ilk açıldığında kasmasın diye lazy-load yaptık
              />
            </button>
          ))}
        </div>

      </div>
    </section>
  );
}