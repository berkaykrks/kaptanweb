'use client';
import { FaStar, FaUsers, FaCheck, FaCalendarAlt } from 'react-icons/fa';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

interface Yacht {
  id: number;
  name: string;
  image: string;
  images: string[];
  capacity: number;
  features: string[];
  eventTypes: string;
}

const yachts: Yacht[] = [
  {
    id: 1,
    name: 'Kraliyet Yatı',
    image: 'https://images.unsplash.com/photo-1585719238658-8a97633ee965?auto=format&fit=crop&q=75&w=500',
    images: [
      'https://horizons-cdn.hostinger.com/9f64e356-45d2-492c-8a0d-934f49b0ffdd/e9aaf7160ab512faf8a379b3c0a08f05.jpg?auto=format&fit=crop&q=75&w=400',
      'https://horizons-cdn.hostinger.com/9f64e356-45d2-492c-8a0d-934f49b0ffdd/138a4c8a87bb0ef879e2b7bf094437c9.jpg?auto=format&fit=crop&q=75&w=400',
      'https://horizons-cdn.hostinger.com/9f64e356-45d2-492c-8a0d-934f49b0ffdd/3bf8f4c344d400d3271d6414071831f6.png?auto=format&fit=crop&q=75&w=400'
    ],
    capacity: 50,
    features: ['VIP Kabin', 'Jacuzzi', 'Helipad', 'Profesyonel Mutfak', 'Bar'],
    eventTypes: 'Düğün, Kurumsal Etkinlik, VIP Parti'
  },
  {
    id: 2,
    name: 'Lüks Deniz',
    image: 'https://images.unsplash.com/photo-1562281302-809108fd533c?auto=format&fit=crop&q=75&w=500',
    images: [
      'https://horizons-cdn.hostinger.com/9f64e356-45d2-492c-8a0d-934f49b0ffdd/493d4ce9896c1f3377d7f0bf33f4fb2b.jpg?auto=format&fit=crop&q=75&w=400',
      'https://horizons-cdn.hostinger.com/9f64e356-45d2-492c-8a0d-934f49b0ffdd/b9601e019130ac6af566a113f4f605ca.jpg?auto=format&fit=crop&q=75&w=400',
      'https://horizons-cdn.hostinger.com/9f64e356-45d2-492c-8a0d-934f49b0ffdd/b51142982d735c32e267f80bdf508a41.jpg?auto=format&fit=crop&q=75&w=400'
    ],
    capacity: 40,
    features: ['Panoramik Salon', 'DJ Kabini', 'Dış Güverte', 'Modern Tasarım'],
    eventTypes: 'Nişan, Doğum Günü, Özel Parti'
  },
  {
    id: 3,
    name: 'Boğaz Prensi',
    image: 'https://images.unsplash.com/photo-1696765902231-dc5417b07351?auto=format&fit=crop&q=75&w=500',
    images: [
      'https://horizons-cdn.hostinger.com/9f64e356-45d2-492c-8a0d-934f49b0ffdd/8eaf7c2eae29dfd65a27810326384736.jpg?auto=format&fit=crop&q=75&w=400',
      'https://horizons-cdn.hostinger.com/9f64e356-45d2-492c-8a0d-934f49b0ffdd/4a0149ccde04d70b168afb649c415aca.jpg?auto=format&fit=crop&q=75&w=400',
      'https://horizons-cdn.hostinger.com/9f64e356-45d2-492c-8a0d-934f49b0ffdd/b94c885f2dc6fcd4a85b2e609b060de7.png?auto=format&fit=crop&q=75&w=400'
    ],
    capacity: 60,
    features: ['Geniş Güverte', 'Lüks İç Mekan', 'Profesyonel Ses', 'Aydınlatma'],
    eventTypes: 'Düğün, Kurumsal Toplantı, Gala'
  },
  {
    id: 4,
    name: 'Altın Dalga',
    image: 'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?auto=format&fit=crop&q=75&w=500',
    images: [
      'https://horizons-cdn.hostinger.com/9f64e356-45d2-492c-8a0d-934f49b0ffdd/c986f38d43a55fc8ccf494b6c2ce31b0.jpg?auto=format&fit=crop&q=75&w=400',
      'https://horizons-cdn.hostinger.com/9f64e356-45d2-492c-8a0d-934f49b0ffdd/f0e55b8489e4ae777c8f4bdc3498657f.jpg?auto=format&fit=crop&q=75&w=400',
      'https://horizons-cdn.hostinger.com/9f64e356-45d2-492c-8a0d-934f49b0ffdd/31663a02df8240a682cda52e4d1f40ed.jpg?auto=format&fit=crop&q=75&w=400'
    ],
    capacity: 35,
    features: ['Romantik Atmosfer', 'Özel Dekorasyon', 'Canlı Müzik'],
    eventTypes: 'Evlilik Teklifi, Romantik Yemek'
  },
  {
    id: 5,
    name: 'Deniz Sarayı',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=75&w=500',
    images: [
      'https://horizons-cdn.hostinger.com/9f64e356-45d2-492c-8a0d-934f49b0ffdd/1ab2e780efef6c90ccd390d0a4b80bc2.jpg?auto=format&fit=crop&q=75&w=400',
      'https://horizons-cdn.hostinger.com/9f64e356-45d2-492c-8a0d-934f49b0ffdd/4795078924912037e2714155145026b7.jpg?auto=format&fit=crop&q=75&w=400',
      'https://horizons-cdn.hostinger.com/9f64e356-45d2-492c-8a0d-934f49b0ffdd/26a2f77958cb368a02476a3cc5bc8ea6.png?auto=format&fit=crop&q=75&w=400'
    ],
    capacity: 70,
    features: ['İki Katlı', 'VIP Bölümler', 'Profesyonel Ekip', 'Premium Hizmet'],
    eventTypes: 'Büyük Düğün, Kurumsal Etkinlik, Festival'
  }
];

