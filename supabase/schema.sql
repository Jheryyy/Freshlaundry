-- ============================================================
-- FRESHLAUNDRY — SUPABASE DATABASE SCHEMA
-- Jalankan SQL ini di Supabase Dashboard -> SQL Editor
-- ============================================================

-- 1. Tabel Layanan (Services)
CREATE TABLE IF NOT EXISTS public.services (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  tagline TEXT NOT NULL,
  price INTEGER NOT NULL,
  unit TEXT NOT NULL DEFAULT 'kg',
  min_qty INTEGER NOT NULL DEFAULT 1,
  duration TEXT NOT NULL,
  popular BOOLEAN NOT NULL DEFAULT false,
  features JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. Tabel Add-ons Perawatan Tambahan
CREATE TABLE IF NOT EXISTS public.addons (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  price INTEGER NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 3. Tabel Cabang / Outlet FreshLaundry
CREATE TABLE IF NOT EXISTS public.outlets (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  city TEXT NOT NULL,
  address TEXT NOT NULL,
  distance TEXT NOT NULL DEFAULT '1.0 km',
  img_url TEXT NOT NULL,
  is_open BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 4. Tabel Simulasi Tarif (Tariffs)
CREATE TABLE IF NOT EXISTS public.tariffs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category TEXT NOT NULL,
  speed TEXT NOT NULL,
  service_id TEXT NOT NULL,
  note TEXT NOT NULL,
  item_name TEXT NOT NULL,
  price INTEGER NOT NULL,
  unit TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 5. Tabel Order Cucian
CREATE TABLE IF NOT EXISTS public.orders (
  id TEXT PRIMARY KEY,
  customer_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  service_id TEXT NOT NULL,
  service_name TEXT NOT NULL,
  qty INTEGER NOT NULL DEFAULT 1,
  unit TEXT NOT NULL DEFAULT 'kg',
  addons JSONB NOT NULL DEFAULT '[]'::jsonb,
  delivery_method TEXT NOT NULL DEFAULT 'pickup-delivery',
  address TEXT NOT NULL,
  pickup_slot TEXT NOT NULL,
  notes TEXT DEFAULT '',
  total_price INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'Dijemput',
  handled_by TEXT DEFAULT 'Online',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 6. Tabel Testimoni Pelanggan
CREATE TABLE IF NOT EXISTS public.reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'Pelanggan',
  rating INTEGER NOT NULL DEFAULT 5 CHECK (rating >= 1 AND rating <= 5),
  service TEXT NOT NULL,
  comment TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 7. Tabel Profil Staff (Admin & Kasir) terhubung dengan Supabase Auth
CREATE TABLE IF NOT EXISTS public.staff_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('admin', 'kasir')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.addons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.outlets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tariffs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.staff_profiles ENABLE ROW LEVEL SECURITY;

-- Services
DROP POLICY IF EXISTS "Public read services" ON public.services;
CREATE POLICY "Public read services" ON public.services FOR SELECT USING (true);
DROP POLICY IF EXISTS "Auth manage services" ON public.services;
CREATE POLICY "Auth manage services" ON public.services FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Addons
DROP POLICY IF EXISTS "Public read addons" ON public.addons;
CREATE POLICY "Public read addons" ON public.addons FOR SELECT USING (true);
DROP POLICY IF EXISTS "Auth manage addons" ON public.addons;
CREATE POLICY "Auth manage addons" ON public.addons FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Outlets
DROP POLICY IF EXISTS "Public read outlets" ON public.outlets;
CREATE POLICY "Public read outlets" ON public.outlets FOR SELECT USING (true);
DROP POLICY IF EXISTS "Auth manage outlets" ON public.outlets;
CREATE POLICY "Auth manage outlets" ON public.outlets FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Tariffs
DROP POLICY IF EXISTS "Public read tariffs" ON public.tariffs;
CREATE POLICY "Public read tariffs" ON public.tariffs FOR SELECT USING (true);
DROP POLICY IF EXISTS "Auth manage tariffs" ON public.tariffs;
CREATE POLICY "Auth manage tariffs" ON public.tariffs FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Orders
DROP POLICY IF EXISTS "Public read orders" ON public.orders;
CREATE POLICY "Public read orders" ON public.orders FOR SELECT USING (true);
DROP POLICY IF EXISTS "Public create orders" ON public.orders;
CREATE POLICY "Public create orders" ON public.orders FOR INSERT WITH CHECK (true);
DROP POLICY IF EXISTS "Auth update orders" ON public.orders;
CREATE POLICY "Auth update orders" ON public.orders FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "Auth delete orders" ON public.orders;
CREATE POLICY "Auth delete orders" ON public.orders FOR DELETE TO authenticated USING (true);

-- Reviews
DROP POLICY IF EXISTS "Public read reviews" ON public.reviews;
CREATE POLICY "Public read reviews" ON public.reviews FOR SELECT USING (true);
DROP POLICY IF EXISTS "Public create reviews" ON public.reviews;
CREATE POLICY "Public create reviews" ON public.reviews FOR INSERT WITH CHECK (true);

-- Staff Profiles
DROP POLICY IF EXISTS "Auth read staff_profiles" ON public.staff_profiles;
CREATE POLICY "Auth read staff_profiles" ON public.staff_profiles FOR SELECT TO authenticated USING (true);

-- ============================================================
-- DATA AWAL TABEL (SERVICES, ADDONS, OUTLETS, TARIFFS, ORDERS, REVIEWS)
-- ============================================================
INSERT INTO public.services (id, name, tagline, price, unit, min_qty, duration, popular, features)
VALUES
  ('cuci-komplit', 'Cuci Komplit Reguler', 'Cuci bersih, kering higienis, setrika uap & lipat rapi', 8000, 'kg', 3, '48 Jam', true, jsonb_build_array('1 Mesin 1 Pelanggan', 'Deterjen Ramah Kulit', 'Parfum Tahan 48 Jam')),
  ('cuci-kilat', 'Cuci Kilat 3 Jam', 'Layanan ekspres 3 jam selesai, langsung wangi dan siap pakai', 16000, 'kg', 3, '3 Jam', false, jsonb_build_array('Prioritas Mesin', 'Setrika Uap Pro', 'Gratis Pick-up Express')),
  ('dry-clean', 'Dry Clean & Jas', 'Perawatan khusus jas, kebaya, gaun & bahan sensitif', 35000, 'pcs', 1, '48 Jam', false, jsonb_build_array('Anti Susut & Pudar', 'Hanger Eksklusif', 'Cover Plastik Tebal')),
  ('sepatu-tas', 'Deep Clean Sepatu & Tas', 'Deep clean sneakers, kulit, kanvas & ransel kesayangan', 40000, 'pasang', 1, '48 Jam', false, jsonb_build_array('Sikat Lembut Khusus', 'Anti Jamur & Bau', 'Unyellowing Ringan')),
  ('bedcover', 'Bedcover & Sprei Jumbo', 'Bebas tungau, empuk & wangi segar seperti baru', 25000, 'pcs', 1, '24-36 Jam', false, jsonb_build_array('Cuci Air Hangat', 'Anti Tungau & Bakteri', 'Vacuum Pack Opsional'))
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.addons (id, name, price)
VALUES
  ('parfum-ekstra', 'Parfum Ekstra (Sakura / Linen)', 5000),
  ('antialergi', 'Liquid Antiseptik & Antialergi', 7000),
  ('stain-remover', 'Treatment Noda Membandel', 10000)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.outlets (id, name, city, address, distance, img_url, is_open)
VALUES
  ('out-margonda', 'FreshLaundry Margonda Raya', 'Depok', 'Jl. Margonda Raya No. 214, Kemiri Muka, Kota Depok', '0.7 km', 'https://images.unsplash.com/photo-1545173168-9f1947eebb7f?auto=format&fit=crop&w=700&q=80', true),
  ('out-kelapa-dua', 'FreshLaundry Kelapa Dua', 'Depok', 'Jl. Akses UI No. 48, Tugu, Cimanggis, Kota Depok', '1.5 km', 'https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?auto=format&fit=crop&w=700&q=80', true),
  ('out-kemang', 'FreshLaundry Kemang Selatan', 'Jakarta', 'Jl. Kemang Selatan VIII No. 19, Jakarta Selatan', '2.9 km', 'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=700&q=80', true),
  ('out-pajajaran', 'FreshLaundry Pajajaran', 'Bogor', 'Jl. Raya Pajajaran No. 82, Bogor Tengah, Kota Bogor', '3.6 km', 'https://images.unsplash.com/photo-1545173168-9f1947eebb7f?auto=format&fit=crop&w=700&q=80', true),
  ('out-bintaro', 'FreshLaundry Bintaro Sektor 7', 'Tangerang', 'Ruko Emerald Avenue Blok EA-12, Bintaro, Tangerang Selatan', '4.4 km', 'https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?auto=format&fit=crop&w=700&q=80', true),
  ('out-galaxy', 'FreshLaundry Grand Galaxy', 'Bekasi', 'Jl. Boulevard Raya Barat No. 31, Bekasi Selatan', '5.2 km', 'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=700&q=80', true)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.tariffs (category, speed, service_id, note, item_name, price, unit, sort_order)
SELECT v.category, v.speed, v.service_id, v.note, v.item_name, v.price, v.unit, v.sort_order
FROM (
  VALUES
    ('Daily Kiloan', 'Regular', 'cuci-komplit', 'Min. 3 kg • tarif per kilogram', 'Cuci Kering Lipat', 7000, '/kg', 1),
    ('Daily Kiloan', 'Regular', 'cuci-komplit', 'Min. 3 kg • tarif per kilogram', 'Cuci Komplit (Cuci + Setrika)', 8000, '/kg', 2),
    ('Daily Kiloan', 'Regular', 'cuci-komplit', 'Min. 3 kg • tarif per kilogram', 'Setrika Uap Saja', 5500, '/kg', 3),
    ('Daily Kiloan', 'One Day', 'cuci-komplit', 'Min. 3 kg • tarif per kilogram', 'Cuci Kering Lipat (24 Jam)', 9500, '/kg', 4),
    ('Daily Kiloan', 'One Day', 'cuci-komplit', 'Min. 3 kg • tarif per kilogram', 'Cuci Komplit (24 Jam)', 11000, '/kg', 5),
    ('Daily Kiloan', 'Express', 'cuci-kilat', 'Min. 3 kg • tarif per kilogram', 'Cuci Komplit Express (6 Jam)', 14000, '/kg', 6),
    ('Daily Kiloan', 'Kilat', 'cuci-kilat', 'Min. 3 kg • tarif per kilogram', 'Cuci Komplit Kilat (3 Jam)', 16000, '/kg', 7),

    ('Premium Satuan', 'Regular', 'dry-clean', 'Perawatan khusus per potong pakaian', 'Kemeja / Blouse Kerja', 15000, '/pcs', 10),
    ('Premium Satuan', 'Regular', 'dry-clean', 'Perawatan khusus per potong pakaian', 'Jas / Blazer Setelan', 35000, '/set', 11),
    ('Premium Satuan', 'Regular', 'dry-clean', 'Perawatan khusus per potong pakaian', 'Gaun / Kebaya Pesta', 45000, '/pcs', 12),
    ('Premium Satuan', 'One Day', 'dry-clean', 'Perawatan khusus per potong pakaian', 'Kemeja / Blouse (24 Jam)', 20000, '/pcs', 13),
    ('Premium Satuan', 'One Day', 'dry-clean', 'Perawatan khusus per potong pakaian', 'Jas / Blazer (24 Jam)', 45000, '/set', 14),
    ('Premium Satuan', 'Express', 'dry-clean', 'Perawatan khusus per potong pakaian', 'Kemeja Express (6 Jam)', 25000, '/pcs', 15),
    ('Premium Satuan', 'Kilat', 'dry-clean', 'Perawatan khusus per potong pakaian', 'Kemeja Kilat (3 Jam)', 30000, '/pcs', 16),

    ('Households', 'Regular', 'bedcover', 'Pencucian anti-tungau & pengeringan higienis', 'Bed Cover Single / Double', 25000, '/pcs', 20),
    ('Households', 'Regular', 'bedcover', 'Pencucian anti-tungau & pengeringan higienis', 'Sprei Set Lengkap', 15000, '/set', 21),
    ('Households', 'Regular', 'bedcover', 'Pencucian anti-tungau & pengeringan higienis', 'Gorden Tebal', 12000, '/m²', 22),
    ('Households', 'Regular', 'bedcover', 'Pencucian anti-tungau & pengeringan higienis', 'Stroller Bayi Steril', 65000, '/unit', 23),
    ('Households', 'One Day', 'bedcover', 'Pencucian anti-tungau & pengeringan higienis', 'Bed Cover (24 Jam)', 35000, '/pcs', 24),
    ('Households', 'One Day', 'bedcover', 'Pencucian anti-tungau & pengeringan higienis', 'Sprei Set (24 Jam)', 22000, '/set', 25),
    ('Households', 'Express', 'bedcover', 'Pencucian anti-tungau & pengeringan higienis', 'Bed Cover Express (6 Jam)', 42000, '/pcs', 26),
    ('Households', 'Kilat', 'bedcover', 'Pencucian anti-tungau & pengeringan higienis', 'Bed Cover Kilat (3 Jam)', 50000, '/pcs', 27),

    ('Shoes & Bags', 'Regular', 'sepatu-tas', 'Deep clean treatment & deodorizing', 'Fast Clean Sneakers', 30000, '/pasang', 30),
    ('Shoes & Bags', 'Regular', 'sepatu-tas', 'Deep clean treatment & deodorizing', 'Deep Clean Sneakers / Kanvas', 40000, '/pasang', 31),
    ('Shoes & Bags', 'Regular', 'sepatu-tas', 'Deep clean treatment & deodorizing', 'Laundry Tas Ransel / Tote', 35000, '/pcs', 32),
    ('Shoes & Bags', 'One Day', 'sepatu-tas', 'Deep clean treatment & deodorizing', 'Deep Clean Sepatu (24 Jam)', 55000, '/pasang', 33),
    ('Shoes & Bags', 'One Day', 'sepatu-tas', 'Deep clean treatment & deodorizing', 'Laundry Tas (24 Jam)', 48000, '/pcs', 34),
    ('Shoes & Bags', 'Express', 'sepatu-tas', 'Deep clean treatment & deodorizing', 'Fast Clean Express (6 Jam)', 60000, '/pasang', 35),
    ('Shoes & Bags', 'Kilat', 'sepatu-tas', 'Deep clean treatment & deodorizing', 'Fast Clean Kilat (3 Jam)', 70000, '/pasang', 36)
) AS v(category, speed, service_id, note, item_name, price, unit, sort_order)
WHERE NOT EXISTS (
  SELECT 1 FROM public.tariffs t
  WHERE t.category = v.category AND t.speed = v.speed AND t.item_name = v.item_name
);
