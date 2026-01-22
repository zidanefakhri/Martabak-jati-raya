import { useState } from 'react';
import { Utensils } from 'lucide-react';
import MenuDetailModal from './MenuDetailModal';
import martabakKrebi from '../../public/assets/Martabak krebi.jpg'
import martabakTelur from '../../public/assets/Martabak Telor.jpg'
import martabakredvelvet from '../../public/assets/red velvet martabak.jfif'
import download from '../../public/assets/download.jpg'
import martabakpandan from '../../public/assets/martabak pandan.jfif'
import martabakblackforest from '../../public/assets/black forest.jfif'
import martabakbiasa from '../../public/assets/martabak biasa.jfif'
import martabakspesial from '../../public/assets/spesial martabak.jfif'
import martabaksuper from '../../public/assets/super martabak.jfif'
import martabakistimewa from '../../public/assets/istimewa.jfif'

interface MenuVariant {
  rasa: string;
  price: string;
  description?: string;
}

interface MenuItem {
  name: string;
  description: string;
  price: string;
  image: string;
  variants: MenuVariant[];
}

const menuManis: MenuItem[] = [
  {
    name: 'Original',
    description: 'original adalah rasa yang pas',
    price: 'Mulai Rp 20.000',
    image: martabakKrebi,
    variants: [
      { rasa: 'coklat susu', price: 'Rp 20.000', description: '1-2 porsi' },
      { rasa: 'pisang susu', price: 'Rp 20.000', description: '3-4 porsi' },
      { rasa: 'kacang coklat', price: 'Rp 23.000', description: '5-6 porsi' },
      { rasa: 'pisang coklat', price: 'Rp 25.000', description: '5-6 porsi' },
      { rasa: 'susu keju', price: 'Rp 25.000', description: '5-6 porsi' },
      { rasa: 'keju coklat', price: 'Rp 28.000', description: '5-6 porsi' },
      { rasa: 'keju pisang', price: 'Rp 28.000', description: '5-6 porsi' },
      { rasa: 'double keju susu', price: 'Rp 30.000', description: '5-6 porsi' },
      { rasa: 'keju pisang coklat', price: 'Rp 30.000', description: '5-6 porsi' },
      { rasa: 'keju pisang kacang coklat', price: 'Rp 33.000', description: '5-6 porsi' },
      { rasa: 'keju kacang coklat', price: 'Rp 30.000', description: '5-6 porsi' },
    ]
  },
  {
    name: 'Pandan',
    description: 'Pandan lembut dengan tambahan topping',
    price: 'Mulai Rp 22.000',
    image: martabakpandan,
    variants: [
      { rasa: 'coklat susu', price: 'Rp 22.000', description: '1-2 porsi' },
      { rasa: 'pisang susu', price: 'Rp 22.000', description: '3-4 porsi' },
      { rasa: 'kacang coklat', price: 'Rp 25.000', description: '5-6 porsi' },
      { rasa: 'pisang coklat', price: 'Rp 27.000', description: '5-6 porsi' },
      { rasa: 'susu keju', price: 'Rp 27.000', description: '5-6 porsi' },
      { rasa: 'keju coklat', price: 'Rp 30.000', description: '5-6 porsi' },
      { rasa: 'keju pisang', price: 'Rp 30.000', description: '5-6 porsi' },
      { rasa: 'double keju susu', price: 'Rp 32.000', description: '5-6 porsi' },
      { rasa: 'keju pisang coklat', price: 'Rp 32.000', description: '5-6 porsi' },
      { rasa: 'keju pisang kacang coklat', price: 'Rp 35.000', description: '5-6 porsi' },
      { rasa: 'keju kacang coklat', price: 'Rp 32.000', description: '5-6 porsi' },
    ]
  },
  {
    name: 'Red Velvet',
    description: 'red velvet yang menarik karna warnanya yang merah dan rasanya yang enak',
    price: 'Mulai Rp 22.000',
    image: martabakredvelvet,
    variants: [
      { rasa: 'coklat susu', price: 'Rp 22.000', description: '1-2 porsi' },
      { rasa: 'pisang susu', price: 'Rp 22.000', description: '3-4 porsi' },
      { rasa: 'kacang coklat', price: 'Rp 25.000', description: '5-6 porsi' },
      { rasa: 'pisang coklat', price: 'Rp 27.000', description: '5-6 porsi' },
      { rasa: 'susu keju', price: 'Rp 27.000', description: '5-6 porsi' },
      { rasa: 'keju coklat', price: 'Rp 30.000', description: '5-6 porsi' },
      { rasa: 'keju pisang', price: 'Rp 30.000', description: '5-6 porsi' },
      { rasa: 'double keju susu', price: 'Rp 32.000', description: '5-6 porsi' },
      { rasa: 'keju pisang coklat', price: 'Rp 32.000', description: '5-6 porsi' },
      { rasa: 'keju pisang kacang coklat', price: 'Rp 35.000', description: '5-6 porsi' },
      { rasa: 'keju kacang coklat', price: 'Rp 32.000', description: '5-6 porsi' },
    ]
  },
  {
    name: 'Black Forest',
    description: 'black forest yang menarik karna lebih lembut dan creamy',
    price: 'Mulai Rp 32.000',
    image: martabakblackforest,
    variants: [
      { rasa: 'coklat susu', price: 'Rp 22.000', description: '1-2 porsi' },
      { rasa: 'pisang susu', price: 'Rp 22.000', description: '3-4 porsi' },
      { rasa: 'kacang coklat', price: 'Rp 25.000', description: '5-6 porsi' },
      { rasa: 'pisang coklat', price: 'Rp 27.000', description: '5-6 porsi' },
      { rasa: 'susu keju', price: 'Rp 27.000', description: '5-6 porsi' },
      { rasa: 'keju coklat', price: 'Rp 30.000', description: '5-6 porsi' },
      { rasa: 'keju pisang', price: 'Rp 30.000', description: '5-6 porsi' },
      { rasa: 'double keju susu', price: 'Rp 32.000', description: '5-6 porsi' },
      { rasa: 'keju pisang coklat', price: 'Rp 32.000', description: '5-6 porsi' },
      { rasa: 'keju pisang kacang coklat', price: 'Rp 35.000', description: '5-6 porsi' },
      { rasa: 'keju kacang coklat', price: 'Rp 32.000', description: '5-6 porsi' },
    ]
  }
];

