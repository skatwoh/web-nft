import React from 'react';
import { Search, Wallet } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-dark/80 backdrop-blur-md border-b border-white/5">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-tr from-primary to-accent-pink rounded-xl flex items-center justify-center">
            <span className="font-bold text-xl">A</span>
          </div>
          <span className="text-2xl font-bold tracking-wider">AXIES</span>
        </div>

        {/* Nav Links */}
        <ul className="hidden md:flex items-center gap-8 font-semibold">
          <li className="text-primary hover:text-primary-hover cursor-pointer transition-colors">Trang chủ</li>
          <li className="hover:text-primary transition-colors cursor-pointer">Khám phá</li>
          <li className="hover:text-primary transition-colors cursor-pointer">Cộng đồng</li>
          <li className="hover:text-primary transition-colors cursor-pointer">Trang</li>
          <li className="hover:text-primary transition-colors cursor-pointer">Liên hệ</li>
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-6">
          <div className="hidden lg:flex items-center bg-dark-lighter border border-white/10 rounded-full px-4 py-2 w-64 focus-within:border-primary transition-all">
            <input
              type="text"
              placeholder="Tìm kiếm vật phẩm..."
              className="bg-transparent border-none outline-none text-sm w-full"
            />
            <Search size={18} className="text-gray-400" />
          </div>
          <button className="flex items-center gap-2 bg-transparent border-2 border-primary hover:bg-primary text-white px-5 py-2 rounded-full font-bold transition-all duration-300">
            <Wallet size={20} />
            <span>Kết nối ví</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
