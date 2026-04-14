import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Tag, Heart, UserPlus, ArrowRight } from 'lucide-react';

const ACTIVITIES = [
  { id: 1, type: 'sale', item: 'Hamlet Contemplates', price: '4.89 ETH', from: 'SalvadorDali', to: 'Alex_99', time: '2 phút trước', image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=100&h=100&fit=crop' },
  { id: 2, type: 'bid', item: 'Triumphant Awakening', price: '4.50 ETH', from: 'NFT_King', to: '', time: '15 phút trước', image: 'https://images.unsplash.com/photo-1643101809754-43a91784ebec?q=80&w=100&h=100&fit=crop' },
  { id: 3, type: 'like', item: 'Living in the Deep Blue', price: '', from: 'Sea_Lover', to: '', time: '30 phút trước', image: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=100&h=100&fit=crop' },
  { id: 4, type: 'listing', item: 'Geometric Universe', price: '2.50 ETH', from: 'Cosmos_K', to: '', time: '1 giờ trước', image: 'https://images.unsplash.com/photo-1633167606207-d840b5070fc2?q=80&w=100&h=100&fit=crop' },
  { id: 5, type: 'follow', item: '', price: '', from: 'Alex_99', to: 'SalvadorDali', time: '2 giờ trước', image: '' },
];

const Activity = () => {
  return (
    <div className="pt-32 pb-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl font-bold mb-10">Hoạt động gần đây</h1>

        <div className="space-y-4">
          {ACTIVITIES.map((activity, idx) => (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-dark-card border border-white/5 rounded-2xl p-6 flex items-center gap-6 hover:border-primary/30 transition-all"
            >
              <div className={`p-4 rounded-xl ${
                activity.type === 'sale' ? 'bg-green-500/10 text-green-500' :
                activity.type === 'bid' ? 'bg-primary/10 text-primary' :
                activity.type === 'like' ? 'bg-accent-pink/10 text-accent-pink' :
                activity.type === 'listing' ? 'bg-orange-500/10 text-orange-500' :
                'bg-purple-500/10 text-purple-500'
              }`}>
                {activity.type === 'sale' && <ShoppingCart size={24} />}
                {activity.type === 'bid' && <Tag size={24} />}
                {activity.type === 'like' && <Heart size={24} />}
                {activity.type === 'listing' && <Tag size={24} />}
                {activity.type === 'follow' && <UserPlus size={24} />}
              </div>

              {activity.image && (
                <div className="w-16 h-16 rounded-xl overflow-hidden hidden sm:block">
                  <img src={activity.image} alt="" className="w-full h-full object-cover" />
                </div>
              )}

              <div className="flex-1">
                <p className="font-bold text-lg">
                  <span className="text-primary hover:underline cursor-pointer">{activity.from}</span>
                  {activity.type === 'sale' && ` đã mua ${activity.item} từ `}
                  {activity.type === 'bid' && ` đã đặt giá cho ${activity.item}`}
                  {activity.type === 'like' && ` đã thích ${activity.item}`}
                  {activity.type === 'listing' && ` đã niêm yết ${activity.item}`}
                  {activity.type === 'follow' && ` đã theo dõi `}
                  <span className="text-primary hover:underline cursor-pointer">{activity.to}</span>
                </p>
                <p className="text-gray-400 text-sm">{activity.time}</p>
              </div>

              {activity.price && (
                <div className="text-right">
                  <p className="font-bold text-lg text-primary">{activity.price}</p>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button className="bg-transparent border-2 border-primary hover:bg-primary px-8 py-3 rounded-full font-bold transition-all">
            Xem tất cả hoạt động
          </button>
        </div>
      </div>
    </div>
  );
};

export default Activity;
