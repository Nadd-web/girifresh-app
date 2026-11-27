import React, { useState } from 'react';
import {
  Citrus,
  ShieldCheck,
  HeartPulse,
  Sparkles,
  MapPin,
  Clock,
  Phone,
  Search,
  ShoppingBag,
  ArrowDown,
  CheckCircle2,
} from 'lucide-react';
import { useStore, formatRupiah } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';

export const CustomerPage: React.FC = () => {
  const { products, cart, setIsCartOpen, setIsTrackModalOpen } = useStore();
  const [selectedCategory, setSelectedCategory] = useState<'Semua' | 'Classic' | 'Sparkling'>('Semua');

  const filteredProducts =
    selectedCategory === 'Semua'
      ? products
      : products.filter((p) => p.category === selectedCategory);

  const totalCartItems = cart.reduce((sum, i) => sum + (i?.quantity ?? 0), 0);
  const totalCartPrice = cart.reduce(
    (sum, i) => sum + (i?.price ?? 0) * (i?.quantity ?? 0),
    0
  );

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#FBF9F5]">
      <main>
        {/* HERO SECTION */}
        <section className="relative overflow-hidden pt-8 pb-16 sm:py-20 border-b border-stone-200/70">
          {/* Decorative Background Accents */}
          <div className="absolute top-0 right-0 -translate-y-16 translate-x-16 w-96 h-96 rounded-full bg-[#F26D5B]/15 blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 translate-y-16 -translate-x-16 w-96 h-96 rounded-full bg-[#1E6B38]/12 blur-3xl pointer-events-none" />

          <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
              {/* Left Column: Text & Badges */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E8F3EC] border border-[#1E6B38]/20 text-[#1E6B38] text-xs font-bold">
                  <Sparkles className="w-3.5 h-3.5 text-[#F26D5B]" />
                  <span>Kebanggaan UMKM Matang Geulumpang Dua, Bireuen</span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-stone-900 tracking-tight leading-[1.12]">
                  Sensasi{' '}
                  <span className="text-[#1E6B38] underline decoration-[#F26D5B] decoration-wavy decoration-2 underline-offset-8">
                    Segarnya
                  </span>{' '}
                  dalam Setiap Tegukan
                </h1>

                <p className="text-base sm:text-lg text-stone-600 leading-relaxed max-w-2xl">
                  Nikmati kesegaran autentik bulir jeruk pamelo merah muda pilihan khas Bireuen. Diracik langsung saat dipesan untuk menjaga bulir tetap utuh, manis alami, dan kaya nutrisi.
                </p>

                {/* 3 Mandatory Brand Badges */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                  <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white border border-stone-200/90 shadow-xs">
                    <div className="w-10 h-10 rounded-xl bg-[#E8F3EC] text-[#1E6B38] flex items-center justify-center shrink-0">
                      <Citrus className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs sm:text-sm font-extrabold text-stone-900">
                        100% Buah Asli
                      </div>
                      <div className="text-[11px] text-stone-500">
                        Bulir Pamelo Matang Pilihan
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white border border-stone-200/90 shadow-xs">
                    <div className="w-10 h-10 rounded-xl bg-[#FDECE9] text-[#F26D5B] flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs sm:text-sm font-extrabold text-stone-900">
                        Tanpa Pengawet
                      </div>
                      <div className="text-[11px] text-stone-500">
                        Murni & Diracik Fresh Harian
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white border border-stone-200/90 shadow-xs">
                    <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                      <HeartPulse className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs sm:text-sm font-extrabold text-stone-900">
                        Kaya Vitamin C
                      </div>
                      <div className="text-[11px] text-stone-500">
                        Tingkatkan Imunitas Tubuh
                      </div>
                    </div>
                  </div>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <a
                    href="#katalog-menu"
                    className="px-6 py-4 rounded-2xl bg-[#1E6B38] hover:bg-[#16522A] text-white font-bold text-sm sm:text-base shadow-lg hover:shadow-xl flex items-center gap-2.5 transition-all"
                  >
                    <span>Pesan Sekarang</span>
                    <ArrowDown className="w-4 h-4" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setIsTrackModalOpen(true)}
                    className="px-5 py-4 rounded-2xl bg-white hover:bg-stone-100 text-stone-800 border border-stone-200 font-bold text-sm sm:text-base shadow-xs flex items-center gap-2 transition-all"
                  >
                    <Search className="w-4 h-4 text-[#F26D5B]" />
                    <span>Lacak Status Pesanan</span>
                  </button>
                </div>
              </div>

              {/* Right Column: Visual Hero Showcase Card */}
              <div className="lg:col-span-5">
                <div className="relative rounded-3xl bg-gradient-to-br from-[#1E6B38] via-[#195D30] to-[#124523] p-6 sm:p-8 text-white shadow-2xl overflow-hidden border-4 border-white">
                  <div className="absolute -right-10 -bottom-10 w-52 h-52 rounded-full bg-[#F26D5B]/30 blur-2xl" />

                  <div className="relative z-10 space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-xs text-xs font-bold tracking-wide">
                          ✨ Fresh Harvest Bireuen
                        </span>
                        <span className="px-2.5 py-1 rounded-full bg-[#F26D5B] text-white text-xs font-extrabold shadow-xs">
                          {products.length} Varian
                        </span>
                      </div>
                      <span className="text-xs font-semibold text-emerald-200">
                        Mulai{' '}
                        {(() => {
                          const allPrices = products.flatMap((p) =>
                            (p.variants || [])
                              .filter((v) => v && typeof v.price === 'number')
                              .map((v) => v.price)
                          );
                          return formatRupiah(
                            allPrices.length > 0 ? Math.min(...allPrices) : 10000
                          );
                        })()}
                      </span>
                    </div>

                    {/* Dynamic List of Product Variants */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1 max-h-[340px] overflow-y-auto pr-1">
                      {products.map((prod, index) => {
                        const isCoral =
                          prod.category === 'Sparkling' || prod.accentColor === 'coral';
                        const validVars = (prod.variants || []).filter(
                          (v) => v && typeof v.price === 'number'
                        );
                        const minP =
                          validVars.length > 0
                            ? Math.min(...validVars.map((v) => v.price))
                            : 0;
                        const maxP =
                          validVars.length > 0
                            ? Math.max(...validVars.map((v) => v.price))
                            : 0;
                        const numLabel = String(index + 1).padStart(2, '0');
                        const isOddLast =
                          products.length % 2 === 1 && index === products.length - 1;

                        return (
                          <a
                            key={prod.id}
                            href="#katalog-menu"
                            className={`p-4 rounded-2xl border transition-all hover:scale-[1.02] flex flex-col justify-between space-y-2.5 ${
                              isOddLast ? 'sm:col-span-2' : ''
                            } ${
                              isCoral
                                ? 'bg-[#F26D5B] text-white border-white/20 shadow-lg'
                                : 'bg-white/10 backdrop-blur-md border-white/15 text-white'
                            }`}
                          >
                            <div className="space-y-1.5">
                              <div className="flex items-center justify-between gap-2">
                                <div
                                  className={`w-9 h-9 rounded-xl flex items-center justify-center font-extrabold text-xs ${
                                    isCoral
                                      ? 'bg-white/20 text-white'
                                      : 'bg-[#E8F3EC] text-[#1E6B38]'
                                  }`}
                                >
                                  {numLabel}
                                </div>
                                {prod.isSoldOut || prod.dailyStock <= 0 ? (
                                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-red-600 text-white">
                                    Sold Out
                                  </span>
                                ) : (
                                  <span className="text-[10px] font-semibold opacity-80">
                                    {prod.variants.length} ukuran
                                  </span>
                                )}
                              </div>
                              <h3 className="font-extrabold text-sm sm:text-base leading-snug">
                                {prod.name}
                              </h3>
                              <p
                                className={`text-xs leading-relaxed line-clamp-2 ${
                                  isCoral ? 'text-white/90' : 'text-emerald-100/90'
                                }`}
                              >
                                {prod.tagline}
                              </p>
                            </div>

                            <div
                              className={`text-xs font-extrabold px-2.5 py-1 rounded-lg inline-block self-start ${
                                isCoral
                                  ? 'text-[#1E6B38] bg-[#FBF9F5]'
                                  : 'text-[#F26D5B] bg-white'
                              }`}
                            >
                              {minP === maxP
                                ? formatRupiah(minP)
                                : `${formatRupiah(minP)} – ${maxP.toLocaleString('id-ID')}`}
                            </div>
                          </a>
                        );
                      })}
                    </div>

                    <div className="p-4 rounded-2xl bg-black/20 backdrop-blur-xs border border-white/10 space-y-2 text-xs">
                      <div className="font-bold text-emerald-200 flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-[#F26D5B]" />
                        <span>Bebas Kustomisasi Sesuai Selera:</span>
                      </div>
                      <p className="text-emerald-50/90 leading-relaxed">
                        Tersedia pilihan kemasan <strong>350ml Cup</strong>,{' '}
                        <strong>500ml Cup</strong>, dan <strong>350ml Botol</strong> dengan pengaturan level gula & es batu.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* INTERACTIVE PRODUCT CATALOG SECTION */}
        <section id="katalog-menu" className="py-14 sm:py-20 max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#F26D5B] block mb-1.5">
                Katalog Menu Interaktif
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
                Pilih Varian <span className="text-[#1E6B38]">GiriFresh</span> Favoritmu
              </h2>
              <p className="text-sm text-stone-600 mt-1">
                Atur ukuran kemasan, takaran gula, dan level es langsung pada kartu produk.
              </p>
            </div>

            {/* Category Filter Tabs */}
            <div className="inline-flex p-1.5 rounded-2xl bg-white border border-stone-200 shadow-xs self-start">
              {(['Semua', 'Classic', 'Sparkling'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                    selectedCategory === cat
                      ? 'bg-[#1E6B38] text-white shadow-xs'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {cat === 'Semua' ? 'Semua Menu' : `GiriFresh ${cat}`}
                </button>
              ))}
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* WHY GIRIFRESH / LOCAL STORY SECTION */}
        <section className="py-14 bg-white border-t border-stone-200/80">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="rounded-3xl bg-gradient-to-r from-[#E8F3EC] via-[#FBF9F5] to-[#FDECE9] p-7 sm:p-10 border border-stone-200/80 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              <div className="md:col-span-2 space-y-3">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#1E6B38]">
                  Cita Rasa Lokal Matang Geulumpang Dua
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-stone-900">
                  Dari Kebun Pamelo Bireuen Terbaik Langsung ke Gelas Anda
                </h3>
                <p className="text-sm text-stone-600 leading-relaxed">
                  GiriFresh bekerja sama langsung dengan petani jeruk pamelo lokal di Matang Geulumpang Dua, Kabupaten Bireuen. Setiap butir bulir pamelo dikupas secara higienis setiap pagi untuk memastikan rasa manis-segar tanpa rasa pahit.
                </p>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm space-y-2.5 text-xs">
                <div className="flex items-center gap-2.5 text-stone-700">
                  <MapPin className="w-4 h-4 text-[#F26D5B] shrink-0" />
                  <span className="font-semibold">
                    Jl. Medan - Banda Aceh, Matang Geulumpang Dua, Bireuen
                  </span>
                </div>
                <div className="flex items-center gap-2.5 text-stone-700">
                  <Clock className="w-4 h-4 text-[#1E6B38] shrink-0" />
                  <span>Setiap Hari: 09.00 – 22.00 WIB</span>
                </div>
                <div className="flex items-center gap-2.5 text-stone-700">
                  <Phone className="w-4 h-4 text-[#1E6B38] shrink-0" />
                  <span>WhatsApp Order: 0812-6000-8899</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Floating Bottom Cart Bar on Mobile/Desktop when items in cart */}
      {totalCartItems > 0 && (
        <div className="sticky bottom-4 z-30 max-w-xl mx-auto w-full px-4 pointer-events-none">
          <button
            onClick={() => setIsCartOpen(true)}
            className="pointer-events-auto w-full p-4 rounded-2xl bg-[#1E6B38] hover:bg-[#16522A] text-white shadow-2xl border-2 border-white flex items-center justify-between transition-all"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#F26D5B] text-white font-extrabold text-sm flex items-center justify-center shadow-sm">
                {totalCartItems}
              </div>
              <div className="text-left">
                <div className="text-xs text-emerald-100 font-medium">
                  Total Keranjang Belanja
                </div>
                <div className="text-base font-extrabold">
                  {formatRupiah(totalCartPrice)}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-white/15 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold">
              <ShoppingBag className="w-4 h-4" />
              <span>Lihat & Checkout</span>
            </div>
          </button>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-stone-900 text-stone-400 py-8 px-4 text-xs border-t border-stone-800">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-[#FBF9F5] px-2.5 py-1 rounded-xl">
              <img
                src="/logo-girifresh.jpg"
                alt="GiriFresh Logo"
                className="h-7 w-auto object-contain mix-blend-multiply"
              />
            </div>
            <span>— Sensasi Segarnya dalam Setiap Tegukan (Bireuen, Aceh)</span>
          </div>
          <div>© {new Date().getFullYear()} UMKM GiriFresh Matang Geulumpang Dua.</div>
        </div>
      </footer>
    </div>
  );
};
