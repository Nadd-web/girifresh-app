import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Product,
  CartItem,
  Order,
  OrderStatus,
  PaymentStatus,
  ProductSize,
  SugarLevel,
  IceLevel,
} from '../types';

const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'gf-classic',
    name: 'GiriFresh Classic',
    tagline: 'Kelembutan Bulir Pamelo Murni & Segar Alami',
    description:
      'Perpaduan bulir jeruk pamelo pilihan asli Matang Geulumpang Dua dengan sari jeruk murni yang manis-segar. Kaya bulir utuh yang pecah menyegarkan di setiap tegukan tanpa bahan pengawet.',
    category: 'Classic',
    badge: 'Best Seller',
    variants: [
      { size: '350ml Cup', price: 10000 },
      { size: '500ml Cup', price: 13000 },
      { size: '350ml Botol', price: 15000 },
    ],
    dailyStock: 45,
    isSoldOut: false,
    accentColor: 'green',
    highlights: ['Bulir Pamelo Melimpah', 'Manis Alami Segar', 'Vitamin C Tinggi'],
  },
  {
    id: 'gf-sparkling',
    name: 'GiriFresh Sparkling',
    tagline: 'Sensasi Soda Menggelitik dengan Bulir Pamelo Segar',
    description:
      'Kesejukan ekstra dari perpaduan bulir pamelo merah muda segar dengan air berkarbonasi premium, sentuhan daun mint, dan perasan jeruk nipis. Pilihan sempurna untuk melepas dahaga di siang terik.',
    category: 'Sparkling',
    badge: 'Signature',
    variants: [
      { size: '350ml Cup', price: 15000 },
      { size: '500ml Cup', price: 17000 },
      { size: '350ml Botol', price: 18000 },
    ],
    dailyStock: 35,
    isSoldOut: false,
    accentColor: 'coral',
    highlights: ['Sparkling Soda Segar', 'Daun Mint & Lime', 'Sensasi Dingin Maksimal'],
  },
];

const getTodayPrefix = () => {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  return `GF-${yyyy}${mm}${dd}`;
};

const INITIAL_ORDERS: Order[] = [
  {
    id: `${getTodayPrefix()}-001`,
    createdAt: new Date(Date.now() - 1000 * 60 * 25).toISOString(),
    customerName: 'Cut Tari Maulida',
    customerPhone: '081265439876',
    orderType: 'Pickup',
    paymentMethod: 'QRIS',
    paymentStatus: 'Lunas',
    orderStatus: 'Siap Diambil / Dikirim',
    items: [
      {
        id: 'sample-1',
        productId: 'gf-classic',
        productName: 'GiriFresh Classic',
        category: 'Classic',
        size: '500ml Cup',
        price: 13000,
        sugarLevel: 'Normal (100%)',
        iceLevel: 'Normal Ice',
        quantity: 2,
      },
      {
        id: 'sample-2',
        productId: 'gf-sparkling',
        productName: 'GiriFresh Sparkling',
        category: 'Sparkling',
        size: '350ml Botol',
        price: 18000,
        sugarLevel: 'Less Sugar (50%)',
        iceLevel: 'Normal Ice',
        quantity: 1,
      },
    ],
    totalAmount: 44000,
    notes: 'Tolong esnya dipisah untuk yang botol ya kak',
  },
  {
    id: `${getTodayPrefix()}-002`,
    createdAt: new Date(Date.now() - 1000 * 60 * 10).toISOString(),
    customerName: 'Teuku Ryan Firdaus',
    customerPhone: '085277881122',
    orderType: 'Delivery',
    deliveryAddress: 'Jl. Medan - Banda Aceh, Keude Matang Geulumpang Dua (Depan Bank Aceh)',
    paymentMethod: 'Tunai',
    paymentStatus: 'Belum Bayar',
    orderStatus: 'Sedang Diproses',
    items: [
      {
        id: 'sample-3',
        productId: 'gf-sparkling',
        productName: 'GiriFresh Sparkling',
        category: 'Sparkling',
        size: '500ml Cup',
        price: 17000,
        sugarLevel: 'Normal (100%)',
        iceLevel: 'Extra Ice',
        quantity: 2,
      },
    ],
    totalAmount: 34000,
  },
];