const menuTelur: MenuItem[] = [
  {
    name: 'Biasa',
    description: 'Telur, daging cincang, daun bawang, dan bumbu special',
    price: 'Mulai Rp 20.000',
    image: martabakbiasa,
    variants: [
      { rasa: '1 Telur', price: 'Rp 25.000', description: 'Porsi standar' },
      { rasa: '2 Telur', price: 'Rp 35.000', description: 'Porsi besar' },
      { rasa: '3 Telur', price: 'Rp 45.000', description: 'Porsi jumbo' }
    ]
  },
  {
    name: 'Special',
    description: 'Telur dengan daging ayam cincang dan sayuran',
    price: 'Mulai Rp 22.000',
    image: martabakspesial,
    variants: [
      { rasa: '1 Telur', price: 'Rp 22.000', description: 'Porsi standar' },
      { rasa: '2 Telur', price: 'Rp 32.000', description: 'Porsi besar' },
      { rasa: '3 Telur', price: 'Rp 42.000', description: 'Porsi jumbo' }
    ]
  },
  {
    name: 'Istimewa',
    description: 'Telur dengan daging sapi cincang premium',
    price: 'Mulai Rp 28.000',
    image: martabakistimewa,
    variants: [
      { rasa: '1 Telur', price: 'Rp 28.000', description: 'Porsi standar' },
      { rasa: '2 Telur', price: 'Rp 38.000', description: 'Porsi besar' },
      { rasa: '3 Telur', price: 'Rp 48.000', description: 'Porsi jumbo' }
    ]
  },
  {
    name: 'Super',
    description: 'Kombinasi telur gurih dengan keju mozarella',
    price: 'Mulai Rp 26.000',
    image: martabaksuper,
    variants: [
      { rasa:'1 Telur', price: 'Rp 26.000', description: 'Porsi standar' },
      { rasa:'2 Telur', price: 'Rp 36.000', description: 'Porsi besar' },
      { rasa:'3 Telur', price: 'Rp 46.000', description: 'Porsi jumbo' }
    ]
  }
];

