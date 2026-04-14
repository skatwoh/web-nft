import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Copy, Share2, Twitter, Facebook, Instagram, Heart, ShoppingBag } from 'lucide-react';
import { NFTS } from '../data/nfts';
import { motion } from 'framer-motion';

const AuthorProfile = () => {
  const [activeTab, setActiveTab] = useState("created");
  const authorNfts = NFTS.slice(0, 4);

  return (
    <div className="pb-20">
      {/* Banner */}
      <div className="h-80 w-full relative">
        <img
          src="https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=1200&h=400&fit=crop"
          alt="Banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 -mt-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-1"
          >
            <div className="bg-dark-card border border-white/10 rounded-3xl p-8 text-center space-y-6 sticky top-32">
              <div className="w-32 h-32 rounded-3xl bg-gradient-to-tr from-primary to-purple-600 mx-auto p-1">
                <div className="w-full h-full rounded-3xl bg-dark-card p-1">
                   <div className="w-full h-full rounded-2xl bg-gradient-to-tr from-primary to-purple-600"></div>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold">SalvadorDali</h2>
                <p className="text-gray-400 text-sm font-medium">@salvador_dali</p>
              </div>

              <div className="flex items-center justify-center gap-2 bg-dark border border-white/5 rounded-xl py-2 px-4 cursor-pointer hover:bg-white/5 transition-colors">
                <span className="text-xs font-bold text-gray-400">0x71C...d897</span>
                <Copy size={14} className="text-primary" />
              </div>

              <p className="text-gray-400 text-sm leading-relaxed">
                Nghệ sĩ kỹ thuật số chuyên về phong cách siêu thực và trừu tượng. Sáng tạo là sự sống.
              </p>

              <div className="flex justify-center gap-4">
                <button className="p-2 text-gray-400 hover:text-primary transition-colors"><Twitter size={18} /></button>
                <button className="p-2 text-gray-400 hover:text-primary transition-colors"><Facebook size={18} /></button>
                <button className="p-2 text-gray-400 hover:text-primary transition-colors"><Instagram size={18} /></button>
              </div>

              <div className="pt-6 border-t border-white/5">
                <button className="w-full bg-primary hover:bg-primary-hover py-3 rounded-xl font-bold transition-all">
                  Theo dõi
                </button>
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <div className="lg:col-span-3 pt-24 lg:pt-0">
            <div className="flex flex-wrap items-center justify-between mb-12 gap-8">
              <div className="flex border-b border-white/5 gap-8">
                {[
                  { id: "created", name: "Đã tạo" },
                  { id: "owned", name: "Sở hữu" },
                  { id: "collections", name: "Bộ sưu tập" },
                  { id: "liked", name: "Yêu thích" }
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`pb-4 font-bold transition-all relative ${
                      activeTab === tab.id ? "text-white" : "text-gray-400 hover:text-white"
                    }`}
                  >
                    {tab.name}
                    {activeTab === tab.id && <motion.div layoutId="author-tab-underline" className="absolute bottom-0 left-0 w-full h-0.5 bg-primary" />}
                  </button>
                ))}
              </div>

              <div className="flex gap-4">
                 <div className="text-center px-6 border-r border-white/5">
                    <p className="text-2xl font-bold">12.4k</p>
                    <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Followers</p>
                 </div>
                 <div className="text-center px-6">
                    <p className="text-2xl font-bold">842</p>
                    <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Following</p>
                 </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {authorNfts.map((item) => (
                <div key={item.id} className="card-nft group">
                  <Link to={`/item/${item.id}`}>
                    <div className="relative mb-6 overflow-hidden rounded-xl aspect-square">
                      <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                      <div className="absolute top-3 right-3 bg-dark/60 backdrop-blur-md px-3 py-1 rounded-lg flex items-center gap-1">
                        <Heart size={14} className="text-accent-pink fill-accent-pink" />
                        <span className="text-xs font-bold">{item.likes}</span>
                      </div>
                    </div>
                    <h4 className="font-bold text-lg mb-2 truncate">{item.title}</h4>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-400">Giá hiện tại</span>
                      <span className="text-primary font-bold">{item.price}</span>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthorProfile;
