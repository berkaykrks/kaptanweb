"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { FaAnchor, FaBars } from 'react-icons/fa';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState('Ana Sayfa');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Ana Sayfa', href: '#top' },
    { name: 'Tekneler', href: '#tekneler' },
    { name: 'Yatlar', href: '#yatlar' },
    { name: 'Menüler', href: '#menuler' },
    { name: 'Hizmetler', href: '#hizmetler' },
    { name: 'İletişim', href: '#iletisim' },
  ];

  return (
    <nav
      className={`fixed w-full top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
          ? 'bg-[#0b1528]/85 backdrop-blur-md h-16 shadow-[0_10px_30px_rgba(0,0,0,0.3)]'
          : 'bg-[#0b1528]/70 backdrop-blur-sm h-20'
        }`}
      style={{ borderBottom: '2px solid #d4af37' }}
    >
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex justify-between items-center">

        {/* LOGO BÖLÜMÜ */}
        <Link href="#top" className="flex items-center gap-3 group">
          <FaAnchor className="text-[#d4af37] text-2xl md:text-3xl group-hover:rotate-12 transition-transform duration-300 shrink-0" />
          <div className="flex flex-col">
            <span className="text-[#d4af37] text-lg md:text-xl font-bold tracking-wide leading-tight">
              KAPTAN ORGANİZASYON
            </span>
            <span className="text-gray-300/80 text-[10px] tracking-wider font-semibold">
              YAT VE TEKNE KİRALAMA
            </span>
          </div>
        </Link>

        {/* LİNKLER BÖLÜMÜ (Desktop) */}
        <div className="hidden lg:flex items-center gap-6 xl:gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setActiveTab(link.name)}
              className="relative text-sm font-medium tracking-wide h-full flex items-center py-2"
            >
              <span className={`transition-colors duration-200 ${activeTab === link.name ? 'text-[#d4af37]' : 'text-gray-100 hover:text-[#d4af37]'
                }`}>
                {link.name}
              </span>

              {/* Aktif Sekme Alt Çizgisi (Görseldeki gibi tam altında) */}
              {activeTab === link.name && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#d4af37]"></span>
              )}
            </Link>
          ))}
        </div>

        {/* WHATSAPP BUTONU (Desktop) */}
        <div className="hidden lg:block">
          <a
            href="https://wa.me/905368621629?text=Merhaba%2C%20KAPTAN%20ORGAN%C4%B0ZASYON'dan%20teklif%20almak%20istiyorum."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-[#d4af37] text-[#0b1528] h-9 rounded-md px-4 text-xs font-bold hover:brightness-110 transition-all duration-300 shadow-[0_4px_15px_rgba(212,175,55,0.2)]"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-4 h-4"
            >
              <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"></path>
            </svg>
            <span>WhatsApp</span>
          </a>
        </div>

        {/* MOBİL MENÜ BUTONU */}
        <button className="lg:hidden text-[#d4af37] hover:brightness-110 transition-all duration-200">
          <FaBars className="w-6 h-6" />
        </button>

      </div>
    </nav>
  );
}