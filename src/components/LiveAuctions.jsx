import React, { useState, useEffect } from 'react';
import { Heart, Clock, Flame } from 'lucide-react';
import { NFTS } from '../data/nfts';
import BidModal from './BidModal';

const Timer = ({ expiryDate }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0, hours: 0, minutes: 0, seconds: 0
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = expiryDate - now;

      if (distance < 0) {
        clearInterval(timer);
      } else {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000)
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [expiryDate]);

  return (
    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-dark/80 backdrop-blur-md px-4 py-2 rounded-full flex items-center gap-2 border border-white/10">
      <Clock size={16} className="text-primary" />
      <span className="text-sm font-bold tabular-nums">
        {timeLeft.days}d : {timeLeft.hours}h : {timeLeft.minutes}m : {timeLeft.seconds}s
      </span>
    </div>
  );
};

const LiveAuctions = () => {
  const [selectedNft, setSelectedNft] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Use the first 4 NFTs as live auctions for demo
  const liveAuctions = NFTS.slice(0, 4).map((nft, idx) => ({
    ...nft,
    // Set different expiry times
    expiry: new Date().getTime() + (idx + 1) * 3600000 * 24
  }));

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl font-bold border-b-2 border-primary pb-2">Đấu giá trực tiếp</h2>
          <a href="#" className="text-primary hover:underline font-bold">Xem thêm</a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {liveAuctions.map((item) => (
            <div key={item.id} className="card-nft group">
              <div className="relative mb-6 overflow-hidden rounded-xl aspect-square">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 bg-dark/60 backdrop-blur-md px-3 py-1 rounded-lg flex items-center gap-1">
                  <Heart size={14} className="text-accent-pink fill-accent-pink" />
                  <span className="text-xs font-bold">{item.likes}</span>
                </div>
                <Timer expiryDate={item.expiry} />
              </div>

              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent-purple"></div>
                <div>
                  <h4 className="font-bold text-lg truncate w-full hover:text-primary transition-colors cursor-pointer">{item.title}</h4>
                  <p className="text-sm text-gray-400">@{item.author}</p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-white/5">
                <div>
                  <p className="text-xs text-gray-400 mb-1">Giá hiện tại</p>
                  <p className="font-bold text-primary">{item.price}</p>
                </div>
                <button
                  onClick={() => {
                    setSelectedNft(item);
                    setIsModalOpen(true);
                  }}
                  className="bg-transparent border border-primary hover:bg-primary text-xs font-bold px-4 py-2 rounded-lg transition-colors flex items-center gap-1"
                >
                  <Flame size={12} className="text-orange-500 fill-orange-500" />
                  ĐẶT GIÁ
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <BidModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        nft={selectedNft}
      />
    </section>
  );
};

export default LiveAuctions;
