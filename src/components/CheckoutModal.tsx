import React, { useState } from 'react';
import {
  X,
  CheckCircle2,
  QrCode,
  Banknote,
  Utensils,
  ShoppingBag,
  Truck,
  Send,
  Copy,
  Check,
  Search,
  User,
  Phone,
  MapPin,
} from 'lucide-react';
import { useStore, formatRupiah } from '../context/StoreContext';
import { Order, OrderType, PaymentMethod } from '../types';

export const CheckoutModal: React.FC = () => {
  const {
    cart,
    isCheckoutOpen,
    setIsCheckoutOpen,
    createOrder,
    adminWhatsapp,
    setIsTrackModalOpen,
    setActiveTrackedOrderId,
  } = useStore();

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [orderType, setOrderType] = useState<OrderType>('Pickup');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [tableNumber, setTableNumber] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('QRIS');
  const [notes, setNotes] = useState('');
  const [createdOrder, setCreatedOrder] = useState<Order | null>(null);
  const [copied, setCopied] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isCheckoutOpen) return null;

  const totalAmount = cart.reduce(
    (sum, item) => sum + (item?.price ?? 0) * (item?.quantity ?? 0),
    0
  );

  const handleClose = () => {
    setCreatedOrder(null);
    setErrorMsg('');
    setIsCheckoutOpen(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim()) {
      setErrorMsg('Mohon lengkapi Nama dan Nomor WhatsApp Anda.');
      return;
    }
    if (orderType === 'Delivery' && !deliveryAddress.trim()) {
      setErrorMsg('Mohon isi alamat lengkap pengantaran untuk pesanan Delivery.');
      return;
    }

    const order = createOrder({
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      orderType,
      deliveryAddress: orderType === 'Delivery' ? deliveryAddress.trim() : undefined,
      tableNumber: orderType === 'Dine-in' ? tableNumber.trim() || 'Reguler' : undefined,
      paymentMethod,
      notes: notes.trim() || undefined,
    });

    setCreatedOrder(order);
    setErrorMsg('');
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const buildWhatsAppUrl = (order: Order) => {
    const itemLines = order.items
      .map(
        (item, idx) =>
          `${idx + 1}. *${item.productName}* (${item.size}) x${item.quantity} = ${formatRupiah(
            (item?.price ?? 0) * (item?.quantity ?? 0)
          )}\n   • Gula: ${item.sugarLevel} | Es: ${item.iceLevel}${
            item.notes ? `\n   • Catatan: ${item.notes}` : ''
          }`
      )
      .join('\n');

    const text = `Halo Admin *GiriFresh Bireuen*! 🍊✨
Saya ingin konfirmasi pesanan minuman bulir pamelo:

*Kode Pesanan:* ${order.id}
*Nama:* ${order.customerName}
*No. WA:* ${order.customerPhone}
*Tipe Pesanan:* ${order.orderType}${
      order.orderType === 'Delivery' && order.deliveryAddress
        ? `\n*Alamat Antar:* ${order.deliveryAddress}`
        : ''
    }${
      order.orderType === 'Dine-in' && order.tableNumber
        ? `\n*Nomor Meja:* ${order.tableNumber}`
        : ''
    }
*Metode Bayar:* ${order.paymentMethod}

*Rincian Pesanan:*
${itemLines}

*Total Pembayaran:* *${formatRupiah(order.totalAmount)}*${
      order.notes ? `\n*Catatan Tambahan:* ${order.notes}` : ''
    }

Terima kasih! Mohon segera diproses ya 🙏`;

    return `https://wa.me/${adminWhatsapp}?text=${encodeURIComponent(text)}`;
  };

  const handleOpenTracker = (orderId: string) => {
    handleClose();
    setActiveTrackedOrderId(orderId);
    setIsTrackModalOpen(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div
        onClick={handleClose}
        className="fixed inset-0 bg-stone-900/60 backdrop-blur-xs transition-opacity"
      />

      <div className="relative w-full max-w-lg rounded-3xl bg-[#FBF9F5] border border-stone-200 shadow-2xl overflow-hidden z-10 my-8 max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="px-6 py-5 bg-gradient-to-r from-[#1E6B38] to-[#16522A] text-white flex items-center justify-between">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold">
              {createdOrder ? 'Pesanan Berhasil Dibuat!' : 'Checkout Pesanan GiriFresh'}
            </h2>
            <p className="text-xs text-emerald-100">
              {createdOrder
                ? 'Simpan kode pesanan Anda & kirim konfirmasi ke WhatsApp'
                : 'Lengkapi detail pemesanan Anda di bawah ini'}
            </p>
          </div>
          <button
            onClick={handleClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-5">
          {createdOrder ? (
            /* Order Confirmation View */
            <div className="space-y-5 text-center">
              <div className="w-16 h-16 rounded-full bg-[#E8F3EC] text-[#1E6B38] mx-auto flex items-center justify-center shadow-inner">
                <CheckCircle2 className="w-10 h-10 text-[#1E6B38]" />
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-stone-400">
                  Kode Pesanan Resmi Anda
                </span>
                <div className="mt-1.5 flex items-center justify-center gap-2">
                  <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E6B38] bg-[#E8F3EC] px-4 py-2 rounded-2xl border border-[#1E6B38]/20">
                    {createdOrder.id}
                  </span>
                  <button
                    onClick={() => handleCopyCode(createdOrder.id)}
                    className="p-3 rounded-2xl bg-white border border-stone-200 hover:bg-stone-100 text-stone-700 transition-colors"
                    title="Salin Kode Pesanan"
                  >
                    {copied ? (
                      <Check className="w-5 h-5 text-emerald-600" />
                    ) : (
                      <Copy className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>

              {/* QRIS Simulation Box if QRIS selected */}
              {createdOrder.paymentMethod === 'QRIS' && (
                <div className="p-4 rounded-2xl bg-white border-2 border-dashed border-[#1E6B38]/30 text-left space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#1E6B38] flex items-center gap-1.5">
                      <QrCode className="w-4 h-4" />
                      Pembayaran QRIS GiriFresh
                    </span>
                    <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
                      NMID: ID102400998877
                    </span>
                  </div>
                  <p className="text-xs text-stone-600">
                    Silakan scan QRIS GiriFresh di kasir/gerai atau lampirkan bukti bayar saat mengirim pesan WhatsApp konfirmasi di bawah ini.
                  </p>
                </div>
              )}

              {/* Order Summary Box */}
              <div className="p-4 rounded-2xl bg-white border border-stone-200 text-left space-y-2.5 text-xs">
                <div className="flex justify-between py-1 border-b border-stone-100">
                  <span className="text-stone-500">Pelanggan</span>
                  <span className="font-bold text-stone-800">
                    {createdOrder.customerName} ({createdOrder.customerPhone})
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-stone-100">
                  <span className="text-stone-500">Tipe & Pembayaran</span>
                  <span className="font-bold text-stone-800">
                    {createdOrder.orderType} • {createdOrder.paymentMethod}
                  </span>
                </div>
                <div className="space-y-1 pt-1">
                  <span className="text-stone-500 block font-medium">Item Pesanan:</span>
                  {createdOrder.items.map((item) => (
                    <div key={item.id} className="flex justify-between text-stone-700">
                      <span>
                        {item.productName} ({item.size}) x{item.quantity}
                      </span>
                      <span className="font-semibold">
                        {formatRupiah((item?.price ?? 0) * (item?.quantity ?? 0))}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between pt-2 border-t border-stone-200 text-sm">
                  <span className="font-bold text-stone-800">Total Bayar</span>
                  <span className="font-extrabold text-[#1E6B38]">
                    {formatRupiah(createdOrder.totalAmount)}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2.5 pt-2">
                <a
                  href={buildWhatsAppUrl(createdOrder)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-5 rounded-2xl bg-[#1E6B38] hover:bg-[#16522A] text-white font-bold text-sm shadow-lg flex items-center justify-center gap-2 transition-all"
                >
                  <Send className="w-4 h-4" />
                  <span>Kirim Konfirmasi ke WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={() => handleOpenTracker(createdOrder.id)}
                  className="w-full py-3 px-5 rounded-2xl bg-white hover:bg-stone-100 text-stone-700 border border-stone-200 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all"
                >
                  <Search className="w-4 h-4 text-[#F26D5B]" />
                  <span>Lacak Status Pesanan Ini</span>
                </button>
              </div>
            </div>
          ) : (
            /* Checkout Form */
            <form onSubmit={handleSubmit} className="space-y-4">
              {errorMsg && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
                  {errorMsg}
                </div>
              )}

              {/* Nama & No WA */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1.5">
                    Nama Lengkap *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Contoh: Cut Tari"
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-white border border-stone-200 text-sm focus:outline-none focus:border-[#1E6B38]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1.5">
                    Nomor WhatsApp *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="0812xxxxxxxx"
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-white border border-stone-200 text-sm focus:outline-none focus:border-[#1E6B38]"
                    />
                  </div>
                </div>
              </div>

              {/* Tipe Pesanan */}
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-2">
                  Tipe Pesanan *
                </label>
                <div className="grid grid-cols-3 gap-2.5">
                  {(
                    [
                      { type: 'Dine-in', icon: Utensils, desc: 'Minum di Tempat' },
                      { type: 'Pickup', icon: ShoppingBag, desc: 'Ambil Sendiri' },
                      { type: 'Delivery', icon: Truck, desc: 'Kurir Lokal' },
                    ] as const
                  ).map(({ type, icon: Icon, desc }) => {
                    const active = orderType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setOrderType(type)}
                        className={`p-3 rounded-2xl border text-left transition-all flex flex-col items-start gap-1 ${
                          active
                            ? 'bg-[#E8F3EC] border-[#1E6B38] text-[#1E6B38] ring-2 ring-[#1E6B38]/20'
                            : 'bg-white border-stone-200 text-stone-600 hover:bg-stone-50'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <div className="text-xs font-extrabold">{type}</div>
                        <div className="text-[10px] opacity-80">{desc}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Conditional Address / Table field */}
              {orderType === 'Delivery' && (
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1.5">
                    Alamat Pengantaran (Area Matang Geulumpang Dua & Bireuen) *
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
                    <textarea
                      rows={2}
                      required
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      placeholder="Nama jalan, gampong, patokan rumah/toko..."
                      className="w-full pl-10 pr-3.5 py-2 rounded-xl bg-white border border-stone-200 text-sm focus:outline-none focus:border-[#1E6B38]"
                    />
                  </div>
                </div>
              )}

              {orderType === 'Dine-in' && (
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1.5">
                    Nomor Meja / Area Duduk (Opsional)
                  </label>
                  <input
                    type="text"
                    value={tableNumber}
                    onChange={(e) => setTableNumber(e.target.value)}
                    placeholder="Contoh: Meja 03 / Gazebo Depan"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-stone-200 text-sm focus:outline-none focus:border-[#1E6B38]"
                  />
                </div>
              )}

              {/* Metode Pembayaran */}
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-2">
                  Metode Pembayaran *
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {(
                    [
                      {
                        method: 'QRIS',
                        icon: QrCode,
                        title: 'QRIS (Instan)',
                        sub: 'Scan semua E-Wallet & M-Banking',
                      },
                      {
                        method: 'Tunai',
                        icon: Banknote,
                        title: 'Tunai / Cash',
                        sub: 'Bayar di kasir atau saat diantar',
                      },
                    ] as const
                  ).map(({ method, icon: Icon, title, sub }) => {
                    const active = paymentMethod === method;
                    return (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setPaymentMethod(method)}
                        className={`p-3.5 rounded-2xl border text-left transition-all flex items-start gap-3 ${
                          active
                            ? 'bg-[#FDECE9] border-[#F26D5B] text-stone-900 ring-2 ring-[#F26D5B]/20'
                            : 'bg-white border-stone-200 text-stone-600 hover:bg-stone-50'
                        }`}
                      >
                        <div
                          className={`p-2 rounded-xl ${
                            active
                              ? 'bg-[#F26D5B] text-white'
                              : 'bg-stone-100 text-stone-600'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-extrabold">{title}</div>
                          <div className="text-[10px] text-stone-500 mt-0.5">{sub}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Catatan Pesanan */}
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1.5">
                  Catatan Pesanan (Opsional)
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Contoh: Minta sedotan ekstra, kantong terpisah..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-stone-200 text-sm focus:outline-none focus:border-[#1E6B38]"
                />
              </div>

              {/* Ringkasan Singkat */}
              <div className="p-4 rounded-2xl bg-white border border-stone-200 flex items-center justify-between">
                <div>
                  <span className="text-xs text-stone-500 block">
                    Total ({cart.reduce((s, i) => s + i.quantity, 0)} item)
                  </span>
                  <span className="text-lg font-extrabold text-[#1E6B38]">
                    {formatRupiah(totalAmount)}
                  </span>
                </div>
                <button
                  type="submit"
                  className="px-6 py-3.5 rounded-2xl bg-[#F26D5B] hover:bg-[#D95645] text-white font-bold text-sm shadow-coral transition-all active:scale-98"
                >
                  Buat Kode Pesanan
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
