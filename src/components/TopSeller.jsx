import React from 'react';
import { CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const SELLERS = [
  { id: 1, name: "Crispin Berry", price: "214.2 ETH", image: "https://i.pravatar.cc/150?u=1" },
  { id: 2, name: "Samson Frost", price: "205.7 ETH", image: "https://i.pravatar.cc/150?u=2" },
  { id: 3, name: "Tommy Alarez", price: "189.2 ETH", image: "https://i.pravatar.cc/150?u=3" },
  { id: 4, name: "Windy_Sully", price: "176.5 ETH", image: "https://i.pravatar.cc/150?u=4" },
  { id: 5, name: "Monica_Laza", price: "159.2 ETH", image: "https://i.pravatar.cc/150?u=5" },
  { id: 6, name: "Matt_Damy", price: "148.9 ETH", image: "https://i.pravatar.cc/150?u=6" },
  { id: 7, name: "Crispin Berry", price: "214.2 ETH", image: "https://i.pravatar.cc/150?u=7" },
  { id: 8, name: "Samson Frost", price: "205.7 ETH", image: "https://i.pravatar.cc/150?u=8" },
  { id: 9, name: "Tommy Alarez", price: "189.2 ETH", image: "https://i.pravatar.cc/150?u=9" },
  { id: 10, name: "Windy_Sully", price: "176.5 ETH", image: "https://i.pravatar.cc/150?u=10" },
  { id: 11, name: "Monica_Laza", price: "159.2 ETH", image: "https://i.pravatar.cc/150?u=11" },
  { id: 12, name: "Matt_Damy", price: "148.9 ETH", image: "https://i.pravatar.cc/150?u=12" },
];

const TopSeller = () => {
  return (
    <section className="py-20 bg-dark-lighter/30">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold mb-12 text-center lg:text-left">Người bán hàng đầu</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {SELLERS.map((seller) => (
            <Link to={`/author/${seller.id}`} key={seller.id} className="flex items-center gap-4 p-4 bg-dark-card border border-white/5 rounded-2xl hover:border-primary/50 transition-all cursor-pointer group">
              <div className="relative">
                <img
                  src={seller.image}
                  alt={seller.name}
                  className="w-14 h-14 rounded-2xl object-cover"
                />
                <CheckCircle size={16} className="absolute -bottom-1 -right-1 text-white fill-primary" />
              </div>
              <div className="overflow-hidden">
                <h4 className="font-bold text-sm truncate group-hover:text-primary transition-colors">{seller.name}</h4>
                <p className="text-xs text-gray-400">{seller.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TopSeller;
