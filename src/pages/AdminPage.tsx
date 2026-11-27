import React, { useState } from 'react';
import {
  Lock,
  LogOut,
  ClipboardList,
  Package,
  CheckCircle2,
  Clock,
  Trash2,
  Plus,
  Edit3,
  RotateCcw,
  Search,
  DollarSign,
  AlertTriangle,
  X,
  Check,
  MessageSquare,
} from 'lucide-react';
import { useStore, formatRupiah } from '../context/StoreContext';
import {
  Order,
  OrderStatus,
  Product,
  ProductSize,
  ProductVariant,
} from '../types';

const DEFAULT_PIN = '1234';

const ORDER_STATUS_LIST: OrderStatus[] = [
  'Menunggu Konfirmasi',
  'Sedang Diproses',
  'Siap Diambil / Dikirim',
  'Selesai',
  'Dibatalkan',
];

const DEFAULT_SIZES: ProductSize[] = ['350ml Cup', '500ml Cup', '350ml Botol'];

export const AdminPage: React.FC = () => {
  const {
    products,
    orders,
    updateOrderStatus,
    updatePaymentStatus,
    deleteOrder,
    addProduct,
    updateProduct,
    deleteProduct,
    toggleProductSoldOut,
    updateProductStock,
    resetDemoData,
  } = useStore();

  // PIN Auth State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem('girifresh_admin_auth') === 'true';
  });
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');

  // Active Tab
  const [activeTab, setActiveTab] = useState<'orders' | 'menu'>('orders');

  // Order filters
  const [orderSearch, setOrderSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('Semua');

  // Product Form Modal State
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const [formName, setFormName] = useState('');
  const [formTagline, setFormTagline] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formCategory, setFormCategory] = useState<'Classic' | 'Sparkling' | 'Special'>('Classic');
  const [formBadge, setFormBadge] = useState('');
  const [formStock, setFormStock] = useState<number>(30);
  const [formSoldOut, setFormSoldOut] = useState<boolean>(false);
  const [formAccent, setFormAccent] = useState<'green' | 'coral'>('green');
  const [formHighlights, setFormHighlights] = useState<string>('100% Buah Asli, Kaya Vitamin C');
  const [formVariants, setFormVariants] = useState<ProductVariant[]>([
    { size: '350ml Cup', price: 10000 },
    { size: '500ml Cup', price: 13000 },
    { size: '350ml Botol', price: 15000 },
  ]);

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput === DEFAULT_PIN) {
      setIsAuthenticated(true);
      sessionStorage.setItem('girifresh_admin_auth', 'true');
      setPinError('');
      setPinInput('');
    } else {
      setPinError('PIN salah! Gunakan PIN default: 1234');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('girifresh_admin_auth');
  };

  const openAddProductModal = () => {
    setEditingProduct(null);
    setFormName('');
    setFormTagline('Kesegaran Bulir Pamelo Asli Bireuen');
    setFormDescription('');
    setFormCategory('Classic');
    setFormBadge('Menu Baru');
    setFormStock(30);
    setFormSoldOut(false);
    setFormAccent('green');
    setFormHighlights('Bulir Pamelo Melimpah, Tanpa Pengawet, Kaya Vitamin C');
    setFormVariants([
      { size: '350ml Cup', price: 12000 },
      { size: '500ml Cup', price: 15000 },
      { size: '350ml Botol', price: 16000 },
    ]);
    setIsProductModalOpen(true);
  };

  const openEditProductModal = (prod: Product) => {
    setEditingProduct(prod);
    setFormName(prod.name);
    setFormTagline(prod.tagline);
    setFormDescription(prod.description);
    setFormCategory(prod.category);
    setFormBadge(prod.badge || '');
    setFormStock(prod.dailyStock);
    setFormSoldOut(prod.isSoldOut);
    setFormAccent(prod.accentColor);
    setFormHighlights(prod.highlights.join(', '));

    // Ensure all 3 sizes exist in form
    const mappedVariants = DEFAULT_SIZES.map((sz) => {
      const found = prod.variants.find((v) => v.size === sz);
      return found ? { ...found } : { size: sz, price: 15000 };
    });
    setFormVariants(mappedVariants);
    setIsProductModalOpen(true);
  };

  const handleVariantPriceChange = (size: ProductSize, price: number) => {
    setFormVariants((prev) =>
      prev.map((v) => (v.size === size ? { ...v, price: Math.max(0, price) } : v))
    );
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const highlightsArray = formHighlights
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const payload = {
      name: formName.trim(),
      tagline: formTagline.trim(),
      description: formDescription.trim(),
      category: formCategory,
      badge: formBadge.trim() || undefined,
      variants: formVariants,
      dailyStock: formStock,
      isSoldOut: formSoldOut,
      accentColor: formAccent,
      highlights: highlightsArray.length > 0 ? highlightsArray : ['100% Buah Asli'],
    };

    if (editingProduct) {
      updateProduct({ ...payload, id: editingProduct.id });
    } else {
      addProduct(payload);
    }
    setIsProductModalOpen(false);
  };

  // PIN Login Screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-[calc(100vh-88px)] flex items-center justify-center p-4 bg-[#FBF9F5]">
        <div className="w-full max-w-md rounded-3xl bg-white border border-stone-200 shadow-xl p-7 sm:p-8 text-center space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-[#E8F3EC] text-[#1E6B38] mx-auto flex items-center justify-center shadow-inner">
            <Lock className="w-8 h-8" />
          </div>

          <div>
            <h1 className="text-2xl font-extrabold text-stone-900">
              Portal Admin GiriFresh
            </h1>
            <p className="text-xs sm:text-sm text-stone-500 mt-1">
              Masukkan PIN Keamanan untuk mengelola pesanan & stok harian (Default:{' '}
              <strong className="text-[#1E6B38]">1234</strong>)
            </p>
          </div>

          <form onSubmit={handlePinSubmit} className="space-y-4">
            {pinError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs font-bold">
                {pinError}
              </div>
            )}

            <input
              type="password"
              inputMode="numeric"
              maxLength={6}
              autoFocus
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              placeholder="••••"
              className="w-full text-center text-2xl tracking-[0.5em] font-extrabold py-3.5 px-4 rounded-2xl bg-stone-50 border border-stone-200 focus:outline-none focus:border-[#1E6B38] focus:bg-white"
            />

            <button
              type="submit"
              className="w-full py-3.5 px-6 rounded-2xl bg-[#1E6B38] hover:bg-[#16522A] text-white font-bold text-sm shadow-lg transition-all"
            >
              Masuk Dashboard Admin
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Filter Orders
  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(orderSearch.toLowerCase()) ||
      order.customerName.toLowerCase().includes(orderSearch.toLowerCase()) ||
      order.customerPhone.includes(orderSearch);
    const matchesStatus =
      statusFilter === 'Semua' || order.orderStatus === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Stats
  const totalRevenue = orders
    .filter((o) => o.paymentStatus === 'Lunas' && o.orderStatus !== 'Dibatalkan')
    .reduce((sum, o) => sum + o.totalAmount, 0);
  const pendingOrdersCount = orders.filter(
    (o) =>
      o.orderStatus === 'Menunggu Konfirmasi' || o.orderStatus === 'Sedang Diproses'
  ).length;

  return (
    <div className="min-h-screen bg-[#FBF9F5] pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 space-y-8">
        {/* Top Bar & Summary Metrics */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-stone-200/90 shadow-xs">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#F26D5B]">
              Dashboard Operasional UMKM
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900">
              Admin GiriFresh Bireuen
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={resetDemoData}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-bold transition-colors"
              title="Reset ke Data Awal"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Demo</span>
            </button>

            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 text-xs font-bold transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Keluar PIN</span>
            </button>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-white border border-stone-200/80 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#E8F3EC] text-[#1E6B38] flex items-center justify-center">
              <DollarSign className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs text-stone-500 font-medium">
                Pendapatan Terkonfirmasi (Lunas)
              </span>
              <div className="text-xl font-extrabold text-[#1E6B38]">
                {formatRupiah(totalRevenue)}
              </div>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-stone-200/80 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#FDECE9] text-[#F26D5B] flex items-center justify-center">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs text-stone-500 font-medium">
                Pesanan Aktif / Perlu Diproses
              </span>
              <div className="text-xl font-extrabold text-stone-900">
                {pendingOrdersCount} Pesanan
              </div>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-stone-200/80 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center">
              <Package className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs text-stone-500 font-medium">
                Total Varian Menu & Stok Harian
              </span>
              <div className="text-xl font-extrabold text-stone-900">
                {products.length} Menu ({products.reduce((s, p) => s + p.dailyStock, 0)}{' '}
                porsi)
              </div>
            </div>
          </div>
        </div>

        {/* 2 MAIN NAVIGATION TABS */}
        <div className="flex border-b border-stone-200 gap-3">
          <button
            onClick={() => setActiveTab('orders')}
            className={`pb-3.5 px-5 font-extrabold text-sm flex items-center gap-2 border-b-3 transition-all ${
              activeTab === 'orders'
                ? 'border-[#1E6B38] text-[#1E6B38]'
                : 'border-transparent text-stone-500 hover:text-stone-800'
            }`}
          >
            <ClipboardList className="w-4 h-4" />
            <span>1. Manajemen Pesanan ({orders.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('menu')}
            className={`pb-3.5 px-5 font-extrabold text-sm flex items-center gap-2 border-b-3 transition-all ${
              activeTab === 'menu'
                ? 'border-[#1E6B38] text-[#1E6B38]'
                : 'border-transparent text-stone-500 hover:text-stone-800'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>2. Manajemen Menu & Stok ({products.length})</span>
          </button>
        </div>

        {/* TAB 1: MANAJEMEN PESANAN */}
        {activeTab === 'orders' && (
          <div className="space-y-5">
            {/* Search and Filter Bar */}
            <div className="flex flex-col md:flex-row gap-3 justify-between">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  value={orderSearch}
                  onChange={(e) => setOrderSearch(e.target.value)}
                  placeholder="Cari kode pesanan (GF-...), nama pelanggan, atau No. WA..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-stone-200 text-xs sm:text-sm focus:outline-none focus:border-[#1E6B38]"
                />
              </div>

              <div className="flex flex-wrap gap-1.5">
                {['Semua', ...ORDER_STATUS_LIST].map((st) => (
                  <button
                    key={st}
                    onClick={() => setStatusFilter(st)}
                    className={`px-3 py-2 rounded-xl text-xs font-bold transition-colors ${
                      statusFilter === st
                        ? 'bg-[#1E6B38] text-white'
                        : 'bg-white border border-stone-200 text-stone-600 hover:bg-stone-100'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {/* Order List */}
            {filteredOrders.length === 0 ? (
              <div className="p-12 rounded-3xl bg-white border border-stone-200 text-center space-y-2">
                <ClipboardList className="w-10 h-10 text-stone-400 mx-auto" />
                <h3 className="text-base font-bold text-stone-700">
                  Belum Ada Pesanan yang Sesuai
                </h3>
                <p className="text-xs text-stone-500">
                  Pesanan baru dari pelanggan akan otomatis muncul di sini secara real-time.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredOrders.map((order: Order) => (
                  <div
                    key={order.id}
                    className="p-5 sm:p-6 rounded-3xl bg-white border border-stone-200/90 shadow-xs space-y-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-stone-100">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2.5 flex-wrap">
                          <span className="text-base sm:text-lg font-extrabold text-[#1E6B38]">
                            {order.id}
                          </span>
                          <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-stone-100 text-stone-700">
                            {order.orderType}
                          </span>
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                              order.paymentStatus === 'Lunas'
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-amber-100 text-amber-800'
                            }`}
                          >
                            {order.paymentMethod} • {order.paymentStatus}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm font-bold text-stone-800">
                          {order.customerName} —{' '}
                          <a
                            href={`https://wa.me/${order.customerPhone.replace(/^0/, '62')}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#1E6B38] hover:underline inline-flex items-center gap-1"
                          >
                            <MessageSquare className="w-3.5 h-3.5" />
                            {order.customerPhone}
                          </a>
                        </p>
                        {order.deliveryAddress && (
                          <p className="text-xs text-stone-500">
                            📍 Alamat Antar: {order.deliveryAddress}
                          </p>
                        )}
                        {order.tableNumber && (
                          <p className="text-xs text-stone-500">
                            🪑 Meja: {order.tableNumber}
                          </p>
                        )}
                      </div>

                      {/* Real-time Controls: Payment Confirmation, Order Status, Delete */}
                      <div className="flex flex-wrap items-center gap-2">
                        {/* Payment Toggle */}
                        <button
                          onClick={() =>
                            updatePaymentStatus(
                              order.id,
                              order.paymentStatus === 'Lunas' ? 'Belum Bayar' : 'Lunas'
                            )
                          }
                          className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-all ${
                            order.paymentStatus === 'Lunas'
                              ? 'bg-emerald-600 text-white border-emerald-600'
                              : 'bg-white text-amber-700 border-amber-300 hover:bg-amber-50'
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>
                            {order.paymentStatus === 'Lunas'
                              ? 'Pembayaran Lunas'
                              : 'Konfirmasi Bayar'}
                          </span>
                        </button>

                        {/* Status Selector */}
                        <select
                          value={order.orderStatus}
                          onChange={(e) =>
                            updateOrderStatus(order.id, e.target.value as OrderStatus)
                          }
                          className="px-3.5 py-2 rounded-xl bg-[#FBF9F5] border border-stone-300 text-xs font-bold text-stone-800 focus:outline-none focus:border-[#1E6B38]"
                        >
                          {ORDER_STATUS_LIST.map((st) => (
                            <option key={st} value={st}>
                              Status: {st}
                            </option>
                          ))}
                        </select>

                        {/* Delete Button */}
                        <button
                          onClick={() => deleteOrder(order.id)}
                          className="p-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 transition-colors"
                          title="Hapus Pesanan"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Items Breakdown */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {order.items.map((item) => (
                        <div
                          key={item.id}
                          className="p-3 rounded-2xl bg-[#FBF9F5] border border-stone-200/70 flex items-center justify-between text-xs"
                        >
                          <div>
                            <div className="font-bold text-stone-900">
                              {item.productName} ({item.size}){' '}
                              <span className="text-[#F26D5B] font-extrabold">
                                x{item.quantity}
                              </span>
                            </div>
                            <div className="text-stone-500 mt-0.5">
                              Gula: {item.sugarLevel} • Es: {item.iceLevel}
                            </div>
                            {item.notes && (
                              <div className="text-amber-800 italic mt-0.5">
                                Catatan: "{item.notes}"
                              </div>
                            )}
                          </div>
                          <div className="font-extrabold text-stone-800">
                            {formatRupiah((item?.price ?? 0) * (item?.quantity ?? 0))}
                          </div>
                        </div>
                      ))}
                    </div>

                    {order.notes && (
                      <div className="text-xs bg-amber-50 border border-amber-200/70 text-amber-900 px-3.5 py-2 rounded-xl">
                        <strong>Catatan Pelanggan:</strong> {order.notes}
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-2 border-t border-stone-100 text-xs">
                      <span className="text-stone-400">
                        Dibuat:{' '}
                        {new Date(order.createdAt).toLocaleString('id-ID', {
                          dateStyle: 'medium',
                          timeStyle: 'short',
                        })}
                      </span>
                      <div className="text-sm font-extrabold text-[#1E6B38]">
                        Total: {formatRupiah(order.totalAmount)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: MANAJEMEN MENU & STOK (CRUD) */}
        {activeTab === 'menu' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-extrabold text-stone-900">
                  Katalog Produk & Stok Harian
                </h2>
                <p className="text-xs text-stone-500">
                  Tambah produk baru, ubah harga varian ukuran, update stok porsi harian, atau tandai Sold Out.
                </p>
              </div>

              <button
                onClick={openAddProductModal}
                className="px-5 py-3 rounded-2xl bg-[#1E6B38] hover:bg-[#16522A] text-white font-bold text-xs sm:text-sm shadow-md flex items-center gap-2 transition-all"
              >
                <Plus className="w-4 h-4" />
                <span>Tambah Produk Baru</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {products.map((prod) => (
                <div
                  key={prod.id}
                  className="p-6 rounded-3xl bg-white border border-stone-200 shadow-xs flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span
                          className={`inline-block text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full mb-1 ${
                            prod.accentColor === 'coral'
                              ? 'bg-[#FDECE9] text-[#D95645]'
                              : 'bg-[#E8F3EC] text-[#1E6B38]'
                          }`}
                        >
                          Kategori: {prod.category}
                        </span>
                        <h3 className="text-xl font-extrabold text-stone-900">
                          {prod.name}
                        </h3>
                        <p className="text-xs text-stone-500">{prod.tagline}</p>
                      </div>

                      {/* Sold Out Toggle Switch */}
                      <button
                        onClick={() => toggleProductSoldOut(prod.id)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-all ${
                          prod.isSoldOut
                            ? 'bg-red-100 text-red-700 border-red-200'
                            : 'bg-emerald-100 text-emerald-800 border-emerald-200'
                        }`}
                      >
                        {prod.isSoldOut ? (
                          <>
                            <AlertTriangle className="w-3.5 h-3.5" />
                            <span>Status: Sold Out</span>
                          </>
                        ) : (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Status: Tersedia</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* Variant Prices Table */}
                    <div className="p-3.5 rounded-2xl bg-[#FBF9F5] border border-stone-200/70 space-y-2">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-stone-400">
                        Harga Varian Kemasan
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        {(prod.variants || [])
                          .filter((v) => v && typeof v.price === 'number')
                          .map((v) => (
                            <div
                              key={v.size}
                              className="p-2 rounded-xl bg-white border border-stone-200/80 text-center"
                            >
                              <div className="text-[11px] font-semibold text-stone-500">
                                {v.size}
                              </div>
                              <div className="text-xs font-extrabold text-[#1E6B38]">
                                {formatRupiah(v?.price ?? 0)}
                              </div>
                            </div>
                          ))}
                      </div>
                    </div>

                    {/* Quick Daily Stock Adjuster */}
                    <div className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200/80 flex items-center justify-between">
                      <div>
                        <span className="text-xs font-bold text-stone-700 block">
                          Stok Harian Tersisa
                        </span>
                        <span className="text-[11px] text-stone-500">
                          Oomatis berkurang saat pesanan masuk
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateProductStock(prod.id, prod.dailyStock - 5)}
                          className="px-2.5 py-1.5 rounded-lg bg-white border border-stone-200 text-xs font-bold hover:bg-stone-100"
                        >
                          -5
                        </button>
                        <input
                          type="number"
                          min={0}
                          value={prod.dailyStock}
                          onChange={(e) =>
                            updateProductStock(prod.id, parseInt(e.target.value || '0', 10))
                          }
                          className="w-16 text-center py-1.5 rounded-lg bg-white border border-stone-300 font-extrabold text-sm text-[#1E6B38]"
                        />
                        <button
                          onClick={() => updateProductStock(prod.id, prod.dailyStock + 5)}
                          className="px-2.5 py-1.5 rounded-lg bg-white border border-stone-200 text-xs font-bold hover:bg-stone-100"
                        >
                          +5
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* CRUD Action Footer */}
                  <div className="pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
                    <button
                      onClick={() => openEditProductModal(prod)}
                      className="flex-1 py-2.5 px-4 rounded-xl bg-[#E8F3EC] hover:bg-[#1E6B38] text-[#1E6B38] hover:text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit Produk & Harga Varian</span>
                    </button>

                    <button
                      onClick={() => deleteProduct(prod.id)}
                      className="py-2.5 px-3.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 font-bold text-xs flex items-center gap-1 transition-colors"
                      title="Hapus Produk"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ADD / EDIT PRODUCT MODAL */}
      {isProductModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div
            onClick={() => setIsProductModalOpen(false)}
            className="fixed inset-0 bg-stone-900/60 backdrop-blur-xs"
          />

          <div className="relative w-full max-w-lg rounded-3xl bg-[#FBF9F5] border border-stone-200 shadow-2xl overflow-hidden z-10 my-8 max-h-[92vh] flex flex-col">
            <div className="px-6 py-5 bg-[#1E6B38] text-white flex items-center justify-between">
              <div>
                <h3 className="text-lg font-extrabold">
                  {editingProduct ? `Edit ${editingProduct.name}` : 'Tambah Menu GiriFresh Baru'}
                </h3>
                <p className="text-xs text-emerald-100">
                  Atur detail produk, harga setiap ukuran kemasan, dan stok harian
                </p>
              </div>
              <button
                onClick={() => setIsProductModalOpen(false)}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form
              onSubmit={handleSaveProduct}
              className="p-6 overflow-y-auto space-y-4 text-xs sm:text-sm"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Nama Produk *
                  </label>
                  <input
                    type="text"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="Contoh: GiriFresh Honey Lime"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-stone-200"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Kategori & Warna Tema
                  </label>
                  <select
                    value={formCategory}
                    onChange={(e) => {
                      const val = e.target.value as 'Classic' | 'Sparkling' | 'Special';
                      setFormCategory(val);
                      setFormAccent(val === 'Sparkling' ? 'coral' : 'green');
                    }}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-stone-200 font-semibold"
                  >
                    <option value="Classic">Classic (Green #1E6B38)</option>
                    <option value="Sparkling">Sparkling (Coral #F26D5B)</option>
                    <option value="Special">Special Edition</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Tagline Singkat *
                  </label>
                  <input
                    type="text"
                    required
                    value={formTagline}
                    onChange={(e) => setFormTagline(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-stone-200"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Label Badge (Opsional)
                  </label>
                  <input
                    type="text"
                    value={formBadge}
                    onChange={(e) => setFormBadge(e.target.value)}
                    placeholder="Best Seller / Signature"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-stone-200"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">
                  Deskripsi Produk *
                </label>
                <textarea
                  rows={2}
                  required
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-white border border-stone-200"
                />
              </div>

              {/* Harga Varian Ukuran */}
              <div className="p-4 rounded-2xl bg-white border border-stone-200 space-y-3">
                <label className="block text-xs font-extrabold uppercase tracking-wider text-[#1E6B38]">
                  Harga Varian Ukuran (Rp)
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {formVariants.map((v) => (
                    <div key={v.size}>
                      <span className="text-[11px] font-bold text-stone-600 block mb-1">
                        {v.size}
                      </span>
                      <input
                        type="number"
                        step={500}
                        min={0}
                        required
                        value={v.price}
                        onChange={(e) =>
                          handleVariantPriceChange(
                            v.size,
                            parseInt(e.target.value || '0', 10)
                          )
                        }
                        className="w-full px-2.5 py-2 rounded-xl bg-stone-50 border border-stone-200 font-bold text-xs"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Stok Harian (Porsi)
                  </label>
                  <input
                    type="number"
                    min={0}
                    required
                    value={formStock}
                    onChange={(e) => setFormStock(parseInt(e.target.value || '0', 10))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-stone-200 font-bold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Highlight Keunggulan (Pisahkan koma)
                  </label>
                  <input
                    type="text"
                    value={formHighlights}
                    onChange={(e) => setFormHighlights(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-stone-200"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-stone-200">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formSoldOut}
                    onChange={(e) => setFormSoldOut(e.target.checked)}
                    className="w-4 h-4 accent-[#F26D5B] rounded"
                  />
                  <span className="text-xs font-bold text-stone-700">
                    Tandai sebagai Sold Out (Habis)
                  </span>
                </label>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setIsProductModalOpen(false)}
                    className="px-4 py-2.5 rounded-xl bg-stone-200 text-stone-700 font-bold text-xs"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-[#1E6B38] hover:bg-[#16522A] text-white font-bold text-xs shadow-md"
                  >
                    Simpan Produk
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
