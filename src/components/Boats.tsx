'use client';
import { FaAnchor, FaUsers, FaCheck } from 'react-icons/fa';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

interface Boat {
  id: number;
  name: string;
  image: string;
  capacity: number;
  features: string[];
}

const boats: Boat[] = [
  {
    id: 1,
    name: 'Deniz Yıldızı',
    image: 'https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?auto=format&fit=crop&q=75&w=600',
    capacity: 25,
    features: [
      'Geniş güverte',
      'Ses sistemi',
      'Kapalı salon',
      'Açık büfe imkanı'
    ]
  },
  {
    id: 2,
    name: 'Boğaz İncisi',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=75&w=600',
    capacity: 30,
    features: [
      'Panoramik manzara',
      'Modern iç tasarım',
      'DJ kabini',
      'Bar alanı'
    ]
  },
  {
    id: 3,
    name: 'Mavi Rüya',
    image: 'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?auto=format&fit=crop&q=75&w=600',
    capacity: 20,
    features: [
      'Romantik atmosfer',
      'Özel aydınlatma',
      'Lüks oturma grupları',
      'Profesyonel servis'
    ]
  },
  {
    id: 4,
    name: 'Altın Yelken',
    image: 'https://images.unsplash.com/photo-1605281317010-fe5ffe798166?auto=format&fit=crop&q=75&w=600',
    capacity: 35,
    features: [
      'Geniş kapasite',
      'İki katlı güverte',
      'VIP kabin',
      'Profesyonel mutfak'
    ]
  }
];

export default function Boats() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section 
      ref={ref} 
      id="tekneler" 
      className={`py-20 px-6 max-w-7xl mx-auto scroll-invisible transition-all duration-700 ${isVisible ? 'scroll-animate-fade-up' : ''}`}
    >
      {/* Başlık Alanı */}
      <div className="text-center mb-16">
        <h2 className="text-5xl md:text-6xl text-[#d4af37] font-serif tracking-wider drop-shadow-[0_0_15px_rgba(212,175,55,0.4)] mb-4">
          Teknelerimiz
        </h2>
        <p className="text-slate-300 text-sm md:text-base max-w-2xl mx-auto">
          İstanbul Boğazı'nın eşsiz manzarasında unutulmaz anlar yaşamak için lüks ve konforlu teknelerimizi keşfedin.
        </p>
      </div>

      {/* Tekne Kartları Grid Yapısı */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {boats.map((boat) => (
          <div 
            key={boat.id} 
            className="bg-[#0b1528]/40 border border-[#d4af37]/20 backdrop-blur-sm rounded-2xl overflow-hidden shadow-2xl flex flex-col group hover:border-[#d4af37]/50 transition-all duration-300"
          >
            {/* Tekne Görsel Alanı */}
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0b1528]">
              <img 
                src={boat.image} 
                alt={boat.name} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                loading="lazy"
              />
              {/* Kapasite Rozeti */}
              <div className="absolute top-4 right-4 bg-[#0b1528]/90 text-[#d4af37] border border-[#d4af37]/30 backdrop-blur-sm px-4 py-1.5 rounded-full text-xs font-bold flex items-center gap-2 shadow-lg">
                <FaUsers className="text-sm" />
                <span>{boat.capacity} Kişilik</span>
              </div>
            </div>

            {/* Tekne Bilgileri (Kart İçeriği) */}
            <div className="p-6 flex flex-col flex-grow justify-between">
              <div>
                {/* Tekne İsmi */}
                <div className="flex items-center gap-3 mb-4">
                  <FaAnchor className="text-[#d4af37] text-xl shrink-0" />
                  <h3 className="text-2xl text-white font-bold tracking-wide group-hover:text-[#d4af37] transition-colors duration-300">
                    {boat.name}
                  </h3>
                </div>

                {/* Özellikler Listesi */}
                <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 mt-2">
                  {boat.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2.5 text-gray-300 text-sm">
                      <FaCheck className="text-[#d4af37] text-xs shrink-0" />
                      <span className="truncate">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}