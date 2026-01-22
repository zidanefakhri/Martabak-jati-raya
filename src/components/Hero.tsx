export default function Hero() {
  return (
    <section id="beranda" className="relative pt-20 min-h-screen flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/assets/hero-bg.jpg" 
          alt="Martabak Stall" 
          className="w-full h-full object-cover"
        />
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="text-white space-y-6 animate-fade-in">
            <h2 className="text-5xl md:text-6xl font-bold leading-tight">
              Martabak Jati Raya
            </h2>
            <p className="text-2xl md:text-3xl font-semibold text-gray-100">
              Gurih, Manis, dan Selalu Fresh
            </p>
            <p className="text-lg text-gray-200 leading-relaxed">
              Martabak Enak Dengan Isian Membludak Dimasak Mendadak Bikin Otak Rileks Sejenak.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <button
                onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-white text-[#4A5D3E] px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition transform hover:scale-105"
              >
                Lihat Menu
              </button>
              <button
                onClick={() => document.getElementById('kontak')?.scrollIntoView({ behavior: 'smooth' })}
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-bold hover:bg-white hover:text-[#4A5D3E] transition transform hover:scale-105"
              >
                Hubungi Kami
              </button>
            </div>
          </div>

          <div className="relative animate-slide-in">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition duration-500">
              <div className="aspect-square bg-gradient-to-br from-amber-200 to-amber-400 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="text-8xl mb-4">🥞</div>
                  <p className="text-2xl font-bold text-[#4A5D3E]">Martabak Special</p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-white rounded-full opacity-20"></div>
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-white rounded-full opacity-20"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
