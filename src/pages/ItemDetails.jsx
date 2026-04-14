import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Heart, Share2, MoreHorizontal, ShoppingBag, Eye, History, Info, List } from 'lucide-react';
import { NFTS } from '../data/nfts';
import { motion } from 'framer-motion';
import BidModal from '../components/BidModal';

const ItemDetails = () => {
  const { id } = useParams();
  const nft = NFTS.find(item => item.id === parseInt(id)) || NFTS[0];
  const [activeTab, setActiveTab] = useState("bids");
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="pt-32 pb-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="rounded-3xl overflow-hidden border border-white/10"
          >
            <img src={nft.image} alt={nft.title} className="w-full h-auto object-cover" />
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div className="flex justify-between items-start">
              <h1 className="text-4xl md:text-5xl font-bold">{nft.title}</h1>
              <div className="flex gap-3">
                <button className="p-3 bg-dark-lighter border border-white/10 rounded-xl hover:bg-primary transition-colors"><Share2 size={20} /></button>
                <button className="p-3 bg-dark-lighter border border-white/10 rounded-xl hover:bg-primary transition-colors"><MoreHorizontal size={20} /></button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-sm">
              <div className="flex items-center gap-2 bg-dark-lighter border border-white/10 px-4 py-2 rounded-full">
                <Eye size={16} className="text-gray-400" />
                <span className="font-bold">2.5k views</span>
              </div>
              <div className="flex items-center gap-2 bg-dark-lighter border border-white/10 px-4 py-2 rounded-full">
                <Heart size={16} className="text-accent-pink fill-accent-pink" />
                <span className="font-bold">{nft.likes} likes</span>
              </div>
            </div>

            <div className="flex gap-12">
              <div className="space-y-2">
                <p className="text-gray-400 text-sm font-medium uppercase tracking-wider">Người tạo</p>
                <Link to="/author/1" className="flex items-center gap-3 group">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-primary to-purple-500"></div>
                  <span className="font-bold group-hover:text-primary transition-colors">@{nft.author}</span>
                </Link>
              </div>
              <div className="space-y-2">
                <p className="text-gray-400 text-sm font-medium uppercase tracking-wider">Chủ sở hữu</p>
                <div className="flex items-center gap-3 cursor-pointer group">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-accent-pink to-orange-500"></div>
                  <span className="font-bold group-hover:text-primary transition-colors">{nft.owner}</span>
                </div>
              </div>
            </div>

            <p className="text-gray-400 leading-relaxed text-lg">
              {nft.description}
            </p>

            <div className="bg-dark-card border border-white/10 rounded-3xl p-8">
              <div className="flex justify-between items-end mb-8">
                <div>
                  <p className="text-gray-400 text-sm font-medium mb-1">Giá hiện tại</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold">{nft.price}</span>
                    <span className="text-gray-400 font-bold">($15,432.12)</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-gray-400 text-sm font-medium mb-1">Thời gian còn lại</p>
                  <span className="text-xl font-bold">12h : 05m : 07s</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="bg-primary hover:bg-primary-hover py-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-xl shadow-primary/20 transition-all"
                >
                  <ShoppingBag size={20} />
                  Đặt giá thầu
                </button>
                <button className="bg-white text-dark hover:bg-gray-200 py-4 rounded-2xl font-bold transition-all">
                  Mua ngay
                </button>
              </div>
            </div>

            {/* Tabs */}
            <div className="space-y-6">
              <div className="flex border-b border-white/5 gap-8">
                {[
                  { id: "bids", name: "Lịch sử giá", icon: History },
                  { id: "info", name: "Thông tin", icon: Info },
                  { id: "provenance", name: "Nguồn gốc", icon: List }
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 pb-4 font-bold transition-all relative ${
                      activeTab === tab.id ? "text-white" : "text-gray-400 hover:text-white"
                    }`}
                  >
                    <tab.icon size={18} />
                    {tab.name}
                    {activeTab === tab.id && <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 w-full h-0.5 bg-primary" />}
                  </button>
                ))}
              </div>

              <div className="min-h-[200px]">
                {activeTab === "bids" && (
                  <div className="space-y-4">
                    {nft.bids.length > 0 ? nft.bids.map(bid => (
                      <div key={bid.id} className="flex items-center justify-between p-4 bg-dark-lighter rounded-2xl border border-white/5">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-full bg-gray-700"></div>
                          <div>
                            <p className="font-bold">@{bid.user} <span className="text-gray-400 font-medium">đã đặt giá</span></p>
                            <p className="text-xs text-gray-500">{bid.time}</p>
                          </div>
                        </div>
                        <p className="font-bold text-primary">{bid.amount}</p>
                      </div>
                    )) : (
                      <p className="text-gray-500 py-8 text-center">Chưa có giá thầu nào được đặt.</p>
                    )}
                  </div>
                )}
                {activeTab === "info" && (
                  <div className="grid grid-cols-2 gap-4">
                    {nft.properties.map((prop, i) => (
                      <div key={i} className="p-4 bg-dark-lighter rounded-2xl border border-white/5 text-center">
                        <p className="text-xs text-primary font-bold uppercase tracking-wider mb-1">{prop.type}</p>
                        <p className="font-bold">{prop.name}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <BidModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} nft={nft} />
    </div>
  );
};

export default ItemDetails;
