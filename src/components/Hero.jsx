import React from 'react';
import { Rocket, FileText } from 'lucide-react';

const Hero = () => {
  return (
    <section className="pt-32 pb-20 overflow-hidden relative">
      {/* Decorative background gradients */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 blur-[120px] -z-10 rounded-full"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent-pink/10 blur-[100px] -z-10 rounded-full"></div>

      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 text-center lg:text-left">
            <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-6">
              Khám phá, tìm kiếm và bán các <br />
              <span className="nft-gradient-text">NFT Quái vật đặc biệt</span>
            </h1>
            <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto lg:mx-0">
              Thị trường cho các NFT nhân vật quái vật. Token không thể thay thế (NFT) là các token mã hóa duy nhất tồn tại trên blockchain.
            </p>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <button className="btn-primary flex items-center gap-2">
                <Rocket size={20} />
                Khám phá
              </button>
              <button className="bg-transparent border-2 border-white/20 hover:border-primary hover:bg-primary px-8 py-2 rounded-full font-bold transition-all flex items-center gap-2">
                <FileText size={20} />
                Tạo mới
              </button>
            </div>
          </div>

          <div className="flex-1 relative">
            <div className="relative z-10 animate-pulse-slow">
              <img
                src="https://img.freepik.com/free-vector/cyborg-arm-holding-glowing-digital-sphere_23-2148906979.jpg"
                alt="NFT Art"
                className="rounded-3xl shadow-2xl shadow-primary/20 w-full max-w-lg mx-auto transform hover:scale-105 transition-transform duration-500"
              />
            </div>
            {/* Float elements - simplified for now */}
            <div className="absolute -top-6 -right-6 bg-dark-lighter p-4 rounded-2xl border border-white/10 hidden sm:block animate-bounce-slow">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-accent-purple"></div>
                <div>
                  <p className="text-xs text-gray-400">Giá hiện tại</p>
                  <p className="font-bold">4.89 ETH</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
