import React, { useState } from 'react';
import { Upload, Image as ImageIcon, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { useToast } from '../context/ToastContext';

const CreateItem = () => {
  const [preview, setPreview] = useState(null);
  const [name, setName] = useState("");
  const { addToast } = useToast();

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleCreate = () => {
    if (!preview || !name) {
      addToast("Vui lòng điền đầy đủ thông tin và tải ảnh lên", "error");
      return;
    }
    addToast("Tạo NFT thành công! Đang chờ duyệt...", "success");
    // Reset form
    setPreview(null);
    setName("");
  };

  return (
    <div className="pt-32 pb-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl font-bold mb-10">Tạo vật phẩm mới</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Form */}
          <div className="lg:col-span-2 space-y-8">
            <div className="space-y-4">
              <label className="block text-xl font-bold">Tải lên tệp</label>
              <div className="relative border-2 border-dashed border-white/10 rounded-3xl p-12 flex flex-col items-center justify-center text-center hover:border-primary transition-colors group cursor-pointer">
                <input
                  type="file"
                  className="absolute inset-0 opacity-0 cursor-pointer"
                  onChange={handleFileChange}
                />
                <div className="bg-dark-card p-4 rounded-2xl mb-4 group-hover:scale-110 transition-transform">
                  <Upload className="text-primary" size={32} />
                </div>
                <p className="text-gray-400 font-medium">PNG, JPG, GIF, WEBP hoặc MP4. Tối đa 200MB.</p>
              </div>
            </div>

            <div className="space-y-4">
              <label className="block text-lg font-bold">Tên vật phẩm</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ví dụ: Digital Art Collection"
                className="w-full bg-dark-card border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-primary transition-all"
              />
            </div>

            <div className="space-y-4">
              <label className="block text-lg font-bold">Mô tả</label>
              <textarea
                rows="4"
                placeholder="Cung cấp mô tả chi tiết về vật phẩm của bạn"
                className="w-full bg-dark-card border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-primary transition-all resize-none"
              ></textarea>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-4">
                <label className="block text-lg font-bold">Giá (ETH)</label>
                <input
                  type="number"
                  placeholder="0.00"
                  step="0.01"
                  className="w-full bg-dark-card border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-primary transition-all"
                />
              </div>
              <div className="space-y-4">
                <label className="block text-lg font-bold">Tiền bản quyền (%)</label>
                <input
                  type="number"
                  placeholder="10"
                  className="w-full bg-dark-card border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-primary transition-all"
                />
              </div>
            </div>

            <button
              onClick={handleCreate}
              className="w-full bg-primary hover:bg-primary-hover py-5 rounded-2xl font-bold text-lg shadow-xl shadow-primary/20 transition-all"
            >
              Tạo vật phẩm
            </button>
          </div>

          {/* Preview */}
          <div className="lg:col-span-1">
            <h3 className="text-xl font-bold mb-6">Xem trước</h3>
            <div className="bg-dark-card border border-white/5 rounded-3xl p-4 sticky top-32">
              <div className="relative aspect-square rounded-2xl overflow-hidden mb-6 bg-white/5 flex items-center justify-center">
                {preview ? (
                  <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                ) : (
                  <ImageIcon size={64} className="text-white/10" />
                )}
                {preview && (
                  <button
                    onClick={() => setPreview(null)}
                    className="absolute top-3 right-3 bg-red-500 p-2 rounded-full text-white"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>
              <h4 className="font-bold text-lg mb-2 truncate">{name || "Tên vật phẩm"}</h4>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-primary"></div>
                  <span className="text-xs text-gray-400 font-bold">@you</span>
                </div>
                <div className="text-primary font-bold text-sm">0.00 ETH</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateItem;
