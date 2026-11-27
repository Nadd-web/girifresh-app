import React from 'react';
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight, Sparkles } from 'lucide-react';
import { useStore, formatRupiah } from '../context/StoreContext';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    setIsCheckoutOpen,
    updateCartQuantity,
    removeFromCart,
    clearCart,
  } = useStore();

  if (!isCartOpen) return null;

  const totalAmount = cart.reduce(
    (sum, item) => sum + (item?.price ?? 0) * (item?.quantity ?? 0),
    0
  );
  const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleProceedCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={() => setIsCartOpen(false)}
        className="fixed inset-0 bg-stone-900/50 backdrop-blur-xs transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#FBF9F5] shadow-2xl flex flex-col justify-between">
          {/* Header */}
          <div className="p-5 sm:p-6 bg-white border-b border-stone-200 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#E8F3EC] text-[#1E6B38] flex items-center justify-center">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-extrabold text-stone-900">Keranjang Segar</h2>
                <p className="text-xs text-stone-500 font-medium">
                  {totalQty} minuman dipilih
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 rounded-xl text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-20 h-20 rounded-full bg-[#FDECE9] text-[#F26D5B] flex items-center justify-center mb-4">
                  <ShoppingBag className="w-10 h-10 stroke-[1.5]" />
                </div>
                <h3 className="text-base font-bold text-stone-800 mb-1">
                  Keranjang Masih Kosong
                </h3>
                <p className="text-xs text-stone-500 max-w-xs mb-6">
                  Yuk pilih kesegaran GiriFresh Classic atau GiriFresh Sparkling dengan bulir pamelo asli!
                </p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="px-5 py-2.5 rounded-xl bg-[#1E6B38] text-white text-xs font-bold shadow-md hover:bg-[#16522A] transition-all"
                >
                  Lihat Menu GiriFresh
                </button>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between text-xs text-stone-500 pb-1">
                  <span>Daftar Pesanan Anda</span>
                  <button
                    onClick={clearCart}
                    className="text-red-600 hover:underline font-semibold flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Kosongkan
                  </button>
                </div>

                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-2xl bg-white border border-stone-200/80 shadow-xs space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span
                          className={`inline-block text-[10px] font-bold uppercase px-2 py-0.5 rounded-md mb-1 ${
                            item.category === 'Sparkling'
                              ? 'bg-[#FDECE9] text-[#D95645]'
                              : 'bg-[#E8F3EC] text-[#1E6B38]'
                          }`}
                        >
                          {item.size}
                        </span>
                        <h4 className="font-bold text-stone-900 text-sm">
                          {item.productName}
                        </h4>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-stone-400 hover:text-red-500 p-1 transition-colors"
                        title="Hapus item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex flex-wrap gap-1.5 text-[11px] text-stone-600">
                      <span className="px-2 py-0.5 rounded-md bg-stone-100 font-medium">
                        Gula: {item.sugarLevel}
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-stone-100 font-medium">
                        Es: {item.iceLevel}
                      </span>
                    </div>

                    {item.notes && (
                      <p className="text-xs italic text-stone-500 bg-amber-50/70 px-2.5 py-1.5 rounded-lg border border-amber-200/60">
                        Catatan: "{item.notes}"
                      </p>
                    )}

                    <div className="pt-2 border-t border-stone-100 flex items-center justify-between">
                      <div>
                        <span className="text-xs text-stone-400 block">
                          {formatRupiah(item?.price ?? 0)} x {item?.quantity ?? 0}
                        </span>
                        <span className="text-sm font-extrabold text-[#1E6B38]">
                          {formatRupiah((item?.price ?? 0) * (item?.quantity ?? 0))}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 bg-stone-100 rounded-xl p-1 border border-stone-200">
                        <button
                          onClick={() => updateCartQuantity(item.id, -1)}
                          className="w-7 h-7 rounded-lg bg-white text-stone-700 hover:text-[#1E6B38] flex items-center justify-center shadow-xs"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-6 text-center font-bold text-xs text-stone-800">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateCartQuantity(item.id, 1)}
                          className="w-7 h-7 rounded-lg bg-white text-stone-700 hover:text-[#1E6B38] flex items-center justify-center shadow-xs"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>

          {/* Footer Checkout */}
          {cart.length > 0 && (
            <div className="p-5 sm:p-6 bg-white border-t border-stone-200 space-y-4">
              <div className="p-3 rounded-xl bg-[#E8F3EC]/70 border border-[#1E6B38]/15 flex items-center gap-2.5 text-xs text-[#1E6B38] font-medium">
                <Sparkles className="w-4 h-4 shrink-0 text-[#F26D5B]" />
                <span>Диbuat fresh saat pesanan masuk dari buah pamelo pilihan!</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-stone-600">Total Pembayaran</span>
                <span className="text-xl font-extrabold text-[#1E6B38]">
                  {formatRupiah(totalAmount)}
                </span>
              </div>

              <button
                onClick={handleProceedCheckout}
                className="w-full py-3.5 px-5 rounded-2xl bg-[#F26D5B] hover:bg-[#D95645] text-white font-bold text-sm shadow-coral flex items-center justify-center gap-2 transition-all active:scale-98"
              >
                <span>Lanjut ke Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
