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
import { supabase } from '../lib/supabase';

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

// Supabase row mappers
const mapProductToRow = (p: Product) => ({
  id: p.id,
  name: p.name,
  tagline: p.tagline,
  description: p.description,
  category: p.category,
  badge: p.badge ?? null,
  variants: p.variants,
  daily_stock: p.dailyStock,
  is_sold_out: p.isSoldOut,
  accent_color: p.accentColor,
  highlights: p.highlights,
});

const mapRowToProduct = (row: Record<string, unknown>): Product => ({
  id: String(row.id),
  name: String(row.name ?? ''),
  tagline: String(row.tagline ?? ''),
  description: String(row.description ?? ''),
  category: (row.category as Product['category']) ?? 'Classic',
  badge: row.badge ? String(row.badge) : undefined,
  variants: Array.isArray(row.variants) ? (row.variants as Product['variants']) : [],
  dailyStock: Number(row.daily_stock ?? 0),
  isSoldOut: Boolean(row.is_sold_out),
  accentColor: (row.accent_color as Product['accentColor']) ?? 'green',
  highlights: Array.isArray(row.highlights) ? (row.highlights as string[]) : [],
});

const mapOrderToRow = (o: Order) => ({
  id: o.id,
  created_at: o.createdAt,
  customer_name: o.customerName,
  customer_phone: o.customerPhone,
  order_type: o.orderType,
  delivery_address: o.deliveryAddress ?? null,
  table_number: o.tableNumber ?? null,
  payment_method: o.paymentMethod,
  payment_status: o.paymentStatus,
  order_status: o.orderStatus,
  items: o.items,
  total_amount: o.totalAmount,
  notes: o.notes ?? null,
});

