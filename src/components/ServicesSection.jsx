import { useMemo, useState } from 'react';
import { CITY_ADJUSTMENT } from '../data/laundryData';
import { useLaundry } from '../context/LaundryContext';

const CITIES = ['Depok', 'Jakarta', 'Bogor', 'Tangerang', 'Bekasi'];
const CATEGORIES = ['Daily Kiloan', 'Premium Satuan', 'Households', 'Shoes & Bags'];
const SPEEDS = [
  { key: 'Regular', label: 'Reguler', sub: '48 jam' },
  { key: 'One Day', label: 'One Day', sub: '24 jam' },
  { key: 'Express', label: 'Express', sub: '6 jam' },
  { key: 'Kilat', label: 'Kilat', sub: '3 jam' },
];

export default function ServicesSection({ onSelectService }) {
  const { tariffs, dbStatus, setSelectedServiceId } = useLaundry();
  const [city, setCity] = useState('Depok');
  const [category, setCategory] = useState('Daily Kiloan');
  const [speed, setSpeed] = useState('Regular');

  const list = useMemo(() => {
    const exact = tariffs.filter((t) => t.category === category && t.speed === speed);
    if (exact.length > 0) return exact;
    return tariffs.filter((t) => t.category === category && t.speed === 'Regular');
  }, [tariffs, category, speed]);

  const catNote = list[0]?.note || 'Tarif standar FreshLaundry';
  const catServiceId = list[0]?.serviceId || '';
  const addCost = CITY_ADJUSTMENT[city] || 0;

  const handleCategoryClick = (catName) => {
    setCategory(catName);
    document.getElementById('harga')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOrderThisPackage = () => {
    if (catServiceId) {
      setSelectedServiceId(catServiceId);
    }
    onSelectService();
  };

  return (
    <>
      {/* LAYANAN LENGKAP FRESHLAUNDRY */}
      <section id="layanan" className="py-16 md:py-20 bg-primary-subtle/70 border-y-2 border-ink">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 text-center">
          <span className="inline-block bg-white text-primary border-2 border-primary px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider mb-3">
            Kategori Perawatan
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-ink tracking-tight mb-3">
            Layanan Lengkap FreshLaundry
          </h2>
          <p className="text-sm sm:text-base text-gray-600 max-w-xl mx-auto mb-12">
            Klik kategori layanan di bawah untuk melihat estimasi tarif sesuai kota Anda.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-w-4xl mx-auto">
            <button
              type="button"
              onClick={() => handleCategoryClick('Daily Kiloan')}
              className="group bg-white border-2 border-ink rounded-2xl p-5 shadow-brutal-xs hover:-translate-y-1 hover:shadow-brutal-sm transition flex flex-col items-center cursor-pointer"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary-subtle border-2 border-ink flex items-center justify-center text-primary mb-3 group-hover:bg-primary group-hover:text-white transition">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 3h12l2 4v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7l2-4Z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 11h6m-6 4h4" />
                </svg>
              </div>
              <span className="text-sm font-extrabold text-ink">Cuci Komplit Kiloan</span>
              <span className="text-[11px] font-semibold text-gray-500 mt-0.5">Cuci + Kering + Setrika</span>
            </button>

            <button
              type="button"
              onClick={() => handleCategoryClick('Daily Kiloan')}
              className="group bg-white border-2 border-ink rounded-2xl p-5 shadow-brutal-xs hover:-translate-y-1 hover:shadow-brutal-sm transition flex flex-col items-center cursor-pointer"
            >
              <div className="w-14 h-14 rounded-2xl bg-secondary/40 border-2 border-ink flex items-center justify-center text-ink mb-3 group-hover:bg-secondary transition">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
                  <rect x="3" y="4" width="18" height="16" rx="2" />
                </svg>
              </div>
              <span className="text-sm font-extrabold text-ink">Cuci Kering Lipat</span>
              <span className="text-[11px] font-semibold text-gray-500 mt-0.5">Pakaian harian praktis</span>
            </button>

            <button
              type="button"
              onClick={() => handleCategoryClick('Shoes & Bags')}
              className="group bg-white border-2 border-ink rounded-2xl p-5 shadow-brutal-xs hover:-translate-y-1 hover:shadow-brutal-sm transition flex flex-col items-center cursor-pointer"
            >
              <div className="w-14 h-14 rounded-2xl bg-tertiary-subtle border-2 border-ink flex items-center justify-center text-tertiary mb-3 group-hover:bg-tertiary group-hover:text-white transition">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 16.5V14c0-1.1.9-2 2-2h3.5l2.5-3.5 3.5 3.5H19a2 2 0 0 1 2 2v2.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 16.5Z"
                  />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 15.5h18" />
                </svg>
              </div>
              <span className="text-sm font-extrabold text-ink">Deep Clean Sepatu</span>
              <span className="text-[11px] font-semibold text-gray-500 mt-0.5">Sneakers, kulit &amp; kanvas</span>
            </button>

            <button
              type="button"
              onClick={() => handleCategoryClick('Shoes & Bags')}
              className="group bg-white border-2 border-ink rounded-2xl p-5 shadow-brutal-xs hover:-translate-y-1 hover:shadow-brutal-sm transition flex flex-col items-center cursor-pointer"
            >
              <div className="w-14 h-14 rounded-2xl bg-purple-100 border-2 border-ink flex items-center justify-center text-purple-700 mb-3 group-hover:bg-purple-600 group-hover:text-white transition">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 7V5a3 3 0 0 1 6 0v2m-9 0h12a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6" />
                </svg>
              </div>
              <span className="text-sm font-extrabold text-ink">Perawatan Tas</span>
              <span className="text-[11px] font-semibold text-gray-500 mt-0.5">Ransel, koper &amp; handbag</span>
            </button>

            <button
              type="button"
              onClick={() => handleCategoryClick('Households')}
              className="group bg-white border-2 border-ink rounded-2xl p-5 shadow-brutal-xs hover:-translate-y-1 hover:shadow-brutal-sm transition flex flex-col items-center cursor-pointer"
            >
              <div className="w-14 h-14 rounded-2xl bg-sky-100 border-2 border-ink flex items-center justify-center text-sky-700 mb-3 group-hover:bg-sky-600 group-hover:text-white transition">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 11V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4M2 15h20v4H2v-4Zm2-4h16v4H4v-4Z" />
                </svg>
              </div>
              <span className="text-sm font-extrabold text-ink">Bed Cover &amp; Sprei</span>
              <span className="text-[11px] font-semibold text-gray-500 mt-0.5">Bebas tungau &amp; lembut</span>
            </button>

            <button
              type="button"
              onClick={() => handleCategoryClick('Households')}
              className="group bg-white border-2 border-ink rounded-2xl p-5 shadow-brutal-xs hover:-translate-y-1 hover:shadow-brutal-sm transition flex flex-col items-center cursor-pointer"
            >
              <div className="w-14 h-14 rounded-2xl bg-amber-100 border-2 border-ink flex items-center justify-center text-amber-700 mb-3 group-hover:bg-amber-500 group-hover:text-white transition">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 4h16v16H4V4Zm4 0v16m8-16v16M4 9h16M4 15h16" />
                </svg>
              </div>
              <span className="text-sm font-extrabold text-ink">Karpet &amp; Gorden</span>
              <span className="text-[11px] font-semibold text-gray-500 mt-0.5">Cuci bilas bertekanan</span>
            </button>

            <button
              type="button"
              onClick={() => handleCategoryClick('Premium Satuan')}
              className="group bg-white border-2 border-ink rounded-2xl p-5 shadow-brutal-xs hover:-translate-y-1 hover:shadow-brutal-sm transition flex flex-col items-center cursor-pointer"
            >
              <div className="w-14 h-14 rounded-2xl bg-rose-100 border-2 border-ink flex items-center justify-center text-rose-700 mb-3 group-hover:bg-rose-600 group-hover:text-white transition">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 3a2 2 0 0 1 2 2c0 .74-.4 1.39-1 1.73V8l7 4.5a1.5 1.5 0 0 1-.82 2.75H4.82A1.5 1.5 0 0 1 4 12.5L11 8V6.73A2 2 0 0 1 12 3Z"
                  />
                </svg>
              </div>
              <span className="text-sm font-extrabold text-ink">Jas &amp; Gaun Formal</span>
              <span className="text-[11px] font-semibold text-gray-500 mt-0.5">Steam press &amp; hanger</span>
            </button>

            <button
              type="button"
              onClick={() => handleCategoryClick('Households')}
              className="group bg-white border-2 border-ink rounded-2xl p-5 shadow-brutal-xs hover:-translate-y-1 hover:shadow-brutal-sm transition flex flex-col items-center cursor-pointer"
            >
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 border-2 border-ink flex items-center justify-center text-emerald-700 mb-3 group-hover:bg-emerald-600 group-hover:text-white transition">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <circle cx="9" cy="19" r="2" />
                  <circle cx="17" cy="19" r="2" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 7h11l3 7H7L5 7Zm0 0L3.5 4H2" />
                </svg>
              </div>
              <span className="text-sm font-extrabold text-ink">Stroller &amp; Baby Gear</span>
              <span className="text-[11px] font-semibold text-gray-500 mt-0.5">Sterilisasi aman bayi</span>
            </button>
          </div>
        </div>
      </section>

      {/* DAFTAR TARIF INTERAKTIF */}
      <section id="harga" className="py-16 md:py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="inline-block bg-primary-subtle text-primary border-2 border-primary px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider mb-3">
              Transparan &amp; Terjangkau
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-ink tracking-tight mb-2">
              Simulasi Tarif FreshLaundry
            </h2>
            <p className="text-sm text-gray-600">
              Pilih kota, kategori cucian, dan durasi pengerjaan yang Anda butuhkan.
            </p>
          </div>

          {/* City Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2 mb-3">
            {CITIES.map((c) => {
              const active = city === c;
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCity(c)}
                  className={`px-4 py-1.5 rounded-full text-xs font-extrabold border-2 border-ink transition cursor-pointer ${
                    active ? 'bg-primary text-white shadow-brutal-xs' : 'bg-white text-ink hover:bg-gray-50'
                  }`}
                >
                  {c}
                </button>
              );
            })}
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-1.5 rounded-full text-xs font-extrabold border-2 border-ink transition cursor-pointer ${
                    active ? 'bg-tertiary text-white shadow-brutal-xs' : 'bg-white text-ink hover:bg-gray-50'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Price Card Box */}
          <div className="max-w-2xl mx-auto bg-white border-2 border-ink rounded-3xl p-5 sm:p-7 shadow-brutal-md">
            <div className="flex flex-wrap items-center gap-2 pb-4 border-b border-gray-200">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-gray-400 mr-2">
                DURASI
              </span>
              {SPEEDS.map((sp) => {
                const active = speed === sp.key;
                return (
                  <button
                    key={sp.key}
                    type="button"
                    onClick={() => setSpeed(sp.key)}
                    className={`px-3.5 py-1.5 rounded-xl border-2 text-xs font-extrabold transition cursor-pointer ${
                      active
                        ? 'border-ink bg-primary text-white'
                        : 'border-gray-300 bg-white text-ink hover:border-ink'
                    }`}
                  >
                    {sp.label}
                    <span
                      className={`block text-[10px] font-medium ${
                        active ? 'opacity-90' : 'text-gray-500'
                      }`}
                    >
                      {sp.sub}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="text-xs font-semibold text-gray-500 py-2.5 border-b border-gray-100">
              {catNote} (<span className="text-ink font-bold">{city}</span>)
            </div>

            <div className="divide-y divide-gray-100 my-1">
              {list.length === 0 ? (
                <div className="py-6 text-center text-xs font-semibold text-gray-500">
                  {dbStatus === 'connecting'
                    ? 'Memuat daftar tarif dari database...'
                    : 'Belum ada data tarif di tabel tariffs.'}
                </div>
              ) : (
                list.map((item) => {
                  const finalPrice = item.price + addCost;
                  return (
                    <div key={item.id || item.name} className="py-3.5 flex items-center justify-between gap-4">
                      <span className="text-sm font-bold text-ink">{item.name}</span>
                      <span className="text-sm sm:text-base font-extrabold text-primary tabular-nums font-mono">
                        Rp{finalPrice.toLocaleString('id-ID')}
                        <span className="text-xs font-sans font-semibold text-gray-500">{item.unit}</span>
                      </span>
                    </div>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between text-[11px] text-gray-500 mt-4 pt-3 border-t border-gray-100">
              <span>Gratis antar-jemput dalam radius 3 km dari cabang</span>
              <span className="font-bold text-primary">1 Mesin 1 Order</span>
            </div>
          </div>

          <div className="text-center mt-8">
            <button
              type="button"
              onClick={handleOrderThisPackage}
              className="inline-flex items-center justify-center gap-2 bg-secondary hover:bg-secondary-hover text-ink font-extrabold text-sm px-8 py-3.5 rounded-full btn-brutal cursor-pointer"
            >
              <span>Pesan Paket Ini</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* CARA KERJA (4-Step Horizontal Process Flow) */}
      <section className="py-16 md:py-20 bg-mint border-t-2 border-ink">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block bg-white text-ink border-2 border-ink px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider shadow-brutal-xs mb-3">
              Alur Pemesanan
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-ink tracking-tight mb-2">
              Cucian Beres dalam 4 Langkah Mudah
            </h2>
            <p className="text-sm sm:text-base text-gray-600">
              Anda fokus pada aktivitas harian, urusan cucian biar tim FreshLaundry yang tangani.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-white border-2 border-ink rounded-2xl p-6 shadow-brutal-sm">
              <div className="w-10 h-10 rounded-xl bg-primary text-white font-extrabold text-sm border-2 border-ink flex items-center justify-center mb-4 font-mono">
                01
              </div>
              <h3 className="text-base font-extrabold text-ink mb-1.5">Isi Formulir Pickup</h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                Pilih jenis layanan dan alamat penjemputan melalui form di bawah.
              </p>
            </div>
            <div className="bg-white border-2 border-ink rounded-2xl p-6 shadow-brutal-sm">
              <div className="w-10 h-10 rounded-xl bg-secondary text-ink font-extrabold text-sm border-2 border-ink flex items-center justify-center mb-4 font-mono">
                02
              </div>
              <h3 className="text-base font-extrabold text-ink mb-1.5">Kurir Tiba 30 Menit</h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                Kurir menjemput pakaian kotor dan menimbang transparan di lokasi.
              </p>
            </div>
            <div className="bg-white border-2 border-ink rounded-2xl p-6 shadow-brutal-sm">
              <div className="w-10 h-10 rounded-xl bg-tertiary text-white font-extrabold text-sm border-2 border-ink flex items-center justify-center mb-4 font-mono">
                03
              </div>
              <h3 className="text-base font-extrabold text-ink mb-1.5">Proses Cuci Higienis</h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                Dicuci terpisah 1 mesin 1 pelanggan dengan deterjen anti-bakteri.
              </p>
            </div>
            <div className="bg-white border-2 border-ink rounded-2xl p-6 shadow-brutal-sm">
              <div className="w-10 h-10 rounded-xl bg-ink text-white font-extrabold text-sm border-2 border-ink flex items-center justify-center mb-4 font-mono">
                04
              </div>
              <h3 className="text-base font-extrabold text-ink mb-1.5">Diantar Rapi &amp; Wangi</h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                Pakaian dikemas rapi dan diantar tepat waktu sesuai paket pilihan.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
