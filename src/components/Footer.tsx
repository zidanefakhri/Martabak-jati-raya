import { Heart, Instagram, Facebook, MessageCircle, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#4A5D3E] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                <span className="text-[#4A5D3E] font-bold text-xl">MJR</span>
              </div>
              <div>
                <h3 className="font-bold text-xl">Martabak Jati Raya</h3>
              </div>
            </div>
            <p className="text-gray-200 text-sm leading-relaxed">
              Martabak berkualitas dengan cita rasa terbaik sejak lama. Gurih, manis, dan selalu fresh!
            </p>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Menu</h4>
            <ul className="space-y-2 text-sm text-gray-200">
              <li><a href="#beranda" className="hover:text-white transition">Beranda</a></li>
              <li><a href="#menu" className="hover:text-white transition">Menu</a></li>
              <li><a href="#promo" className="hover:text-white transition">Promo</a></li>
              <li><a href="#lokasi" className="hover:text-white transition">Lokasi</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Kontak</h4>
            <ul className="space-y-2 text-sm text-gray-200">
              <li>Jl. Jati Raya No. 123</li>
              <li>Jakarta Timur, DKI Jakarta</li>
              <li>(021) 8888-9999</li>
              <li>0812-3456-7890</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Ikuti Kami</h4>
            <div className="flex space-x-4">
              <a
                href="https://instagram.com/martabakjatiraya"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white hover:text-[#4A5D3E] transition"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://facebook.com/martabakjatiraya"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white hover:text-[#4A5D3E] transition"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://wa.me/6281234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white hover:text-[#4A5D3E] transition"
              >
                <MessageCircle size={20} />
              </a>
              <a
                href="mailto:info@martabakjatiraya.com"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white hover:text-[#4A5D3E] transition"
              >
                <Mail size={20} />
              </a>
            </div>
            <div className="mt-6 p-4 bg-white/10 rounded-lg">
              <p className="text-xs text-gray-200 mb-2">Jam Buka:</p>
              <p className="text-sm font-semibold">Sen-Jum: 14.00-23.00</p>
              <p className="text-sm font-semibold">Sab-Min: 12.00-24.00</p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 text-center">
          <p className="text-sm text-gray-200 flex items-center justify-center space-x-2">
            <span>Made with</span>
            <Heart size={16} className="text-red-400" fill="currentColor" />
            <span>by Martabak Jati Raya</span>
          </p>
          <p className="text-xs text-gray-300 mt-2">
            &copy; 2024 Martabak Jati Raya. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
