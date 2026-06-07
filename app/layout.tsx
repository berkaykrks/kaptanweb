import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Kaptan Organizasyon | Yat ve Tekne Kiralama',
  description: 'İstanbul Boğazında mükemmel saatler için yat ve tekne kiralama hizmetleri.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" className="scroll-smooth">
      <body className="bg-[#0a1118] text-[#d4af37] selection:bg-[#d4af37] selection:text-[#0a1118]">
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}