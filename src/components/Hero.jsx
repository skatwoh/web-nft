import React from 'react';
import { Rocket, FileText, Image as ImageIcon, Wallet, Layout, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="pt-40 pb-24 overflow-hidden relative">
      {/* Decorative background gradients */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/20 blur-[150px] -z-10 rounded-full"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent-pink/10 blur-[120px] -z-10 rounded-full"></div>

      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-center lg:text-left"
          >
            <h1 className="text-5xl lg:text-8xl font-black leading-[1.1] mb-8">
              Khám phá, bán <br />
              và sưu tầm các <br />
              <span className="nft-gradient-text">NFT Đặc biệt</span>
            </h1>
            <p className="text-gray-400 text-xl mb-12 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
              Axies là thị trường NFT quái vật hàng đầu. Sở hữu các tài sản kỹ thuật số độc bản và tham gia vào cộng đồng Web3 sôi động nhất.
            </p>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6">
              <Link
                to="/explore"
                className="btn-primary flex items-center gap-3 px-10 py-4 text-lg"
              >
                <Rocket size={24} />
                Khám phá ngay
              </Link>
              <Link
                to="/create"
                className="bg-transparent border-2 border-white/20 hover:border-primary hover:bg-primary px-10 py-4 rounded-full font-bold transition-all flex items-center gap-3 text-lg"
              >
                <FileText size={24} />
                Tạo NFT
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-16 pt-12 border-t border-white/5 max-w-xl">
              {[
                { label: 'Vật phẩm', value: '420k+' },
                { label: 'Tác giả', value: '150k+' },
                { label: 'Giao dịch', value: '2.5M+' },
              ].map(stat => (
                <div key={stat.label}>
                  <p className="text-3xl font-black mb-1">{stat.value}</p>
                  <p className="text-gray-500 font-bold uppercase tracking-wider text-xs">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="flex-1 relative"
          >
            <div className="relative z-10 animate-float">
              <img
                src="https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=800&h=1000&fit=crop"
                alt="NFT Art"
                className="rounded-[40px] shadow-2xl shadow-primary/20 w-full max-w-lg mx-auto border-4 border-white/5"
              />

              {/* Float Cards */}
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-10 -left-10 bg-dark-card/90 backdrop-blur-xl p-6 rounded-3xl border border-white/10 hidden xl:flex items-center gap-4 shadow-2xl"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-green-500 to-emerald-400 flex items-center justify-center shadow-lg shadow-green-500/20">
                  <Award className="text-white" size={28} />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-bold uppercase">Trending Artist</p>
                  <p className="font-black text-lg">SalvadorDali</p>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-20 -right-10 bg-dark-card/90 backdrop-blur-xl p-6 rounded-3xl border border-white/10 hidden xl:flex items-center gap-4 shadow-2xl"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-primary to-purple-500 flex items-center justify-center shadow-lg shadow-primary/20">
                  <Wallet className="text-white" size={28} />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-bold uppercase">Current Bid</p>
                  <p className="font-black text-lg">4.89 ETH</p>
                </div>
              </motion.div>
            </div>

            {/* Background elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-white/5 rounded-full -z-10 opacity-50"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] border border-white/5 rounded-full -z-10 opacity-30"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