export default function Yachts() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section 
      ref={ref} 
      id="yatlar" 
      className={`py-20 px-6 max-w-7xl mx-auto scroll-invisible transition-all duration-700 ${isVisible ? 'scroll-animate-fade-up' : ''}`}
    >
      {/* Üst Başlık */}
      <div className="text-center mb-16">
        <h2 className="text-5xl md:text-6xl text-[#d4af37] font-serif tracking-wider drop-shadow-[0_0_15px_rgba(212,175,55,0.4)] mb-4">
          Lüks Yatlarımız
        </h2>
        <p className="text-slate-300 text-sm md:text-base max-w-2xl mx-auto">
          Premium organizasyonlarınız ve özel davetleriniz için kusursuz konfor sunan lüks yat davet filomuz.
        </p>
      </div>

      {/* Grid Kart Listesi */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {yachts.map((yacht) => (
          <div 
            key={yacht.id} 
            className="bg-[#0b1528]/40 border border-[#d4af37]/20 backdrop-blur-sm rounded-2xl p-5 shadow-2xl flex flex-col justify-between group hover:border-[#d4af37]/50 transition-all duration-300"
          >
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="border border-[#d4af37]/40 rounded-full p-2.5 text-[#d4af37]">
                  <FaStar className="text-lg" />
                </div>
                <h3 className="text-2xl text-white font-bold tracking-wide group-hover:text-[#d4af37] transition-colors duration-300">
                  {yacht.name}
                </h3>
              </div>

              {/* Üçlü Dikey Resimler (Tıklama Özelliği Kaldırıldı) */}
              <div className="grid grid-cols-3 gap-2.5 mb-5">
                {yacht.images.slice(0, 3).map((imgUrl, index) => (
                  <div 
                    key={index} 
                    className="w-full aspect-[9/16] overflow-hidden rounded-xl bg-[#0b1528] relative"
                  >
                    <img 
                      src={imgUrl} 
                      alt={`${yacht.name} - Görsel ${index + 1}`} 
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>

              {/* Detay Bilgileri */}
              <div className="space-y-4 border-t border-[#d4af37]/10 pt-4">
                <div className="flex items-center gap-2.5 text-gray-300 text-sm">
                  <FaUsers className="text-[#d4af37] text-base shrink-0" />
                  <span className="font-medium">Kapasite:</span>
                  <span className="text-white font-semibold">{yacht.capacity} Kişilik</span>
                </div>

                <div className="flex items-start gap-2.5 text-gray-300 text-sm">
                  <FaCalendarAlt className="text-[#d4af37] text-base mt-0.5 shrink-0" />
                  <div className="leading-tight">
                    <span className="font-medium">Etkinlikler:</span>{' '}
                    <span className="text-gray-400 text-xs font-medium block mt-1">{yacht.eventTypes}</span>
                  </div>
                </div>

                <div className="pt-2">
                  <ul className="grid grid-cols-2 gap-x-2 gap-y-2">
                    {yacht.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-gray-400 text-xs">
                        <FaCheck className="text-[#d4af37] shrink-0 text-[10px]" />
                        <span className="truncate">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}