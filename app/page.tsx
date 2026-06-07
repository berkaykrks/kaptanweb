import Hero from '@/components/Hero';
import Boats from '@/components/Boats';
import Yachts from '@/components/Yachts';
import Menus from '@/components/Menus';
import Services from '@/components/Services';
import CaptainCall from '@/components/CaptainCall'; // Yeni bileşeni çağırdık
import Gallery from '@/components/Gallery';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <div className="bg-[#0b1120] min-h-screen text-slate-200">
      
      <Hero />
      <Boats />
      <Yachts />
      <Menus />
      <Services />
      
      
      
      <Gallery />
      <Contact />
      
    </div>
  );
}