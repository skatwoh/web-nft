import React, { useState } from 'react';
import { Heart, RefreshCw, ShoppingBag, Flame } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { NFTS } from '../data/nfts';
import BidModal from './BidModal';

const CATEGORIES = ["Tất cả", "Art", "Music", "Video", "Utility"];

const TodaysPicks = () => {
  const [activeCategory, setActiveCategory] = useState("Tất cả");
  const [visibleItems, setVisibleItems] = useState(8);
  const [selectedNft, setSelectedNft] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredItems = NFTS.filter(item =>
    activeCategory === "Tất cả" || item.category === activeCategory
  );

  const handlePlaceBid = (e, nft) => {
    e.preventDefault();
    e.stopPropagation();
    setSelectedNft(nft);
    setIsModalOpen(true);
  };

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-12 gap-6">
          <h2 className="text-4xl font-bold">Gợi ý hôm nay</h2>

          <div className="flex flex-wrap items-center gap-3">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setActiveCategory(cat);
                  setVisibleItems(8);
                }}
                className={`px-6 py-2 rounded-full text-sm font-bold border transition-all duration-300 ${
                  activeCategory === cat
                  ? "bg-primary border-primary text-white shadow-lg shadow-primary/30"
                  : "bg-transparent border-white/10 hover:border-primary text-gray-400 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode='popLayout'>
            {filteredItems.slice(0, visibleItems).map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="card-nft group"
              >
                <Link to={`/item/${item.id}`}>
                  <div className="relative mb-6 overflow-hidden rounded-xl aspect-square">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute top-3 right-3 bg-dark/60 backdrop-blur-md px-3 py-1 rounded-lg flex items-center gap-1 border border-white/10">
                      <Heart size={14} className="text-accent-pink fill-accent-pink" />
                      <span className="text-xs font-bold">{item.likes}</span>
                    </div>
                    <div className="absolute inset-0 bg-dark/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                       <div className="flex items-center gap-2 bg-primary hover:bg-primary-hover px-6 py-2 rounded-full font-bold transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 shadow-xl shadow-primary/40">
                          <ShoppingBag size={18} />
                          Mua ngay
                       </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-bold text-lg truncate flex-1 hover:text-primary transition-colors cursor-pointer">{item.title}</h4>
                    <span className="bg-primary/20 text-primary border border-primary/30 px-2 py-0.5 rounded text-[10px] font-bold">BSC</span>
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500"></div>
                      <div>
                        <p className="text-[10px] text-gray-400">Người tạo</p>
                        <p className="text-xs font-bold hover:text-primary cursor-pointer transition-colors">@{item.author}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] text-gray-400">Giá hiện tại</p>
                      <p className="text-xs font-bold text-primary">{item.price}</p>
                    </div>
                  </div>
                </Link>

                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <button className="flex items-center gap-1 text-xs font-bold text-gray-400 hover:text-primary transition-colors">
                    <RefreshCw size={14} />
                    Xem lịch sử
                  </button>
                  <button
                    onClick={(e) => handlePlaceBid(e, item)}
                    className="flex items-center gap-1 bg-transparent border border-primary hover:bg-primary text-white text-[10px] font-bold px-4 py-2 rounded-lg transition-all duration-300"
                  >
                    <Flame size={12} className="text-orange-500 fill-orange-500" />
                    ĐẶT GIÁ
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {visibleItems < filteredItems.length && (
          <div className="mt-16 text-center">
            <button
              onClick={() => setVisibleItems(prev => prev + 4)}
              className="bg-transparent border-2 border-primary text-white hover:bg-primary px-10 py-3 rounded-full font-bold transition-all duration-300 shadow-lg hover:shadow-primary/20"
            >
              XEM THÊM
            </button>
          </div>
        )}
      </div>

      <BidModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        nft={selectedNft}
      />
    </section>
  );
};

export default TodaysPicks;
