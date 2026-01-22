import { MapPin, Clock, Phone } from 'lucide-react';

export default function Location() {
  return (
    <section id="lokasi" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#4A5D3E] mb-4">
            Lokasi Kami
          </h2>
          <div className="w-24 h-1 bg-[#4A5D3E] mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">
            Kunjungi kami atau pesan untuk delivery
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            <div className="bg-gray-50 rounded-xl p-6 border-l-4 border-[#4A5D3E] hover:shadow-lg transition">
              <div className="flex items-start space-x-4">
                <div className="bg-[#4A5D3E] p-3 rounded-full">
                  <MapPin className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#4A5D3E] mb-2">Alamat</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Harpindo Jaya, Jl. Jati Raya No.10, Pedalangan, Kec. Banyumanik, Kota Semarang, Jawa Tengah 50263
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-6 border-l-4 border-[#4A5D3E] hover:shadow-lg transition">
              <div className="flex items-start space-x-4">
                <div className="bg-[#4A5D3E] p-3 rounded-full">
                  <Clock className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#4A5D3E] mb-2">Jam Buka</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Senin - Jumat: 16.00 - selesai WIB<br />
                    Sabtu - Minggu: 16.00 - selesai WIB
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-6 border-l-4 border-[#4A5D3E] hover:shadow-lg transition">
              <div className="flex items-start space-x-4">
                <div className="bg-[#4A5D3E] p-3 rounded-full">
                  <Phone className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#4A5D3E] mb-2">Kontak</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Telepon: +62 812-2871-1178<br />
                    WhatsApp: +62 812-2871-1178
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-[#4A5D3E] rounded-xl p-6 text-white">
              <h3 className="text-xl font-bold mb-3">Info Penting</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-white rounded-full"></span>
                  <span>Tersedia layanan delivery dan takeaway</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-white rounded-full"></span>
                  <span>Pre-order untuk acara minimal H-1</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-white rounded-full"></span>
                  <span>Pembayaran tunai dan non-tunai</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-[#4A5D3E]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m27!1m12!1m3!1d188.50112533303272!2d110.41801324381149!3d-7.069009350050327!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m12!3e6!4m4!1s0x2e70894e84f8bee9%3A0x5ffa2b104f5fba45!3m2!1d-7.0689635!2d110.4181773!4m5!1s0x2e70894e84f8bee9%3A0x5ffa2b104f5fba45!2sHarpindo%20Jaya%2C%20Jl.%20Jati%20Raya%20No.10%2C%20Pedalangan%2C%20Kec.%20Banyumanik%2C%20Kota%20Semarang%2C%20Jawa%20Tengah%2050263!3m2!1d-7.0689635!2d110.4181773!5e1!3m2!1sid!2sid!4v1768890792906!5m2!1sid!2sid"
              width="100%"
              height="500"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Lokasi Martabak Jati Raya"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}

