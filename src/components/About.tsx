import { Clock, Award, Heart } from 'lucide-react';

export default function About() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#4A5D3E] mb-4">
            Tentang Kami
          </h2>
          <div className="w-24 h-1 bg-[#4A5D3E] mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="text-center p-8 rounded-xl border-2 border-[#4A5D3E] hover:bg-[#4A5D3E] hover:text-white transition-all duration-300 group">
            <div className="inline-block p-4 bg-[#4A5D3E] rounded-full mb-4 group-hover:bg-white transition">
              <Clock className="text-white group-hover:text-[#4A5D3E]" size={32} />
            </div>
            <h3 className="text-xl font-bold mb-3">Selalu Fresh</h3>
            <p className="text-gray-600 group-hover:text-gray-100">
              Dibuat langsung saat pesanan diterima untuk menjamin kesegaran
            </p>
          </div>

          <div className="text-center p-8 rounded-xl border-2 border-[#4A5D3E] hover:bg-[#4A5D3E] hover:text-white transition-all duration-300 group">
            <div className="inline-block p-4 bg-[#4A5D3E] rounded-full mb-4 group-hover:bg-white transition">
              <Award className="text-white group-hover:text-[#4A5D3E]" size={32} />
            </div>
            <h3 className="text-xl font-bold mb-3">Bahan Berkualitas</h3>
            <p className="text-gray-600 group-hover:text-gray-100">
              Menggunakan bahan pilihan terbaik untuk cita rasa sempurna
            </p>
          </div>

          <div className="text-center p-8 rounded-xl border-2 border-[#4A5D3E] hover:bg-[#4A5D3E] hover:text-white transition-all duration-300 group">
            <div className="inline-block p-4 bg-[#4A5D3E] rounded-full mb-4 group-hover:bg-white transition">
              <Heart className="text-white group-hover:text-[#4A5D3E]" size={32} />
            </div>
            <h3 className="text-xl font-bold mb-3">Dibuat dengan Cinta</h3>
            <p className="text-gray-600 group-hover:text-gray-100">
              Setiap martabak dibuat dengan penuh perhatian dan dedikasi
            </p>
          </div>
        </div>

        <div className="bg-gray-50 rounded-2xl p-8 md:p-12 border-l-8 border-[#4A5D3E]">
          <p className="text-lg text-gray-700 leading-relaxed mb-4">
            <span className="font-bold text-[#4A5D3E] text-2xl">Martabak Jati Raya</span> telah melayani masyarakat dengan berbagai varian martabak berkualitas tinggi. Kami berkomitmen untuk memberikan pengalaman kuliner yang tak terlupakan melalui cita rasa autentik dan pelayanan terbaik.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed">
            Setiap martabak yang kami sajikan adalah hasil dari resep turun temurun yang telah disempurnakan, menggunakan bahan-bahan pilihan terbaik, dan dibuat oleh tangan-tangan terampil yang berpengalaman.
          </p>
        </div>
      </div>
    </section>
  );
}
