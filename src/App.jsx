import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Explore from './pages/Explore';
import CreateItem from './pages/CreateItem';
import ItemDetails from './pages/ItemDetails';
import AuthorProfile from './pages/AuthorProfile';
import Activity from './pages/Activity';
import Ranking from './pages/Ranking';
import ConnectWallet from './pages/ConnectWallet';
import Authors from './pages/Authors';
import { WalletProvider } from './context/WalletContext';
import { ToastProvider } from './context/ToastContext';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  return (
    <ToastProvider>
      <WalletProvider>
        <Router>
          <ScrollToTop />
          <div className="min-h-screen bg-dark text-white font-sans">
            <Navbar />
            <main>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/explore" element={<Explore />} />
                <Route path="/create" element={<CreateItem />} />
                <Route path="/activity" element={<Activity />} />
                <Route path="/ranking" element={<Ranking />} />
                <Route path="/connect" element={<ConnectWallet />} />
                <Route path="/authors" element={<Authors />} />
                <Route path="/item/:id" element={<ItemDetails />} />
                <Route path="/author/:id" element={<AuthorProfile />} />
              </Routes>
            </main>

            <footer className="py-12 border-t border-white/5 bg-dark-lighter/50">
              <div className="container mx-auto px-4 text-center">
                <div className="flex items-center justify-center gap-2 mb-6">
                  <div className="w-8 h-8 bg-gradient-to-tr from-primary to-accent-pink rounded-lg flex items-center justify-center">
                    <span className="font-bold text-lg">A</span>
                  </div>
                  <span className="text-xl font-bold tracking-wider uppercase">Axies</span>
                </div>
                <p className="text-gray-400 text-sm max-w-md mx-auto mb-8">
                  Thị trường kỹ thuật số đầu tiên và lớn nhất thế giới cho các bộ sưu tập tiền điện tử và NFT. Mua, bán và khám phá các vật phẩm kỹ thuật số độc quyền.
                </p>
                <div className="flex justify-center gap-8 text-sm font-bold text-gray-400">
                  <a href="#" className="hover:text-primary transition-colors">Điều khoản</a>
                  <a href="#" className="hover:text-primary transition-colors">Chính sách bảo mật</a>
                  <a href="#" className="hover:text-primary transition-colors">Trung tâm trợ giúp</a>
                </div>
                <p className="mt-8 text-xs text-gray-500">© 2024 Axies NFT Marketplace. Bảo lưu mọi quyền.</p>
              </div>
            </footer>
          </div>
        </Router>
      </WalletProvider>
    </ToastProvider>
  );
}

export default App;
