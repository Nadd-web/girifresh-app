import React, { useState } from 'react';
import {
  Sparkles,
  Leaf,
  Check,
  Plus,
  Minus,
  ShoppingBag,
  Droplets,
  Snowflake,
  CupSoda,
  AlertCircle,
} from 'lucide-react';
import { Product, ProductSize, SugarLevel, IceLevel } from '../types';
import { useStore, formatRupiah } from '../context/StoreContext';
import { DrinkVariantIllustration } from './DrinkVariantIllustration';

const SUGAR_OPTIONS: { label: SugarLevel; short: string }[] = [
  { label: 'Normal (100%)', short: 'Normal 100%' },
  { label: 'Less Sugar (50%)', short: 'Less 50%' },
  { label: 'No Sugar (0%)', short: 'No Sugar 0%' },
];

const ICE_OPTIONS: { label: IceLevel; short: string }[] = [
  { label: 'Normal Ice', short: 'Normal Es' },
  { label: 'Less Ice', short: 'Sedikit Es' },
  { label: 'Extra Ice', short: 'Ekstra Es' },
  { label: 'No Ice', short: 'Tanpa Es' },
];

export const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const { addToCart, setIsCartOpen } = useStore();

  const [selectedSize, setSelectedSize] = useState<ProductSize>(
    product.variants[0]?.size || '350ml Cup'
  );
  const [selectedSugar, setSelectedSugar] = useState<SugarLevel>('Normal (100%)');
  const [selectedIce, setSelectedIce] = useState<IceLevel>('Normal Ice');
  const [quantity, setQuantity] = useState<number>(1);
  const [notes, setNotes] = useState<string>('');
  const [justAdded, setJustAdded] = useState(false);

  const validVariants = (product.variants || []).filter(
    (v) => v && typeof v.price === 'number'
  );

  const activeVariant =
    validVariants.find((v) => v.size === selectedSize) || validVariants[0];

  const minPrice =
    validVariants.length > 0 ? Math.min(...validVariants.map((v) => v.price)) : 0;
  const maxPrice =
    validVariants.length > 0 ? Math.max(...validVariants.map((v) => v.price)) : 0;

  const isUnavailable = product.isSoldOut || product.dailyStock <= 0;
  const isSparkling = product.category === 'Sparkling' || product.accentColor === 'coral';

  const handleAdd = () => {
    if (isUnavailable) return;
    addToCart(product, selectedSize, selectedSugar, selectedIce, quantity, notes);
    setJustAdded(true);
    setQuantity(1);
    setNotes('');
    setTimeout(() => setJustAdded(false), 1800);
  };

  const handleQuickBuy = () => {
    if (isUnavailable) return;
    addToCart(product, selectedSize, selectedSugar, selectedIce, quantity, notes);
    setQuantity(1);
    setNotes('');
    setIsCartOpen(true);
  };

  return (
    <div
      className={`group relative rounded-3xl bg-white border transition-all duration-300 overflow-hidden flex flex-col ${
        isUnavailable
          ? 'border-stone-200 opacity-80'
          : isSparkling
          ? 'border-[#F26D5B]/30 hover:border-[#F26D5B] shadow-soft hover:shadow-xl'
          : 'border-[#1E6B38]/20 hover:border-[#1E6B38] shadow-soft hover:shadow-xl'
      }`}
    >
      {/* Visual Illustration Header */}
      <div
        className={`relative p-6 sm:p-7 overflow-hidden ${
          isSparkling
            ? 'bg-gradient-to-br from-[#FDECE9] via-[#FFF5F3] to-[#FBF9F5]'
            : 'bg-gradient-to-br from-[#E8F3EC] via-[#F2F9F5] to-[#FBF9F5]'
        }`}
      >
        {/* Decorative Citrus Pulp SVG Circles */}
        <div
          className={`absolute -right-8 -top-8 w-36 h-36 rounded-full blur-2xl opacity-40 pointer-events-none ${
            isSparkling ? 'bg-[#F26D5B]' : 'bg-[#1E6B38]'
          }`}
        />

        <div className="relative z-10 flex items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              {product.badge && (
                <span
                  className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold tracking-wide shadow-sm ${
                    isSparkling
                      ? 'bg-[#F26D5B] text-white'
                      : 'bg-[#1E6B38] text-white'
                  }`}
                >
                  <Sparkles className="w-3 h-3" />
                  {product.badge}
                </span>
              )}
              <span
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${
                  isUnavailable
                    ? 'bg-red-100 text-red-700'
                    : product.dailyStock <= 10
                    ? 'bg-amber-100 text-amber-800'
                    : 'bg-white/90 text-stone-700 border border-stone-200/60'
                }`}
              >
                {isUnavailable
                  ? 'Sold Out Hari Ini'
                  : `Stok Harian: ${product.dailyStock} porsi`}
              </span>
            </div>

            <h3 className="text-2xl font-extrabold text-stone-900 tracking-tight">
              {product.name}
            </h3>
            <p className="text-xs sm:text-sm font-medium text-stone-600">
              {product.tagline}
            </p>
          </div>

          {/* Live Packaging Preview (Cup / Dome Cup / Bottle) */}
          <div className="shrink-0 flex flex-col items-center justify-center bg-white/85 backdrop-blur-xs rounded-2xl px-3 py-2 border border-stone-200/70 shadow-sm">
            <DrinkVariantIllustration
              size={selectedSize}
              variantType={product.category}
              className="w-16 h-20 sm:w-20 sm:h-24 drop-shadow-sm transition-all duration-300"
            />
            <span className="text-[10px] font-bold text-[#1E6B38] mt-0.5">
              {selectedSize}
            </span>
          </div>
        </div>

        {/* Highlights Pills */}
        <div className="relative z-10 mt-4 flex flex-wrap gap-1.5">
          {product.highlights.map((h, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-white/80 text-stone-700 backdrop-blur-sm border border-stone-200/50"
            >
              <Leaf className="w-3 h-3 text-[#1E6B38]" />
              {h}
            </span>
          ))}
        </div>

        {/* Price Range Banner */}
        <div className="relative z-10 mt-5 pt-4 border-t border-stone-200/60 flex items-baseline justify-between">
          <div>
            <span className="text-xs text-stone-500 font-medium block">Rentang Harga</span>
            <span className="text-sm font-bold text-stone-700">
              {minPrice === maxPrice
                ? formatRupiah(minPrice)
                : `${formatRupiah(minPrice)} – ${formatRupiah(maxPrice)}`}
            </span>
          </div>
          <div className="text-right">
            <span className="text-xs text-stone-500 font-medium block">Harga Ukuran Terpilih</span>
            <span
              className={`text-xl sm:text-2xl font-extrabold ${
                isSparkling ? 'text-[#F26D5B]' : 'text-[#1E6B38]'
              }`}
            >
              {formatRupiah(activeVariant?.price || 0)}
            </span>
          </div>
        </div>
      </div>

      {/* Interactive Customization Body */}
      <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
        <p className="text-sm text-stone-600 leading-relaxed">{product.description}</p>

        <div className="space-y-4">
          {/* 1. Pilihan Ukuran */}
          <div>
            <label className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">
              <span className="flex items-center gap-1.5">
                <CupSoda className="w-3.5 h-3.5 text-[#1E6B38]" />
                1. Pilih Ukuran Kemasan
              </span>
              <span className="text-[#1E6B38] font-semibold">{selectedSize}</span>
            </label>
            <div className="grid grid-cols-3 gap-2">
              {validVariants.map((variant) => {
                const isSelected = selectedSize === variant.size;
                return (
                  <button
                    key={variant.size}
                    type="button"
                    disabled={isUnavailable}
                    onClick={() => setSelectedSize(variant.size)}
                    className={`p-2.5 rounded-xl border text-left transition-all flex items-center gap-2 ${
                      isSelected
                        ? isSparkling
                          ? 'bg-[#FDECE9] border-[#F26D5B] text-stone-900 ring-2 ring-[#F26D5B]/20'
                          : 'bg-[#E8F3EC] border-[#1E6B38] text-stone-900 ring-2 ring-[#1E6B38]/20'
                        : 'bg-stone-50/70 border-stone-200 text-stone-600 hover:bg-stone-100'
                    }`}
                  >
                    <DrinkVariantIllustration
                      size={variant.size}
                      variantType={product.category}
                      className="w-8 h-10 shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="text-xs font-bold truncate">{variant.size}</div>
                      <div
                        className={`text-xs font-extrabold mt-0.5 ${
                          isSelected
                            ? isSparkling
                              ? 'text-[#D95645]'
                              : 'text-[#1E6B38]'
                            : 'text-stone-500'
                        }`}
                      >
                        {formatRupiah(variant.price)}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Level Gula */}
          <div>
            <label className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">
              <span className="flex items-center gap-1.5">
                <Droplets className="w-3.5 h-3.5 text-[#F26D5B]" />
                2. Takaran Gula (Sugar Level)
              </span>
            </label>
            <div className="grid grid-cols-3 gap-2">
              {SUGAR_OPTIONS.map((opt) => {
                const isSelected = selectedSugar === opt.label;
                return (
                  <button
                    key={opt.label}
                    type="button"
                    disabled={isUnavailable}
                    onClick={() => setSelectedSugar(opt.label)}
                    className={`py-2 px-2.5 rounded-xl border text-xs font-semibold transition-all ${
                      isSelected
                        ? 'bg-[#1E6B38] text-white border-[#1E6B38] shadow-sm'
                        : 'bg-white border-stone-200 text-stone-600 hover:bg-stone-50'
                    }`}
                  >
                    {opt.short}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Level Es */}
          <div>
            <label className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">
              <span className="flex items-center gap-1.5">
                <Snowflake className="w-3.5 h-3.5 text-sky-600" />
                3. Takaran Es (Ice Level)
              </span>
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {ICE_OPTIONS.map((opt) => {
                const isSelected = selectedIce === opt.label;
                return (
                  <button
                    key={opt.label}
                    type="button"
                    disabled={isUnavailable}
                    onClick={() => setSelectedIce(opt.label)}
                    className={`py-2 px-2 rounded-xl border text-xs font-semibold transition-all ${
                      isSelected
                        ? 'bg-[#1E6B38] text-white border-[#1E6B38] shadow-sm'
                        : 'bg-white border-stone-200 text-stone-600 hover:bg-stone-50'
                    }`}
                  >
                    {opt.short}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Catatan Tambahan & Jumlah */}
          <div className="pt-1 flex flex-col sm:flex-row gap-2.5">
            <input
              type="text"
              disabled={isUnavailable}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Catatan (opsional, mis: es pisah)"
              className="flex-1 px-3.5 py-2 rounded-xl border border-stone-200 text-xs sm:text-sm focus:outline-none focus:border-[#1E6B38] bg-stone-50/50"
            />
            <div className="flex items-center justify-between sm:justify-start bg-stone-100 rounded-xl p-1 border border-stone-200">
              <button
                type="button"
                disabled={isUnavailable || quantity <= 1}
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-8 h-8 rounded-lg bg-white text-stone-700 hover:text-[#1E6B38] flex items-center justify-center shadow-sm disabled:opacity-40"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-9 text-center font-bold text-sm text-stone-800">
                {quantity}
              </span>
              <button
                type="button"
                disabled={isUnavailable || quantity >= product.dailyStock}
                onClick={() => setQuantity((q) => Math.min(product.dailyStock, q + 1))}
                className="w-8 h-8 rounded-lg bg-white text-stone-700 hover:text-[#1E6B38] flex items-center justify-center shadow-sm disabled:opacity-40"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        {isUnavailable ? (
          <div className="w-full py-3.5 px-4 rounded-2xl bg-stone-100 border border-stone-200 text-stone-500 font-bold text-sm flex items-center justify-center gap-2">
            <AlertCircle className="w-4 h-4 text-red-500" />
            <span>Maaf, Stok Habis / Sold Out</span>
          </div>
        ) : (
          <div className="pt-2 flex gap-2.5">
            <button
              type="button"
              onClick={handleAdd}
              className={`flex-1 py-3.5 px-4 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-md active:scale-98 ${
                justAdded
                  ? 'bg-emerald-600 text-white'
                  : isSparkling
                  ? 'bg-[#F26D5B] hover:bg-[#D95645] text-white shadow-coral'
                  : 'bg-[#1E6B38] hover:bg-[#16522A] text-white'
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Ditambahkan!</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" />
                  <span>
                    + Keranjang ({formatRupiah((activeVariant?.price || 0) * quantity)})
                  </span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleQuickBuy}
              className="px-4 py-3.5 rounded-2xl font-bold text-xs sm:text-sm border-2 border-[#1E6B38] text-[#1E6B38] hover:bg-[#E8F3EC] transition-colors shrink-0"
            >
              Pesan Langsung
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
