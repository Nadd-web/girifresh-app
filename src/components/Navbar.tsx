import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Search, ShieldCheck, MapPin } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const Navbar: React.FC = () => {
  const { cart, setIsCartOpen, setIsTrackModalOpen } = useStore();
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="sticky top-0 z-40 bg-[#FBF9F5]/90 backdrop-blur-md border-b border-stone-200/80">
      {/* Top Location Banner */}
      <div className="bg-[#1E6B38] text-white text-xs py-1.5 px-4">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 font-medium">
            <MapPin className="w-3.5 h-3.5 text-[#F26D5B] shrink-0" />
            <span>UMKM Minuman Bulir Pamelo Asli — Matang Geulumpang Dua, Bireuen, Aceh</span>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-emerald-100">
            <span>Buka Setiap Hari: 09.00 – 22.00 WIB</span>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-3">
        <Link to="/" className="flex items-center gap-3 group">
          <img
            src="/logo-girifresh.jpg"
            alt="GiriFresh Logo"
            className="h-12 sm:h-14 w-auto object-contain mix-blend-multiply group-hover:scale-105 transition-transform"
          />
          <div className="hidden md:block border-l border-stone-200 pl-3">
            <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#E8F3EC] text-[#1E6B38]">
              Pamelo Drink
            </span>
            <p className="text-[11px] text-stone-500 font-medium mt-0.5">
              Sensasi Segarnya dalam Setiap Tegukan
            </p>
          </div>
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          {!isAdmin ? (
            <>
              <button
                onClick={() => setIsTrackModalOpen(true)}
                className="flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-stone-700 hover:text-[#1E6B38] bg-white hover:bg-[#E8F3EC]/60 border border-stone-200/90 transition-all shadow-sm"
              >
                <Search className="w-4 h-4 text-[#F26D5B]" />
                <span>Lacak Pesanan</span>
              </button>

              <Link
                to="/admin"
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold text-stone-600 hover:text-[#1E6B38] hover:bg-stone-200/50 transition-colors"
                title="Halaman Admin"
              >
                <ShieldCheck className="w-4 h-4 text-[#1E6B38]" />
                <span className="hidden md:inline">Admin</span>
              </Link>

              <button
                onClick={() => setIsCartOpen(true)}
                className="relative flex items-center gap-2 px-3.5 sm:px-4 py-2.5 rounded-xl bg-[#1E6B38] hover:bg-[#16522A] text-white font-semibold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all active:scale-95"
              >
                <ShoppingBag className="w-4 h-4" />
                <span className="hidden sm:inline">Keranjang</span>
                {totalItems > 0 && (
                  <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-[#F26D5B] text-white text-xs font-bold flex items-center justify-center shadow-sm">
                    {totalItems}
                  </span>
                )}
              </button>
            </>
          ) : (
            <Link
              to="/"
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-stone-100 text-[#1E6B38] border border-stone-200 font-semibold text-sm shadow-sm transition-all"
            >
              <span>← Kembali ke Halaman Pelanggan</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};
