export type ProductSize = '350ml Cup' | '500ml Cup' | '350ml Botol';

export type SugarLevel = 'Normal (100%)' | 'Less Sugar (50%)' | 'No Sugar (0%)';

export type IceLevel = 'Normal Ice' | 'Less Ice' | 'Extra Ice' | 'No Ice';

export type OrderType = 'Dine-in' | 'Pickup' | 'Delivery';

export type PaymentMethod = 'QRIS' | 'Tunai';

export type OrderStatus =
  | 'Menunggu Konfirmasi'
  | 'Sedang Diproses'
  | 'Siap Diambil / Dikirim'
  | 'Selesai'
  | 'Dibatalkan';

export type PaymentStatus = 'Belum Bayar' | 'Lunas';

export interface ProductVariant {
  size: ProductSize;
  price: number;
}

export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: 'Classic' | 'Sparkling' | 'Special';
  badge?: string;
  variants: ProductVariant[];
  dailyStock: number;
  isSoldOut: boolean;
  accentColor: 'green' | 'coral';
  highlights: string[];
}

export interface CartItem {
  id: string; // unique composite key: productId-size-sugar-ice
  productId: string;
  productName: string;
  category: string;
  size: ProductSize;
  price: number;
  sugarLevel: SugarLevel;
  iceLevel: IceLevel;
  quantity: number;
  notes?: string;
}

export interface Order {
  id: string; // GF-YYYYMMDD-XXX
  createdAt: string;
  customerName: string;
  customerPhone: string;
  orderType: OrderType;
  deliveryAddress?: string;
  tableNumber?: string;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  orderStatus: OrderStatus;
  items: CartItem[];
  totalAmount: number;
  notes?: string;
}
