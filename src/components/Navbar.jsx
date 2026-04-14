import React, { useState, useEffect } from 'react';
import { Search, Wallet, User, LogOut, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useWallet } from '../context/WalletContext';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const { account, isConnecting, connectWallet, disconnectWallet } = useWallet();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Trang chủ', path: '/' },
    { name: 'Khám phá', path: '/explore' },
    { name: 'Tạo mới', path: '/create' },
    { name: 'Liên hệ', path: '/contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      isScrolled ? 'bg-dark/90 backdrop-blur-lg py-3 border-b border-white/10' : 'bg-transparent py-5'
    }`}>
      <div className="container mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-gradient-to-tr from-primary to-accent-pink rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform">
            <span className="font-bold text-xl">A</span>
          </div>
          <span className="text-2xl font-bold tracking-wider hidden sm:block">AXIES</span>
        </Link>

        {/* Desktop Nav Links */}
        <ul className="hidden md:flex items-center gap-8 font-bold">
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link
                to={link.path}
                className={`transition-colors relative py-2 ${
                  location.pathname === link.path ? 'text-primary' : 'hover:text-primary'
                }`}
              >
                {link.name}
                {location.pathname === link.path && (
                  <motion.div
                    layoutId="nav-underline"
                    className="absolute bottom-0 left-0 w-full h-0.5 bg-primary"
                  />
                )}
              </Link>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center bg-dark-lighter border border-white/10 rounded-full px-4 py-2 w-48 xl:w-64 focus-within:border-primary transition-all">
            <input
              type="text"
              placeholder="Tìm kiếm..."
              className="bg-transparent border-none outline-none text-sm w-full"
            />
            <Search size={18} className="text-gray-400" />
          </div>

          {account ? (
            <div className="relative group">
              <button className="flex items-center gap-2 bg-dark-lighter border border-white/10 px-4 py-2 rounded-full font-bold">
                <div className="w-6 h-6 rounded-full bg-gradient-to-r from-primary to-purple-500"></div>
                <span className="text-xs">{account}</span>
              </button>
              <div className="absolute right-0 mt-2 w-48 bg-dark-card border border-white/10 rounded-xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                <button className="flex items-center gap-2 w-full px-4 py-2 hover:bg-white/5 text-sm transition-colors">
                  <User size={16} /> Hồ sơ
                </button>
                <button
                  onClick={disconnectWallet}
                  className="flex items-center gap-2 w-full px-4 py-2 hover:bg-white/5 text-sm text-red-400 transition-colors"
                >
                  <LogOut size={16} /> Đăng xuất
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={connectWallet}
              disabled={isConnecting}
              className="flex items-center gap-2 bg-primary hover:bg-primary-hover text-white px-5 py-2 rounded-full font-bold transition-all disabled:opacity-50"
            >
              <Wallet size={20} />
              <span className="hidden sm:inline">{isConnecting ? 'Đang kết nối...' : 'Kết nối ví'}</span>
            </button>
          )}

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-dark-lighter border-b border-white/10 overflow-hidden"
          >
            <ul className="p-4 space-y-4 font-bold">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`block py-2 ${location.pathname === link.path ? 'text-primary' : ''}`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
              <div className="pt-4 border-t border-white/10">
                <div className="flex items-center bg-dark border border-white/10 rounded-full px-4 py-2">
                  <input
                    type="text"
                    placeholder="Tìm kiếm..."
                    className="bg-transparent border-none outline-none text-sm w-full text-white"
                  />
                  <Search size={18} className="text-gray-400" />
                </div>
              </div>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
