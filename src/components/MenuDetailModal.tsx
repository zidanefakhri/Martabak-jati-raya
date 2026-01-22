import { X } from 'lucide-react';

interface MenuVariant {
  rasa: string;
  price: string;
  description?: string;
}

interface MenuDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  itemName: string;
  itemDescription: string;
  itemImage: string;
  variants: MenuVariant[];
}

export default function MenuDetailModal({ 
  isOpen, 
  onClose, 
  itemName, 
  itemDescription, 
  itemImage,
  variants 
}: MenuDetailModalProps) {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-white border-b-2 border-[#4A5D3E] px-6 py-4 flex items-center justify-between rounded-t-2xl z-10">
          <h2 className="text-3xl font-bold text-[#4A5D3E]">{itemName}</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-[#4A5D3E] transition-colors p-2 hover:bg-gray-100 rounded-full"
            aria-label="Close modal"
          >
            <X size={28} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Main Image and Description */}
          <div className="mb-8">
            <div className="flex flex-col md:flex-row gap-6 items-center">
              <div className="w-full md:w-1/2">
                <img
                  src={itemImage}
                  alt={itemName}
                  className="w-full h-64 object-cover rounded-xl shadow-lg"
                />
              </div>
              <div className="w-full md:w-1/2">
                <p className="text-gray-700 text-lg leading-relaxed">
                  {itemDescription}
                </p>
              </div>
            </div>
          </div>

          {/* Variants Section */}
          <div>
            <h3 className="text-2xl font-bold text-[#4A5D3E] mb-4 text-center">
              Pilihan Ukuran & Harga
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {variants.map((variant, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-white to-gray-50 rounded-xl shadow-md 
                  hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 
                  border-2 border-[#4A5D3E] p-6"
                >
                  <div className="text-center">
                    <h4 className="text-xl font-bold text-[#4A5D3E] mb-2">
                      {variant.rasa}
                    </h4>
                    <div className="mt-4">
                      <span className="inline-block bg-[#4A5D3E] text-white px-6 py-3 rounded-full font-bold text-lg">
                        {variant.price}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <div className="mt-8 text-center bg-[#4A5D3E] bg-opacity-10 rounded-xl p-6">
            <p className="text-gray-700 text-lg">
              💬 <strong>Hubungi kami</strong> untuk melakukan pemesanan atau konsultasi menu!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
