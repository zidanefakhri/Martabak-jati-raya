import { MessageCircle, Instagram, Facebook, Mail } from 'lucide-react';

export default function Contact() {
  return (
    <section id="kontak" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#4A5D3E] mb-4">
            Hubungi Kami
          </h2>
          <div className="w-24 h-1 bg-[#4A5D3E] mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">
            Kami siap melayani pesanan dan pertanyaan Anda
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-[#4A5D3E] mb-6">Pesan Via WhatsApp</h3>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Cara tercepat untuk memesan martabak favorit Anda. Tim kami siap membantu 24/7.
              </p>
              <a
                href="https://wa.me/6281228711178"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-3 bg-green-500 text-white px-6 py-3 rounded-lg font-bold hover:bg-green-600 transition transform hover:scale-105"
              >
                <MessageCircle size={24} />
                <span>Chat WhatsApp</span>
              </a>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-[#4A5D3E] mb-6">Email Kami</h3>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Untuk pemesanan dalam jumlah besar atau kerja sama bisnis, silakan kirim email.
              </p>
              <a
                href="mailto:info@martabakjatiraya.com"
                className="inline-flex items-center space-x-3 bg-[#4A5D3E] text-white px-6 py-3 rounded-lg font-bold hover:bg-[#3A4D2E] transition transform hover:scale-105"
              >
                <Mail size={24} />
                <span>info@martabakjatiraya.com</span>
              </a>
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#4A5D3E] to-[#3A4D2E] rounded-2xl p-8 text-white shadow-2xl">
            <h3 className="text-2xl font-bold mb-6">Ikuti Media Sosial Kami</h3>
            <p className="mb-8 text-gray-100">
              Dapatkan info promo terbaru, menu spesial, dan update lainnya melalui media sosial kami.
            </p>

            <div className="space-y-4">
              <a
                href="https://instagram.com/martabakjatiraya"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-4 bg-white/10 backdrop-blur-sm p-4 rounded-lg hover:bg-white/20 transition"
              >
                <Instagram size={32} />
                <div>
                  <div className="font-bold">Instagram</div>
                  <div className="text-sm text-gray-200">@martabakjatiraya</div>
                </div>
              </a>

              <a
                href="https://facebook.com/martabakjatiraya"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-4 bg-white/10 backdrop-blur-sm p-4 rounded-lg hover:bg-white/20 transition"
              >
                <Facebook size={32} />
                <div>
                  <div className="font-bold">Facebook</div>
                  <div className="text-sm text-gray-200">Martabak Jati Raya</div>
                </div>
              </a>
            </div>

            <div className="mt-8 pt-8 border-t border-white/20">
              <h4 className="font-bold mb-3 text-lg">Jam Operasional</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-200">Senin - Jumat</span>
                  <span className="font-semibold">14.00 - 23.00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-200">Sabtu - Minggu</span>
                  <span className="font-semibold">12.00 - 24.00</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
