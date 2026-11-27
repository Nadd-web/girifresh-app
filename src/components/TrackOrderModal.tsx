import React, { useState, useEffect } from 'react';
import {
  X,
  Search,
  Clock,
  CheckCircle2,
  PackageCheck,
  ChefHat,
  XCircle,
  Send,
  Sparkles,
} from 'lucide-react';
import { useStore, formatRupiah } from '../context/StoreContext';
import { Order, OrderStatus } from '../types';

const STATUS_STEPS: { status: OrderStatus; label: string; icon: React.ElementType }[] = [
  { status: 'Menunggu Konfirmasi', label: 'Menunggu Konfirmasi', icon: Clock },
  { status: 'Sedang Diproses', label: 'Diracik Segar', icon: ChefHat },
  { status: 'Siap Diambil / Dikirim', label: 'Siap Diambil / Dikirim', icon: PackageCheck },
  { status: 'Selesai', label: 'Pesanan Selesai', icon: CheckCircle2 },
];

export const TrackOrderModal: React.FC = () => {
  const {
    orders,
    isTrackModalOpen,
    setIsTrackModalOpen,
    activeTrackedOrderId,
    setActiveTrackedOrderId,
    adminWhatsapp,
  } = useStore();

  const [query, setQuery] = useState('');

  useEffect(() => {
    if (activeTrackedOrderId) {
      setQuery(activeTrackedOrderId);
    } else if (orders.length > 0 && !query) {
      setQuery(orders[0].id);
    }
  }, [activeTrackedOrderId, isTrackModalOpen]);

  if (!isTrackModalOpen) return null;

  const matchedOrder: Order | undefined = orders.find(
    (o) =>
      o.id.toLowerCase() === query.trim().toLowerCase() ||
      o.customerPhone.replace(/\D/g, '').endsWith(query.trim().replace(/\D/g, '')) &&
        query.trim().length >= 6
  );

  const getStepIndex = (status: OrderStatus) => {
    if (status === 'Dibatalkan') return -1;
    return STATUS_STEPS.findIndex((s) => s.status === status);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div
        onClick={() => setIsTrackModalOpen(false)}
        className="fixed inset-0 bg-stone-900/60 backdrop-blur-xs transition-opacity"
      />

      <div className="relative w-full max-w-lg rounded-3xl bg-[#FBF9F5] border border-stone-200 shadow-2xl overflow-hidden z-10 my-8">
        {/* Header */}
        <div className="px-6 py-5 bg-[#1E6B38] text-white flex items-center justify-between">
          <div>
            <h2 className="text-lg font-extrabold flex items-center gap-2">
              <Search className="w-5 h-5 text-[#F26D5B]" />
              <span>Lacak Status Pesanan</span>
            </h2>
            <p className="text-xs text-emerald-100 mt-0.5">
              Masukkan Kode Pesanan (GF-YYYYMMDD-XXX) atau No. WhatsApp
            </p>
          </div>
          <button
            onClick={() => setIsTrackModalOpen(false)}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
          {/* Search Input */}
          <div className="space-y-2">
            <div className="relative">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveTrackedOrderId(e.target.value);
                }}
                placeholder="Contoh: GF-20261126-001 atau 0812..."
                className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white border border-stone-200 text-sm font-semibold focus:outline-none focus:border-[#1E6B38] shadow-xs"
              />
            </div>

            {/* Quick Pick Recent Orders */}
            {orders.length > 0 && (
              <div className="flex items-center gap-1.5 flex-wrap pt-1">
                <span className="text-[11px] text-stone-400 font-medium">
                  Pesanan Terbaru:
                </span>
                {orders.slice(0, 3).map((o) => (
                  <button
                    key={o.id}
                    type="button"
                    onClick={() => setQuery(o.id)}
                    className={`text-[11px] font-bold px-2.5 py-1 rounded-lg border transition-colors ${
                      query.toLowerCase() === o.id.toLowerCase()
                        ? 'bg-[#1E6B38] text-white border-[#1E6B38]'
                        : 'bg-white text-stone-600 border-stone-200 hover:bg-stone-100'
                    }`}
                  >
                    {o.id}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Result Area */}
          {matchedOrder ? (
            <div className="p-5 rounded-2xl bg-white border border-stone-200 shadow-xs space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-stone-100">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400 block">
                    Kode Pesanan
                  </span>
                  <h3 className="text-lg font-extrabold text-[#1E6B38]">
                    {matchedOrder.id}
                  </h3>
                  <p className="text-xs text-stone-500">
                    {matchedOrder.customerName} • {matchedOrder.orderType}
                  </p>
                </div>

                <div className="text-right">
                  <span
                    className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold ${
                      matchedOrder.paymentStatus === 'Lunas'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {matchedOrder.paymentMethod} • {matchedOrder.paymentStatus}
                  </span>
                  <p className="text-[11px] text-stone-400 mt-1">
                    {new Date(matchedOrder.createdAt).toLocaleTimeString('id-ID', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}{' '}
                    WIB
                  </p>
                </div>
              </div>

              {/* Status Timeline */}
              {matchedOrder.orderStatus === 'Dibatalkan' ? (
                <div className="p-4 rounded-2xl bg-red-50 border border-red-200 flex items-center gap-3 text-red-700">
                  <XCircle className="w-6 h-6 shrink-0" />
                  <div>
                    <div className="font-bold text-sm">Pesanan Dibatalkan</div>
                    <p className="text-xs opacity-90">
                      Silakan hubungi admin GiriFresh jika ada pertanyaan.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-bold text-stone-600">
                    <span>Progres Pesanan Real-Time</span>
                    <span className="text-[#1E6B38] flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-[#F26D5B]" />
                      {matchedOrder.orderStatus}
                    </span>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {STATUS_STEPS.map((step, index) => {
                      const currentIndex = getStepIndex(matchedOrder.orderStatus);
                      const isDone = index <= currentIndex;
                      const isCurrent = index === currentIndex;
                      const Icon = step.icon;
                      return (
                        <div
                          key={step.status}
                          className={`p-2.5 rounded-xl border text-center flex flex-col items-center gap-1.5 transition-all ${
                            isCurrent
                              ? 'bg-[#E8F3EC] border-[#1E6B38] text-[#1E6B38] ring-2 ring-[#1E6B38]/20'
                              : isDone
                              ? 'bg-emerald-50/60 border-emerald-200 text-emerald-700'
                              : 'bg-stone-50 border-stone-200 text-stone-400'
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                          <span className="text-[10px] font-bold leading-tight">
                            {step.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Order Items */}
              <div className="space-y-2 pt-2 border-t border-stone-100">
                <span className="text-xs font-bold text-stone-500 uppercase tracking-wider">
                  Rincian Minuman
                </span>
                {matchedOrder.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between text-xs py-1.5 border-b border-stone-100 last:border-0"
                  >
                    <div>
                      <span className="font-bold text-stone-800">
                        {item.productName} ({item.size})
                      </span>{' '}
                      <span className="text-[#F26D5B] font-bold">x{item.quantity}</span>
                      <div className="text-[11px] text-stone-500">
                        Gula: {item.sugarLevel} • Es: {item.iceLevel}
                      </div>
                    </div>
                    <span className="font-bold text-stone-800">
                      {formatRupiah((item?.price ?? 0) * (item?.quantity ?? 0))}
                    </span>
                  </div>
                ))}

                <div className="flex items-center justify-between pt-2 text-sm font-extrabold text-[#1E6B38]">
                  <span>Total Pembayaran</span>
                  <span>{formatRupiah(matchedOrder.totalAmount)}</span>
                </div>
              </div>

              <a
                href={`https://wa.me/${adminWhatsapp}?text=${encodeURIComponent(
                  `Halo Admin GiriFresh, saya ingin menanyakan status pesanan dengan kode *${matchedOrder.id}* atas nama *${matchedOrder.customerName}*.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-xl bg-stone-100 hover:bg-[#E8F3EC] text-[#1E6B38] font-bold text-xs flex items-center justify-center gap-2 transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Hubungi Admin via WhatsApp</span>
              </a>
            </div>
          ) : (
            <div className="p-8 rounded-2xl bg-white border border-stone-200 text-center space-y-2">
              <p className="text-sm font-bold text-stone-700">
                Pesanan Tidak Ditemukan
              </p>
              <p className="text-xs text-stone-500">
                Pastikan Kode Pesanan (contoh: GF-YYYYMMDD-001) atau Nomor WhatsApp sudah sesuai.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
