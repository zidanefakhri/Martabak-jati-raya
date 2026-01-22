import { Brush, FastForward, Gift, Paintbrush, Percent, Star } from 'lucide-react';

export default function Promo() {
  return (
    <section id="promo" className="py-20 bg-gradient-to-br from-[#4A5D3E] to-[#3A4D2E] text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 right-10 w-64 h-64 bg-white rounded-full"></div>
        <div className="absolute bottom-10 left-10 w-48 h-48 bg-white rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Promo Special
          </h2>
          <div className="w-24 h-1 bg-white mx-auto mb-4"></div>
          <p className="text-xl text-gray-100">
            Dapatkan penawaran terbaik untuk martabak favorit Anda
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white text-[#4A5D3E] rounded-2xl p-8 shadow-2xl transform hover:scale-105 transition duration-300">
            <div className="inline-block p-4 bg-[#4A5D3E] rounded-full mb-6">
              <Gift className="text-white" size={36} />
            </div>
            <h3 className="text-2xl font-bold mb-4">Pelayanan Ramah</h3>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Pelayanan Ramah.
            </p>
            <div className="bg-[#4A5D3E] text-white px-4 py-2 rounded-lg inline-block font-semibold">
              Setiap Senin
            </div>
          </div>

          <div className="bg-white text-[#4A5D3E] rounded-2xl p-8 shadow-2xl transform hover:scale-105 transition duration-300">
            <div className="inline-block p-4 bg-[#4A5D3E] rounded-full mb-6">
              <FastForward className="text-white" size={36} />
            </div>
            <h3 className="text-2xl font-bold mb-4">CEPAT</h3>
            <p className="text-gray-700 mb-6 leading-relaxed">
              CEPAT
            </p>
            <div className="bg-[#4A5D3E] text-white px-4 py-2 rounded-lg inline-block font-semibold">
              Min. 5 Box
            </div>
          </div>

          <div className="bg-white text-[#4A5D3E] rounded-2xl p-8 shadow-2xl transform hover:scale-105 transition duration-300">
            <div className="inline-block p-4 bg-[#4A5D3E] rounded-full mb-6">
              <Paintbrush className="text-white" size={36} />
            </div>
            <h3 className="text-2xl font-bold mb-4">Dijamin rasa & Kebersihannya</h3>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Dijamin rasa & Kebersihannya
            </p>
            <div className="bg-[#4A5D3E] text-white px-4 py-2 rounded-lg inline-block font-semibold">
              Gratis Daftar
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-8 border-2 border-white">
            <h3 className="text-3xl font-bold mb-4">Promo Weekend Special!</h3>
            <p className="text-xl mb-6">
              Setiap weekend, dapatkan tambahan topping gratis untuk setiap pembelian martabak manis
            </p>
            <button className="bg-white text-[#4A5D3E] px-8 py-3 rounded-lg font-bold text-lg hover:bg-gray-100 transition transform hover:scale-105">
              Pesan Sekarang
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
