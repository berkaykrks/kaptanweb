import { FaWhatsapp } from 'react-icons/fa';

export default function Hero() {
  return (
    <section id="ana-sayfa" className="relative w-full bg-[#050b14] pt-[80px] md:pt-[96px]"> 
      {/* 
        Navbar'ın yüksekliği kadar üstten boşluk (pt) verdik ki görsel Navbar'ın altında kalmasın.
        Görselin orijinal en-boy oranını koruyarak ekrana basıyoruz.
      */}
      <img 
        src="/hero-banner.png" 
        alt="Kaptan Organizasyon Ana Ekran" 
        className="w-full h-auto object-contain shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
      />
      
      {/* 
        Sabit (Fixed) WhatsApp Butonu: 
        Resmin içindeki butonlar tıklanamayacağı için, ekranın sağ alt köşesinde 
        her zaman duran ve animasyonlu bir buton ekliyoruz.
      */}
      <a 
        href="https://wa.me/905368621629" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 md:w-16 md:h-16 bg-[#25D366] text-white rounded-full shadow-[0_0_20px_rgba(37,211,102,0.4)] hover:shadow-[0_0_30px_rgba(37,211,102,0.7)] hover:scale-110 transition-all duration-300 group"
      >
        <FaWhatsapp className="text-3xl md:text-4xl" />
        {/* Üzerine gelince çıkan küçük ipucu yazısı */}
        <span className="absolute right-20 bg-white text-[#050b14] font-bold text-sm px-4 py-2 rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap shadow-lg hidden md:block">
          Bize Ulaşın
        </span>
      </a>
    </section>
  );
}