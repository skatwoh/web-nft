import React from 'react';
import { motion } from 'framer-motion';
import { useWallet } from '../context/WalletContext';
import { useToast } from '../context/ToastContext';
import { useNavigate } from 'react-router-dom';

const WALLETS = [
  { name: "MetaMask", description: "Kết nối với ví MetaMask của bạn.", icon: "https://upload.wikimedia.org/wikipedia/commons/3/36/MetaMask_Fox.svg" },
  { name: "Bitski", description: "Bitski là một cách đơn giản để tạo ví.", icon: "https://v1.bitski.com/images/bitski-logo.png" },
  { name: "Fortmatic", description: "Trải nghiệm người dùng tốt nhất cho các ứng dụng.", icon: "https://fortmatic.com/static/fortmatic-logo-white.svg" },
  { name: "WalletConnect", description: "Giao thức mở để kết nối các ví với dApps.", icon: "https://walletconnect.com/walletconnect-logo.svg" },
  { name: "Coinbase Wallet", description: "Cách dễ nhất và an toàn nhất để sử dụng dApps.", icon: "https://avatars.githubusercontent.com/u/18060234?s=200&v=4" },
  { name: "Authereum", description: "Tài khoản dựa trên hợp đồng thông minh.", icon: "https://authereum.com/img/logo.svg" },
];

const ConnectWallet = () => {
  const { connectWallet } = useWallet();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const handleConnect = async (walletName) => {
    await connectWallet();
    addToast(`Kết nối với ${walletName} thành công!`, "success");
    navigate('/');
  };

  return (
    <div className="pt-32 pb-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl font-bold mb-4 text-center">Kết nối ví của bạn</h1>
        <p className="text-gray-400 text-center mb-12 max-w-lg mx-auto">
          Kết nối với một trong các nhà cung cấp ví có sẵn của chúng tôi hoặc tạo một ví mới.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WALLETS.map((wallet, idx) => (
            <motion.div
              key={wallet.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              onClick={() => handleConnect(wallet.name)}
              className="bg-dark-card border border-white/10 rounded-3xl p-8 text-center hover:border-primary transition-all cursor-pointer group"
            >
              <div className="w-16 h-16 mx-auto mb-6 bg-white/5 rounded-2xl p-3 flex items-center justify-center group-hover:scale-110 transition-transform">
                <img src={wallet.icon} alt={wallet.name} className="max-w-full max-h-full object-contain" />
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{wallet.name}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{wallet.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ConnectWallet;
