import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

const AUTHORS = [
  { id: 1, name: "SalvadorDali", user: "@salvador_dali", items: "124 items", image: "https://i.pravatar.cc/150?u=1", banner: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=400" },
  { id: 2, name: "Trista_R_W", user: "@trista_r_w", items: "85 items", image: "https://i.pravatar.cc/150?u=2", banner: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=400" },
  { id: 3, name: "Freddie_M", user: "@freddie_m", items: "210 items", image: "https://i.pravatar.cc/150?u=3", banner: "https://images.unsplash.com/photo-1643101809754-43a91784ebec?q=80&w=400" },
  { id: 4, name: "Tyler_S", user: "@tyler_s", items: "150 items", image: "https://i.pravatar.cc/150?u=4", banner: "https://images.unsplash.com/photo-1633167606207-d840b5070fc2?q=80&w=400" },
  { id: 5, name: "Cosmos_K", user: "@cosmos_k", items: "32 items", image: "https://i.pravatar.cc/150?u=5", banner: "https://images.unsplash.com/photo-1614728263952-84ea206f99b6?q=80&w=400" },
  { id: 6, name: "Neon_J", user: "@neon_j", items: "250 items", image: "https://i.pravatar.cc/150?u=6", banner: "https://images.unsplash.com/photo-1614730321146-b6fa6a46bac4?q=80&w=400" },
  { id: 7, name: "Nature_B", user: "@nature_b", items: "50 items", image: "https://i.pravatar.cc/150?u=7", banner: "https://images.unsplash.com/photo-1634986666676-ec8fd927c23d?q=80&w=400" },
  { id: 8, name: "Matt_Damy", user: "@matt_damy", items: "12 items", image: "https://i.pravatar.cc/150?u=8", banner: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=400" },
];

const Authors = () => {
  return (
    <div className="pt-32 pb-20">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold mb-4 text-center">Các tác giả hàng đầu</h1>
        <p className="text-gray-400 text-center mb-12 max-w-lg mx-auto">
          Khám phá những người sáng tạo nổi tiếng nhất trong không gian NFT của chúng tôi.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {AUTHORS.map((author, idx) => (
            <motion.div
              key={author.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.05 }}
              className="bg-dark-card border border-white/5 rounded-3xl overflow-hidden group hover:border-primary/50 transition-all"
            >
              <Link to={`/author/${author.id}`} className="block relative h-32">
                <img src={author.banner} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-black/20"></div>
              </Link>

              <div className="px-6 pb-6 text-center relative">
                <Link to={`/author/${author.id}`} className="inline-block -mt-12 relative z-10 mb-4 group-2">
                  <div className="w-24 h-24 rounded-3xl border-4 border-dark-card overflow-hidden">
                    <img src={author.image} alt={author.name} className="w-full h-full object-cover" />
                  </div>
                  <CheckCircle size={20} className="absolute bottom-0 right-0 text-white fill-primary border-2 border-dark-card rounded-full" />
                </Link>

                <h3 className="font-bold text-xl mb-1 group-hover:text-primary transition-colors">
                  <Link to={`/author/${author.id}`}>{author.name}</Link>
                </h3>
                <p className="text-gray-400 text-sm font-medium mb-6">{author.user}</p>

                <div className="flex items-center justify-between pt-6 border-t border-white/5">
                   <div className="text-left">
                      <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Bộ sưu tập</p>
                      <p className="font-bold">{author.items}</p>
                   </div>
                   <button className="flex items-center gap-1 bg-primary hover:bg-primary-hover px-4 py-2 rounded-xl text-sm font-bold transition-all">
                      <Plus size={16} />
                      Theo dõi
                   </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Authors;