export default function Menu() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  const openModal = (item: MenuItem) => {
    setSelectedItem(item);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedItem(null);
  };

  return (
    <section id="menu" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* TITLE */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#4A5D3E] mb-4">
            Menu Kami
          </h2>
          <div className="w-24 h-1 bg-[#4A5D3E] mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">
            Pilihan martabak lezat untuk setiap selera
          </p>
        </div>

        {/* MARTABAK MANIS */}
        <div className="mb-16">
          <div className="flex items-center justify-center mb-8">
            <div className="flex items-center space-x-3 bg-white px-6 py-3 rounded-full border-2 border-[#4A5D3E]">
              <Utensils className="text-[#4A5D3E]" size={24} />
              <h3 className="text-2xl font-bold text-[#4A5D3E]">Martabak Manis</h3>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {menuManis.map((item, index) => (
              <div
                key={index}
                onClick={() => openModal(item)}
                className="bg-white rounded-xl shadow-lg overflow-hidden 
                hover:shadow-2xl transition-all duration-300 
                transform hover:-translate-y-2 border-t-4 border-[#4A5D3E]
                cursor-pointer"
              >
                <div className="p-6">

                  {/* GAMBAR KOTAK */}
                  <div className="mb-4 flex justify-center">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-40 object-cover rounded-xl shadow-md"
                    />
                  </div>

                  <h4 className="text-xl font-bold text-[#4A5D3E] mb-2 text-center">
                    {item.name}
                  </h4>

                  <p className="text-gray-600 text-sm mb-4 text-center min-h-[3rem]">
                    {item.description}
                  </p>

                  <div className="text-center">
                    <span className="inline-block bg-[#4A5D3E] text-white px-4 py-2 rounded-full font-bold">
                      {item.price}
                    </span>
                  </div>

                </div>
              </div>
            ))}
          </div>
        </div>

        {/* MARTABAK TELUR */}
        <div>
          <div className="flex items-center justify-center mb-8">
            <div className="flex items-center space-x-3 bg-white px-6 py-3 rounded-full border-2 border-[#4A5D3E]">
              <Utensils className="text-[#4A5D3E]" size={24} />
              <h3 className="text-2xl font-bold text-[#4A5D3E]">Martabak Telur</h3>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {menuTelur.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg overflow-hidden 
                hover:shadow-2xl transition-all duration-300 
                transform hover:-translate-y-2 border-t-4 border-[#4A5D3E]"
              >
                <div className="p-6">

                  {/* GAMBAR KOTAK */}
                  <div className="mb-4 flex justify-center">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-40 object-cover rounded-xl shadow-md"
                    />
                  </div>

                  <h4 className="text-xl font-bold text-[#4A5D3E] mb-2 text-center">
                    {item.name}
                  </h4>

                  <p className="text-gray-600 text-sm mb-4 text-center min-h-[3rem]">
                    {item.description}
                  </p>

                  <div className="text-center">
                    <span className="inline-block bg-[#4A5D3E] text-white px-4 py-2 rounded-full font-bold">
                      {item.price}
                    </span>
                  </div>

                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Modal */}
      {selectedItem && (
        <MenuDetailModal
          isOpen={isModalOpen}
          onClose={closeModal}
          itemName={selectedItem.name}
          itemDescription={selectedItem.description}
          itemImage={selectedItem.image}
          variants={selectedItem.variants}
        />
      )}
    </section>
  );
}