interface StoreContextType {
  products: Product[];
  cart: CartItem[];
  orders: Order[];
  isCartOpen: boolean;
  isCheckoutOpen: boolean;
  isTrackModalOpen: boolean;
  activeTrackedOrderId: string;
  adminWhatsapp: string;
  setIsCartOpen: (open: boolean) => void;
  setIsCheckoutOpen: (open: boolean) => void;
  setIsTrackModalOpen: (open: boolean) => void;
  setActiveTrackedOrderId: (id: string) => void;
  addToCart: (
    product: Product,
    size: ProductSize,
    sugarLevel: SugarLevel,
    iceLevel: IceLevel,
    quantity: number,
    notes?: string
  ) => void;
  updateCartQuantity: (itemId: string, delta: number) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;
  createOrder: (
    orderData: Omit<Order, 'id' | 'createdAt' | 'orderStatus' | 'paymentStatus' | 'items' | 'totalAmount'>
  ) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  updatePaymentStatus: (orderId: string, status: PaymentStatus) => void;
  deleteOrder: (orderId: string) => void;
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
  toggleProductSoldOut: (productId: string) => void;
  updateProductStock: (productId: string, newStock: number) => void;
  resetDemoData: () => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const STORAGE_KEYS = {
  PRODUCTS: 'girifresh_products_v1',
  CART: 'girifresh_cart_v1',
  ORDERS: 'girifresh_orders_v1',
};

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
      return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
    } catch {
      return INITIAL_PRODUCTS;
    }
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CART);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.ORDERS);
      return saved ? JSON.parse(saved) : INITIAL_ORDERS;
    } catch {
      return INITIAL_ORDERS;
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isTrackModalOpen, setIsTrackModalOpen] = useState(false);
  const [activeTrackedOrderId, setActiveTrackedOrderId] = useState('');

  const adminWhatsapp = '6281260008899';

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
  }, [orders]);

  // Listen to cross-tab storage updates so Admin & Customer pages sync in real-time
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === STORAGE_KEYS.PRODUCTS && e.newValue) {
        setProducts(JSON.parse(e.newValue));
      }
      if (e.key === STORAGE_KEYS.ORDERS && e.newValue) {
        setOrders(JSON.parse(e.newValue));
      }
      if (e.key === STORAGE_KEYS.CART && e.newValue) {
        setCart(JSON.parse(e.newValue));
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const addToCart = (
    product: Product,
    size: ProductSize,
    sugarLevel: SugarLevel,
    iceLevel: IceLevel,
    quantity: number,
    notes?: string
  ) => {
    const variant = product.variants.find((v) => v.size === size) || product.variants[0];
    const compositeId = `${product.id}-${size}-${sugarLevel}-${iceLevel}-${notes?.trim() || ''}`;

    setCart((prev) => {
      const existingIndex = prev.findIndex((item) => item.id === compositeId);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      }
      return [
        ...prev,
        {
          id: compositeId,
          productId: product.id,
          productName: product.name,
          category: product.category,
          size,
          price: variant.price,
          sugarLevel,
          iceLevel,
          quantity,
          notes: notes?.trim(),
        },
      ];
    });
  };

  const updateCartQuantity = (itemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id === itemId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const removeFromCart = (itemId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== itemId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const generateOrderCode = (): string => {
    const prefix = getTodayPrefix();
    const todayOrders = orders.filter((o) => o.id.startsWith(prefix));
    let maxSeq = 0;
    todayOrders.forEach((o) => {
      const parts = o.id.split('-');
      const seq = parseInt(parts[2] || '0', 10);
      if (!isNaN(seq) && seq > maxSeq) {
        maxSeq = seq;
      }
    });
    const nextSeq = String(maxSeq + 1).padStart(3, '0');
    return `${prefix}-${nextSeq}`;
  };

  const createOrder = (
    orderData: Omit<
      Order,
      'id' | 'createdAt' | 'orderStatus' | 'paymentStatus' | 'items' | 'totalAmount'
    >
  ): Order => {
    const totalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const newOrder: Order = {
      ...orderData,
      id: generateOrderCode(),
      createdAt: new Date().toISOString(),
      orderStatus: 'Menunggu Konfirmasi',
      paymentStatus: 'Belum Bayar',
      items: [...cart],
      totalAmount,
    };

    // Deduct daily stock for ordered items
    setProducts((prevProducts) =>
      prevProducts.map((prod) => {
        const orderedQty = cart
          .filter((item) => item.productId === prod.id)
          .reduce((sum, item) => sum + item.quantity, 0);
        if (orderedQty > 0) {
          const nextStock = Math.max(0, prod.dailyStock - orderedQty);
          return {
            ...prod,
            dailyStock: nextStock,
            isSoldOut: nextStock === 0 ? true : prod.isSoldOut,
          };
        }
        return prod;
      })
    );

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((order) => (order.id === orderId ? { ...order, orderStatus: status } : order))
    );
  };

  const updatePaymentStatus = (orderId: string, status: PaymentStatus) => {
    setOrders((prev) =>
      prev.map((order) => (order.id === orderId ? { ...order, paymentStatus: status } : order))
    );
  };

  const deleteOrder = (orderId: string) => {
    setOrders((prev) => prev.filter((order) => order.id !== orderId));
  };

  const addProduct = (productData: Omit<Product, 'id'>) => {
    const newProduct: Product = {
      ...productData,
      id: `gf-${Date.now()}`,
    };
    setProducts((prev) => [...prev, newProduct]);
  };

  const updateProduct = (updatedProduct: Product) => {
    setProducts((prev) =>
      prev.map((prod) => (prod.id === updatedProduct.id ? updatedProduct : prod))
    );
  };

  const deleteProduct = (productId: string) => {
    setProducts((prev) => prev.filter((prod) => prod.id !== productId));
  };

  const toggleProductSoldOut = (productId: string) => {
    setProducts((prev) =>
      prev.map((prod) =>
        prod.id === productId ? { ...prod, isSoldOut: !prod.isSoldOut } : prod
      )
    );
  };

  const updateProductStock = (productId: string, newStock: number) => {
    const clamped = Math.max(0, newStock);
    setProducts((prev) =>
      prev.map((prod) =>
        prod.id === productId
          ? { ...prod, dailyStock: clamped, isSoldOut: clamped === 0 ? true : prod.isSoldOut }
          : prod
      )
    );
  };

  const resetDemoData = () => {
    setProducts(INITIAL_PRODUCTS);
    setOrders(INITIAL_ORDERS);
    setCart([]);
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        cart,
        orders,
        isCartOpen,
        isCheckoutOpen,
        isTrackModalOpen,
        activeTrackedOrderId,
        adminWhatsapp,
        setIsCartOpen,
        setIsCheckoutOpen,
        setIsTrackModalOpen,
        setActiveTrackedOrderId,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        createOrder,
        updateOrderStatus,
        updatePaymentStatus,
        deleteOrder,
        addProduct,
        updateProduct,
        deleteProduct,
        toggleProductSoldOut,
        updateProductStock,
        resetDemoData,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};

export const formatRupiah = (amount: number): string => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};