const mapRowToOrder = (row: Record<string, unknown>): Order => ({
  id: String(row.id),
  createdAt: String(row.created_at ?? new Date().toISOString()),
  customerName: String(row.customer_name ?? ''),
  customerPhone: String(row.customer_phone ?? ''),
  orderType: (row.order_type as Order['orderType']) ?? 'Pickup',
  deliveryAddress: row.delivery_address ? String(row.delivery_address) : undefined,
  tableNumber: row.table_number ? String(row.table_number) : undefined,
  paymentMethod: (row.payment_method as Order['paymentMethod']) ?? 'QRIS',
  paymentStatus: (row.payment_status as Order['paymentStatus']) ?? 'Belum Bayar',
  orderStatus: (row.order_status as Order['orderStatus']) ?? 'Menunggu Konfirmasi',
  items: Array.isArray(row.items) ? (row.items as CartItem[]) : [],
  totalAmount: Number(row.total_amount ?? 0),
  notes: row.notes ? String(row.notes) : undefined,
});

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

  // Load initial data from Supabase (with automatic seed if products table is empty) & subscribe to realtime updates
  useEffect(() => {
    if (!supabase) return;
    const client = supabase;

    const syncInitialData = async () => {
      try {
        const { data: prodData, error: prodError } = await client
          .from('products')
          .select('*')
          .order('created_at', { ascending: true });

        if (!prodError && prodData) {
          if (prodData.length === 0) {
            const seedRows = INITIAL_PRODUCTS.map(mapProductToRow);
            const { error: seedError } = await client.from('products').insert(seedRows);
            if (!seedError) {
              setProducts(INITIAL_PRODUCTS);
            }
          } else {
            setProducts(prodData.map(mapRowToProduct));
          }
        }

        const { data: orderData, error: orderError } = await client
          .from('orders')
          .select('*')
          .order('created_at', { ascending: false });

        if (!orderError && orderData) {
          setOrders(orderData.map(mapRowToOrder));
        }
      } catch (err) {
        console.error('Supabase sync error:', err);
      }
    };

    syncInitialData();

    const channel = client
      .channel('girifresh-realtime')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'products' },
        () => {
          client
            .from('products')
            .select('*')
            .order('created_at', { ascending: true })
            .then(({ data }) => {
              if (data && data.length > 0) {
                setProducts(data.map(mapRowToProduct));
              }
            });
        }
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'orders' },
        () => {
          client
            .from('orders')
            .select('*')
            .order('created_at', { ascending: false })
            .then(({ data }) => {
              if (data) {
                setOrders(data.map(mapRowToOrder));
              }
            });
        }
      )
      .subscribe();

    return () => {
      client.removeChannel(channel);
    };
  }, []);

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
    const cartSnapshot = [...cart];
    const totalAmount = cartSnapshot.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const newOrder: Order = {
      ...orderData,
      id: generateOrderCode(),
      createdAt: new Date().toISOString(),
      orderStatus: 'Menunggu Konfirmasi',
      paymentStatus: 'Belum Bayar',
      items: cartSnapshot,
      totalAmount,
    };

    // Calculate stock updates synchronously from current products
    const stockUpdates = products
      .map((prod) => {
        const orderedQty = cartSnapshot
          .filter((item) => item.productId === prod.id)
          .reduce((sum, item) => sum + item.quantity, 0);
        if (orderedQty <= 0) return null;
        const nextStock = Math.max(0, prod.dailyStock - orderedQty);
        return {
          id: prod.id,
          daily_stock: nextStock,
          is_sold_out: nextStock === 0 ? true : prod.isSoldOut,
        };
      })
      .filter(Boolean) as { id: string; daily_stock: number; is_sold_out: boolean }[];

    if (stockUpdates.length > 0) {
      setProducts((prevProducts) =>
        prevProducts.map((prod) => {
          const upd = stockUpdates.find((u) => u.id === prod.id);
          return upd
            ? { ...prod, dailyStock: upd.daily_stock, isSoldOut: upd.is_sold_out }
            : prod;
        })
      );
    }

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();

    // Persist order and decrement daily_stock in Supabase
    if (supabase) {
      const client = supabase;
      Promise.resolve(client.from('orders').insert(mapOrderToRow(newOrder)))
        .then(({ error }) => {
          if (error) console.error('Supabase insert order error:', error);
        })
        .catch((err) => {
          console.error('Supabase insert order error:', err);
        });

      stockUpdates.forEach((upd) => {
        Promise.resolve(
          client
            .from('products')
            .update({ daily_stock: upd.daily_stock, is_sold_out: upd.is_sold_out })
            .eq('id', upd.id)
        )
          .then(({ error }) => {
            if (error) console.error('Supabase update daily_stock error:', error);
          })
          .catch((err) => {
            console.error('Supabase update daily_stock error:', err);
          });
      });
    } else {
      console.error(
        'Supabase insert order skipped: VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY is empty.'
      );
    }

    // Send order summary to Google Sheets Webhook if configured
    const sheetsWebhookUrl = import.meta.env.VITE_SHEETS_WEBHOOK_URL as string | undefined;
    if (sheetsWebhookUrl) {
      const itemsSummary = cartSnapshot
        .map((item) => `${item.productName} (${item.size}) x${item.quantity}`)
        .join(', ');

      fetch(sheetsWebhookUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          order_code: newOrder.id,
          customer_name: newOrder.customerName,
          customer_phone: newOrder.customerPhone,
          order_type: newOrder.orderType,
          items_summary: itemsSummary,
          total_amount: newOrder.totalAmount,
          payment_method: newOrder.paymentMethod,
          status: newOrder.orderStatus,
        }),
      }).catch((err) => {
        console.error('Google Sheets webhook error:', err);
      });
    }

    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((order) => (order.id === orderId ? { ...order, orderStatus: status } : order))
    );
    if (supabase) {
      supabase
        .from('orders')
        .update({ order_status: status })
        .eq('id', orderId)
        .then(({ error }) => {
          if (error) console.error('Supabase updateOrderStatus error:', error);
        });
    }
  };

  const updatePaymentStatus = (orderId: string, status: PaymentStatus) => {
    setOrders((prev) =>
      prev.map((order) => (order.id === orderId ? { ...order, paymentStatus: status } : order))
    );
    if (supabase) {
      supabase
        .from('orders')
        .update({ payment_status: status })
        .eq('id', orderId)
        .then(({ error }) => {
          if (error) console.error('Supabase updatePaymentStatus error:', error);
        });
    }
  };

  const deleteOrder = (orderId: string) => {
    setOrders((prev) => prev.filter((order) => order.id !== orderId));
    if (supabase) {
      supabase
        .from('orders')
        .delete()
        .eq('id', orderId)
        .then(({ error }) => {
          if (error) console.error('Supabase deleteOrder error:', error);
        });
    }
  };

  const addProduct = (productData: Omit<Product, 'id'>) => {
    const newProduct: Product = {
      ...productData,
      id: `gf-${Date.now()}`,
    };
    setProducts((prev) => [...prev, newProduct]);
    if (supabase) {
      supabase
        .from('products')
        .insert(mapProductToRow(newProduct))
        .then(({ error }) => {
          if (error) console.error('Supabase addProduct error:', error);
        });
    }
  };

  const updateProduct = (updatedProduct: Product) => {
    setProducts((prev) =>
      prev.map((prod) => (prod.id === updatedProduct.id ? updatedProduct : prod))
    );
    if (supabase) {
      supabase
        .from('products')
        .update(mapProductToRow(updatedProduct))
        .eq('id', updatedProduct.id)
        .then(({ error }) => {
          if (error) console.error('Supabase updateProduct error:', error);
        });
    }
  };

  const deleteProduct = (productId: string) => {
    setProducts((prev) => prev.filter((prod) => prod.id !== productId));
    if (supabase) {
      supabase
        .from('products')
        .delete()
        .eq('id', productId)
        .then(({ error }) => {
          if (error) console.error('Supabase deleteProduct error:', error);
        });
    }
  };

  const toggleProductSoldOut = (productId: string) => {
    let nextSoldOut = false;
    setProducts((prev) =>
      prev.map((prod) => {
        if (prod.id === productId) {
          nextSoldOut = !prod.isSoldOut;
          return { ...prod, isSoldOut: nextSoldOut };
        }
        return prod;
      })
    );
    if (supabase) {
      supabase
        .from('products')
        .update({ is_sold_out: nextSoldOut })
        .eq('id', productId)
        .then(({ error }) => {
          if (error) console.error('Supabase toggleProductSoldOut error:', error);
        });
    }
  };

  const updateProductStock = (productId: string, newStock: number) => {
    const clamped = Math.max(0, newStock);
    let nextSoldOut = clamped === 0;
    setProducts((prev) =>
      prev.map((prod) => {
        if (prod.id === productId) {
          nextSoldOut = clamped === 0 ? true : prod.isSoldOut;
          return { ...prod, dailyStock: clamped, isSoldOut: nextSoldOut };
        }
        return prod;
      })
    );
    if (supabase) {
      supabase
        .from('products')
        .update({ daily_stock: clamped, is_sold_out: nextSoldOut })
        .eq('id', productId)
        .then(({ error }) => {
          if (error) console.error('Supabase updateProductStock error:', error);
        });
    }
  };

  const resetDemoData = () => {
    setProducts(INITIAL_PRODUCTS);
    setOrders(INITIAL_ORDERS);
    setCart([]);
    if (supabase) {
      const client = supabase;
      client
        .from('products')
        .upsert(INITIAL_PRODUCTS.map(mapProductToRow))
        .then(({ error }) => {
          if (error) console.error('Supabase reset products error:', error);
        });
      client
        .from('orders')
        .upsert(INITIAL_ORDERS.map(mapOrderToRow))
        .then(({ error }) => {
          if (error) console.error('Supabase reset orders error:', error);
        });
    }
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
