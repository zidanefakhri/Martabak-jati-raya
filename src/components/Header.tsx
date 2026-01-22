import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="fixed w-full top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-[#4A5D3E] rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">MJR</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#4A5D3E]">Martabak Jati Raya</h1>
              <p className="text-xs text-gray-600">Gurih & Manis</p>
            </div>
          </div>

          <nav className="hidden md:flex space-x-8">
            <button onClick={() => scrollToSection('beranda')} className="text-[#4A5D3E] hover:text-[#3A4D2E] font-semibold transition">
              Beranda
            </button>
            <button onClick={() => scrollToSection('menu')} className="text-[#4A5D3E] hover:text-[#3A4D2E] font-semibold transition">
              Menu
            </button>
            <button onClick={() => scrollToSection('promo')} className="text-[#4A5D3E] hover:text-[#3A4D2E] font-semibold transition">
              Promo
            </button>
            <button onClick={() => scrollToSection('lokasi')} className="text-[#4A5D3E] hover:text-[#3A4D2E] font-semibold transition">
              Lokasi
            </button>
            <button onClick={() => scrollToSection('kontak')} className="text-[#4A5D3E] hover:text-[#3A4D2E] font-semibold transition">
              Kontak
            </button>
          </nav>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-[#4A5D3E]"
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden pb-4 space-y-3">
            <button onClick={() => scrollToSection('beranda')} className="block w-full text-left py-2 text-[#4A5D3E] hover:bg-gray-50 px-2 rounded">
              Beranda
            </button>
            <button onClick={() => scrollToSection('menu')} className="block w-full text-left py-2 text-[#4A5D3E] hover:bg-gray-50 px-2 rounded">
              Menu
            </button>
            <button onClick={() => scrollToSection('promo')} className="block w-full text-left py-2 text-[#4A5D3E] hover:bg-gray-50 px-2 rounded">
              Promo
            </button>
            <button onClick={() => scrollToSection('lokasi')} className="block w-full text-left py-2 text-[#4A5D3E] hover:bg-gray-50 px-2 rounded">
              Lokasi
            </button>
            <button onClick={() => scrollToSection('kontak')} className="block w-full text-left py-2 text-[#4A5D3E] hover:bg-gray-50 px-2 rounded">
              Kontak
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
