import React from 'react';
import { Heart, RefreshCw, ShoppingBag } from 'lucide-react';

const CATEGORIES = ["Tất cả", "Nghệ thuật", "Âm nhạc", "Tên miền", "Thế giới ảo", "Thẻ giao dịch", "Sưu tầm"];

const PICKS = [
  { id: 1, title: "The Renaiance Master", author: "SalvadorDali", price: "4.89 ETH", image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=400&h=400&fit=crop", likes: 100 },
  { id: 2, title: "Modern Abstract Girl", author: "Trista_R_W", price: "4.89 ETH", image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=400&h=400&fit=crop", likes: 220 },
  { id: 3, title: "Living in the Deep Blue", author: "Freddie_M", price: "4.89 ETH", image: "https://images.unsplash.com/photo-1643101809754-43a91784ebec?q=80&w=400&h=400&fit=crop", likes: 90 },
  { id: 4, title: "The Flame of Hope", author: "Tyler_S", price: "4.89 ETH", image: "https://images.unsplash.com/photo-1634986666676-ec8fd927c23d?q=80&w=400&h=400&fit=crop", likes: 145 },
  { id: 5, title: "Geometric Universe", author: "Cosmos_K", price: "4.89 ETH", image: "https://images.unsplash.com/photo-1633167606207-d840b5070fc2?q=80&w=400&h=400&fit=crop", likes: 310 },
  { id: 6, title: "Digital Dreams", author: "Future_A", price: "4.89 ETH", image: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=400&h=400&fit=crop", likes: 180 },
  { id: 7, title: "Cyber Punk City", author: "Neon_J", price: "4.89 ETH", image: "https://images.unsplash.com/photo-1614728263952-84ea206f99b6?q=80&w=400&h=400&fit=crop", likes: 520 },
  { id: 8, title: "Ethereal Landscape", author: "Nature_B", price: "4.89 ETH", image: "https://images.unsplash.com/photo-1614730321146-b6fa6a46bac4?q=80&w=400&h=400&fit=crop", likes: 275 },
];

const TodaysPicks = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-12 gap-6">
          <h2 className="text-4xl font-bold">Gợi ý hôm nay</h2>

          <div className="flex flex-wrap items-center gap-3">
            {CATEGORIES.map((cat, idx) => (
              <button
                key={cat}
                className={`px-5 py-2 rounded-full text-sm font-bold border transition-all ${
                  idx === 0 ? "bg-primary border-primary" : "bg-transparent border-white/10 hover:border-primary hover:bg-primary/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PICKS.map((item) => (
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
                <div className="absolute inset-0 bg-dark/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                   <button className="flex items-center gap-2 bg-primary px-6 py-2 rounded-full font-bold transform translate-y-4 group-hover:translate-y-0 transition-transform">
                      <ShoppingBag size={18} />
                      Mua ngay
                   </button>
                </div>
              </div>

              <div className="flex items-center justify-between mb-4">
                <h4 className="font-bold text-lg truncate flex-1">{item.title}</h4>
                <span className="bg-primary px-2 py-0.5 rounded text-[10px] font-bold">BSC</span>
              </div>

              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-accent-purple"></div>
                  <div>
                    <p className="text-[10px] text-gray-400">Người tạo</p>
                    <p className="text-xs font-bold">@{item.author}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-gray-400">Giá hiện tại</p>
                  <p className="text-xs font-bold">{item.price}</p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-white/5">
                <button className="flex items-center gap-1 text-xs font-bold hover:text-primary transition-colors">
                  <RefreshCw size={14} />
                  Xem lịch sử
                </button>
                <button className="bg-transparent border border-primary hover:bg-primary text-xs font-bold px-4 py-2 rounded-lg transition-colors">
                  ĐẶT GIÁ
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button className="bg-transparent border-2 border-primary hover:bg-primary px-10 py-3 rounded-full font-bold transition-all">
            XEM THÊM
          </button>
        </div>
      </div>
    </section>
  );
};

export default TodaysPicks;
