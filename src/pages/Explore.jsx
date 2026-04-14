import React, { useState } from 'react';
import { Search, Filter, ChevronDown, Heart, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { NFTS } from '../data/nfts';

const Explore = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Tất cả");

  const filteredItems = NFTS.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "Tất cả" || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="container mx-auto px-4">
        {/* Banner */}
        <div className="relative h-60 rounded-3xl overflow-hidden mb-12 bg-gradient-to-r from-primary to-purple-600 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="relative text-center">
            <h1 className="text-5xl font-bold mb-4">Khám phá</h1>
            <p className="text-white/80 font-medium">Tìm kiếm những tác phẩm NFT độc đáo nhất</p>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col lg:flex-row gap-6 mb-12">
          <div className="flex-1 relative">
            <input
              type="text"
              placeholder="Tìm kiếm NFT hoặc tác giả..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-dark-card border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-primary transition-all text-white pl-14"
            />
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" size={24} />
          </div>

          <div className="flex flex-wrap gap-4">
            <div className="relative group">
              <button className="bg-dark-card border border-white/10 px-6 py-4 rounded-2xl flex items-center gap-3 min-w-[160px] justify-between hover:border-primary transition-all">
                <span className="font-bold">{selectedCategory}</span>
                <ChevronDown size={20} className="text-gray-400" />
              </button>
              <div className="absolute top-full left-0 mt-2 w-full bg-dark-card border border-white/10 rounded-2xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-40 shadow-2xl">
                {["Tất cả", "Art", "Music", "Video", "Utility"].map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className="w-full text-left px-6 py-3 hover:bg-white/5 transition-colors font-medium"
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <button className="bg-primary hover:bg-primary-hover px-6 py-4 rounded-2xl flex items-center gap-2 font-bold transition-all">
              <Filter size={20} />
              Bộ lọc
            </button>
          </div>
        </div>

        {/* Results Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-dark-card border border-white/5 rounded-3xl p-4 hover:border-primary/50 transition-all group"
              >
                <div className="relative mb-4 overflow-hidden rounded-2xl aspect-square">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-3 right-3 bg-dark/60 backdrop-blur-md px-3 py-1 rounded-lg flex items-center gap-1">
                    <Heart size={14} className="text-accent-pink fill-accent-pink" />
                    <span className="text-xs font-bold">{item.likes}</span>
                  </div>
                  <div className="absolute inset-0 bg-dark/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button className="bg-primary px-6 py-2 rounded-full font-bold">Mua ngay</button>
                  </div>
                </div>
                <h3 className="font-bold text-lg mb-1 truncate">{item.title}</h3>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-400">@{item.author}</span>
                  <span className="text-primary font-bold">{item.price}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredItems.length === 0 && (
          <div className="py-20 text-center">
            <p className="text-gray-400 text-xl">Không tìm thấy NFT nào phù hợp với tìm kiếm của bạn.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Explore;
