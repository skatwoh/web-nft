import React from 'react';
import { CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const COLLECTIONS = [
  {
    id: 1,
    name: "Creative Art Collection",
    author: "Ralph Garraway",
    items: "124 items",
    mainImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=400&h=400&fit=crop",
    subImages: [
      "https://images.unsplash.com/photo-1633167606207-d840b5070fc2?q=80&w=200&h=200&fit=crop",
      "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=200&h=200&fit=crop",
      "https://images.unsplash.com/photo-1614728263952-84ea206f99b6?q=80&w=200&h=200&fit=crop"
    ]
  },
  {
    id: 2,
    name: "Modern Art Collection",
    author: "Mason Woodward",
    items: "85 items",
    mainImage: "https://images.unsplash.com/photo-1643101809754-43a91784ebec?q=80&w=400&h=400&fit=crop",
    subImages: [
      "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=200&h=200&fit=crop",
      "https://images.unsplash.com/photo-1634986666676-ec8fd927c23d?q=80&w=200&h=200&fit=crop",
      "https://images.unsplash.com/photo-1614730321146-b6fa6a46bac4?q=80&w=200&h=200&fit=crop"
    ]
  },
  {
    id: 3,
    name: "Abstract Art Collection",
    author: "Freddie Stewart",
    items: "210 items",
    mainImage: "https://images.unsplash.com/photo-1633167606207-d840b5070fc2?q=80&w=400&h=400&fit=crop",
    subImages: [
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=200&h=200&fit=crop",
      "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=200&h=200&fit=crop",
      "https://images.unsplash.com/photo-1643101809754-43a91784ebec?q=80&w=200&h=200&fit=crop"
    ]
  }
];

const Collections = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl font-bold border-b-2 border-primary pb-2">Bộ sưu tập phổ biến</h2>
          <a href="#" className="text-primary hover:underline font-bold">Xem thêm</a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {COLLECTIONS.map((col) => (
            <motion.div
              key={col.id}
              whileHover={{ y: -10 }}
              className="bg-dark-card border border-white/5 rounded-3xl p-6 hover:border-primary/50 transition-all cursor-pointer group"
            >
              <div className="grid grid-cols-3 gap-3 mb-6">
                <div className="col-span-2 aspect-[4/3] rounded-2xl overflow-hidden">
                  <img src={col.mainImage} alt={col.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                <div className="flex flex-col gap-3">
                  {col.subImages.map((img, i) => (
                    <div key={i} className="flex-1 rounded-xl overflow-hidden">
                      <img src={img} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-xl mb-1 group-hover:text-primary transition-colors">{col.name}</h4>
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-gray-700"></div>
                    <p className="text-sm text-gray-400 font-medium">Được tạo bởi <span className="text-white font-bold">{col.author}</span></p>
                    <CheckCircle size={14} className="text-primary fill-primary" />
                  </div>
                </div>
                <div className="bg-primary/20 text-primary px-3 py-1 rounded-lg text-xs font-bold border border-primary/20">
                  {col.items}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Collections;
