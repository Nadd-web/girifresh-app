-- Skema Tabel Supabase untuk Aplikasi GiriFresh

CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  tagline TEXT NOT NULL,
  description TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('Classic', 'Sparkling', 'Special')),
  badge TEXT,
  variants JSONB NOT NULL DEFAULT '[]'::jsonb,
  daily_stock INTEGER NOT NULL DEFAULT 0,
  is_sold_out BOOLEAN NOT NULL DEFAULT FALSE,
  accent_color TEXT NOT NULL DEFAULT 'green' CHECK (accent_color IN ('green', 'coral')),
  highlights JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS orders (
  id TEXT PRIMARY KEY,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  order_type TEXT NOT NULL CHECK (order_type IN ('Dine-in', 'Pickup', 'Delivery')),
  delivery_address TEXT,
  table_number TEXT,
  payment_method TEXT NOT NULL CHECK (payment_method IN ('QRIS', 'Tunai')),
  payment_status TEXT NOT NULL DEFAULT 'Belum Bayar' CHECK (payment_status IN ('Belum Bayar', 'Lunas')),
  order_status TEXT NOT NULL DEFAULT 'Menunggu Konfirmasi',
  items JSONB NOT NULL DEFAULT '[]'::jsonb,
  total_amount INTEGER NOT NULL DEFAULT 0,
  notes TEXT
);

-- Aktifkan Row Level Security (RLS) dengan akses publik untuk demo/UMKM
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read/write on products" ON products
  FOR ALL USING (true) WITH CHECK (true);

CREATE POLICY "Allow public read/write on orders" ON orders
  FOR ALL USING (true) WITH CHECK (true);
