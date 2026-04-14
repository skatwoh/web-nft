import React from 'react';
import { Heart, Clock } from 'lucide-react';

const AUCTIONS = [
  {
    id: 1,
    title: "Hamlet Contemplates Contemplates",
    author: "SalvadorDali",
    price: "4.89 ETH",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=400&h=400&fit=crop",
    likes: 100
  },
  {
    id: 2,
    title: "Triumphant Awakening",
    author: "Trista_R_W",
    price: "4.89 ETH",
    image: "https://images.unsplash.com/photo-1643101809754-43a91784ebec?q=80&w=400&h=400&fit=crop",
    likes: 220
  },
  {
    id: 3,
    title: "Living in the Deep Blue",
    author: "Freddie_M",
    price: "4.89 ETH",
    image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=400&h=400&fit=crop",
    likes: 90
  },
  {
    id: 4,
    title: "The Flame of Hope",
    author: "Tyler_S",
    price: "4.89 ETH",
    image: "https://images.unsplash.com/photo-1634986666676-ec8fd927c23d?q=80&w=400&h=400&fit=crop",
    likes: 145
  }
];

const LiveAuctions = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl font-bold border-b-2 border-primary pb-2">Đấu giá trực tiếp</h2>
          <a href="#" className="text-primary hover:underline font-bold">Xem thêm</a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {AUCTIONS.map((item) => (
            <div key={item.id} className="card-nft group">
              <div className="relative mb-6 overflow-hidden rounded-xl">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 bg-dark/60 backdrop-blur-md px-3 py-1 rounded-lg flex items-center gap-1">
                  <Heart size={14} className="text-accent-pink fill-accent-pink" />
                  <span className="text-xs font-bold">{item.likes}</span>
                </div>
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-dark/80 backdrop-blur-md px-4 py-2 rounded-full flex items-center gap-2 border border-white/10">
                  <Clock size={16} className="text-primary" />
                  <span className="text-sm font-bold whitespace-nowrap">05 : 12 : 07 : 26</span>
                </div>
              </div>

              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent-purple"></div>
                <div>
                  <h4 className="font-bold text-lg truncate w-full">{item.title}</h4>
                  <p className="text-sm text-gray-400">@{item.author}</p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-white/5">
                <div>
                  <p className="text-xs text-gray-400 mb-1">Giá hiện tại</p>
                  <p className="font-bold text-primary">{item.price}</p>
                </div>
                <button className="bg-transparent border border-primary hover:bg-primary text-xs font-bold px-4 py-2 rounded-lg transition-colors">
                  ĐẶT GIÁ
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LiveAuctions;
