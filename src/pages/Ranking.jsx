import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

const RANKINGS = [
  { id: 1, author: "SalvadorDali", volume: "12,405.2 ETH", change: "+12.5%", floor: "0.85 ETH", owners: "5.2k", items: "12.4k", image: "https://i.pravatar.cc/150?u=1" },
  { id: 2, author: "Trista_R_W", volume: "10,200.5 ETH", change: "+8.2%", floor: "0.45 ETH", owners: "3.8k", items: "8.2k", image: "https://i.pravatar.cc/150?u=2" },
  { id: 3, author: "Freddie_M", volume: "8,450.2 ETH", change: "-2.4%", floor: "1.20 ETH", owners: "2.1k", items: "4.5k", image: "https://i.pravatar.cc/150?u=3" },
  { id: 4, author: "Tyler_S", volume: "7,800.0 ETH", change: "+15.0%", floor: "0.30 ETH", owners: "6.4k", items: "15.0k", image: "https://i.pravatar.cc/150?u=4" },
  { id: 5, author: "Cosmos_K", volume: "6,500.8 ETH", change: "+5.4%", floor: "0.95 ETH", owners: "1.9k", items: "3.2k", image: "https://i.pravatar.cc/150?u=5" },
  { id: 6, author: "Neon_J", volume: "5,400.2 ETH", change: "-5.8%", floor: "0.15 ETH", owners: "12.0k", items: "25.0k", image: "https://i.pravatar.cc/150?u=6" },
  { id: 7, author: "Nature_B", volume: "4,200.5 ETH", change: "+1.2%", floor: "0.75 ETH", owners: "2.5k", items: "5.0k", image: "https://i.pravatar.cc/150?u=7" },
  { id: 8, author: "Matt_Damy", volume: "3,800.0 ETH", change: "+20.4%", floor: "2.50 ETH", owners: "850", items: "1.2k", image: "https://i.pravatar.cc/150?u=8" },
];

const Ranking = () => {
  return (
    <div className="pt-32 pb-20">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold mb-10">Bảng xếp hạng</h1>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-separate border-spacing-y-4">
            <thead>
              <tr className="text-gray-400 text-sm font-bold uppercase tracking-wider">
                <th className="px-6 py-4">Hạng</th>
                <th className="px-6 py-4">Tác giả</th>
                <th className="px-6 py-4">Tổng Volume</th>
                <th className="px-6 py-4">Thay đổi (24h)</th>
                <th className="px-6 py-4">Giá sàn</th>
                <th className="px-6 py-4">Chủ sở hữu</th>
                <th className="px-6 py-4">Vật phẩm</th>
              </tr>
            </thead>
            <tbody>
              {RANKINGS.map((item, idx) => (
                <motion.tr
                  key={item.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="bg-dark-card hover:bg-white/5 transition-colors cursor-pointer group"
                >
                  <td className="px-6 py-6 rounded-l-2xl font-bold text-xl">{idx + 1}</td>
                  <td className="px-6 py-6">
                    <div className="flex items-center gap-4">
                      <img src={item.image} alt="" className="w-12 h-12 rounded-xl object-cover" />
                      <span className="font-bold group-hover:text-primary transition-colors">{item.author}</span>
                    </div>
                  </td>
                  <td className="px-6 py-6 font-bold">{item.volume}</td>
                  <td className="px-6 py-6 font-bold">
                    <div className={`flex items-center gap-1 ${item.change.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
                      {item.change}
                      {item.change.startsWith('+') ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                    </div>
                  </td>
                  <td className="px-6 py-6 font-bold">{item.floor}</td>
                  <td className="px-6 py-6 font-medium text-gray-400">{item.owners}</td>
                  <td className="px-6 py-6 rounded-r-2xl font-medium text-gray-400">{item.items}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Ranking;
