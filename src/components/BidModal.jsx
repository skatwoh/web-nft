import React, { useState } from 'react';
import { X, Flame } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useToast } from '../context/ToastContext';

const BidModal = ({ isOpen, onClose, nft }) => {
  const [bidAmount, setBidAmount] = useState("");
  const { addToast } = useToast();

  if (!isOpen) return null;

  const handleSubmit = () => {
    if (!bidAmount || parseFloat(bidAmount) <= 0) {
      addToast("Vui lòng nhập số tiền hợp lệ", "error");
      return;
    }
    addToast(`Đã đặt giá ${bidAmount} ETH cho ${nft?.title}!`, "success");
    onClose();
    setBidAmount("");
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative bg-dark-card border border-white/10 w-full max-w-lg rounded-3xl p-8 shadow-2xl"
        >
          <button
            onClick={onClose}
            className="absolute top-6 right-6 text-gray-400 hover:text-white transition-colors"
          >
            <X size={24} />
          </button>

          <h2 className="text-3xl font-bold mb-2">Đặt giá thầu</h2>
          <p className="text-gray-400 mb-8">Bạn đang đặt giá cho <span className="text-white font-bold">{nft?.title}</span></p>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-bold mb-3 text-gray-400 uppercase tracking-wider">Số lượng ETH</label>
              <div className="relative">
                <input
                  type="number"
                  value={bidAmount}
                  onChange={(e) => setBidAmount(e.target.value)}
                  placeholder="0.00 ETH"
                  className="w-full bg-dark border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-primary transition-all text-white font-bold"
                />
                <div className="absolute right-6 top-1/2 -translate-y-1/2 text-primary font-bold">ETH</div>
              </div>
              <div className="flex justify-between mt-3 text-sm">
                <span className="text-gray-400">Số dư hiện tại:</span>
                <span className="font-bold">12.45 ETH</span>
              </div>
            </div>

            <div className="bg-dark/50 rounded-2xl p-6 space-y-3 border border-white/5">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Giá thầu tối thiểu</span>
                <span className="font-bold">0.01 ETH</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Phí dịch vụ</span>
                <span className="font-bold">0.001 ETH</span>
              </div>
              <div className="pt-3 border-t border-white/10 flex justify-between font-bold text-lg">
                <span>Tổng cộng</span>
                <span className="text-primary">{bidAmount ? (parseFloat(bidAmount) + 0.001).toFixed(3) : "0.000"} ETH</span>
              </div>
            </div>

            <button
              onClick={handleSubmit}
              className="w-full bg-primary hover:bg-primary-hover py-5 rounded-2xl font-bold text-lg shadow-xl shadow-primary/20 transition-all flex items-center justify-center gap-2"
            >
              <Flame size={20} className="fill-white" />
              Đặt giá ngay
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default BidModal;
