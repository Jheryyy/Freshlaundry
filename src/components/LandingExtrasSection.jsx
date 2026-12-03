import { useState } from 'react';
import { useLaundry } from '../context/LaundryContext';

const OUTLET_FILTERS = [
  { key: 'Semua', label: 'Semua' },
  { key: 'Depok', label: 'Depok' },
  { key: 'Jakarta', label: 'Jakarta' },
  { key: 'Bogor', label: 'Bogor' },
  { key: 'Tangerang', label: 'Tangerang' },
  { key: 'Bekasi', label: 'Bekasi' },
];

const FAQS = [
  {
    q: 'Berapa minimal berat untuk layanan laundry kiloan?',
    a: 'Minimal pemesanan layanan kiloan adalah 3 kg. Ketentuan ini memastikan setiap pelanggan tetap mendapatkan fasilitas 1 mesin khusus untuk 1 order tanpa dicampur dengan cucian pelanggan lain.',
  },
  {
    q: 'Apakah layanan Kilat 3 Jam tersedia di semua cabang?',
    a: 'Ya, seluruh cabang FreshLaundry dilengkapi mesin pengering kapasitas industri sehingga layanan Kilat 3 Jam tersedia setiap hari untuk order yang masuk sebelum pukul 18.00 WIB.',
  },
  {
    q: 'Bagaimana jika terdapat pakaian yang mudah luntur?',
    a: 'Harap informasikan pada kolom catatan atau saat kurir menjemput. Tim kami akan memisahkan pakaian berwarna pekat dari pakaian putih atau cerah sebelum proses pencucian dimulai.',
  },
  {
    q: 'Apakah tersedia garansi apabila hasil cucian kurang maksimal?',
    a: 'Kami memberikan garansi cuci ulang dan setrika ulang gratis 100% jika Anda melaporkan ketidaksesuaian dalam 1x24 jam setelah cucian diterima.',
  },
];

export default function LandingExtrasSection({ onBookOutlet, onDetectLocation }) {
  const { outlets, dbStatus } = useLaundry();
  const [outletCity, setOutletCity] = useState('Semua');
  const [outletSearch, setOutletSearch] = useState('');
  const [showAllOutlets, setShowAllOutlets] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const filteredOutlets = outlets.filter((o) => {
    const matchCity = outletCity === 'Semua' || o.city === outletCity;
    const q = outletSearch.toLowerCase();
    const matchQuery = o.name.toLowerCase().includes(q) || o.address.toLowerCase().includes(q);
    return matchCity && matchQuery;
  });

  const visibleOutlets = showAllOutlets ? filteredOutlets : filteredOutlets.slice(0, 3);

  return (
    <>
      {/* METODE PEMBAYARAN CASHLESS */}
      <section className="py-12 md:py-16 bg-white border-b-2 border-ink">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight mb-2">
            Pembayaran Cashless Praktis &amp; Aman
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 mb-7">
            Dukung pembayaran QRIS, e-wallet, dan transfer virtual account setelah cucian ditimbang.
          </p>

          <div className="flex flex-wrap justify-center items-center gap-3 max-w-3xl mx-auto">
            <span className="bg-gray-50 border-2 border-ink rounded-xl px-4 py-2 text-xs sm:text-sm font-extrabold text-ink shadow-brutal-xs">
              QRIS
            </span>
            <span className="bg-gray-50 border-2 border-ink rounded-xl px-4 py-2 text-xs sm:text-sm font-extrabold text-emerald-600 shadow-brutal-xs">
              GoPay
            </span>
            <span className="bg-gray-50 border-2 border-ink rounded-xl px-4 py-2 text-xs sm:text-sm font-extrabold text-purple-700 shadow-brutal-xs">
              OVO
            </span>
            <span className="bg-gray-50 border-2 border-ink rounded-xl px-4 py-2 text-xs sm:text-sm font-extrabold text-blue-600 shadow-brutal-xs">
              DANA
            </span>
            <span className="bg-gray-50 border-2 border-ink rounded-xl px-4 py-2 text-xs sm:text-sm font-extrabold text-orange-500 shadow-brutal-xs">
              ShopeePay
            </span>
            <span className="bg-gray-50 border-2 border-ink rounded-xl px-4 py-2 text-xs sm:text-sm font-extrabold text-blue-800 shadow-brutal-xs">
              BCA
            </span>
            <span className="bg-gray-50 border-2 border-ink rounded-xl px-4 py-2 text-xs sm:text-sm font-extrabold text-amber-600 shadow-brutal-xs">
              Mandiri
            </span>
          </div>
        </div>
      </section>

      {/* CABANG FRESHLAUNDRY LOCATOR */}
      <section id="cabang" className="py-16 md:py-24 bg-primary-subtle/50">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <span className="inline-block bg-white text-primary border-2 border-primary px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider mb-3">
            Jaringan Cabang
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-ink tracking-tight mb-2">
            Lokasi Cabang FreshLaundry
          </h2>
          <p className="text-sm text-gray-600 mb-6 max-w-2xl">
            Pilih kota atau cari nama jalan terdekat untuk melihat cabang operasional kami.
          </p>

          {/* Filter Pills & Search Input Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
            <div className="flex flex-wrap gap-2">
              {OUTLET_FILTERS.map((f) => {
                const active = outletCity === f.key;
                return (
                  <button
                    key={f.key}
                    type="button"
                    onClick={() => setOutletCity(f.key)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold border-2 border-ink cursor-pointer transition ${
                      active ? 'bg-primary text-white shadow-brutal-xs' : 'bg-white text-ink hover:bg-gray-50'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:w-72">
              <svg
                className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
                />
              </svg>
              <input
                type="text"
                value={outletSearch}
                onChange={(e) => setOutletSearch(e.target.value)}
                placeholder="Cari nama jalan atau area..."
                className="w-full bg-white border-2 border-ink rounded-full pl-9 pr-4 py-2 text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-secondary"
              />
            </div>
          </div>

          {/* Geolocation Sub-bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8">
            <p className="text-xs text-gray-600">
              Menampilkan {visibleOutlets.length} dari {filteredOutlets.length} cabang aktif di database.
            </p>
            <button
              type="button"
              onClick={onDetectLocation}
              className="self-start sm:self-auto inline-flex items-center gap-1.5 bg-white hover:bg-gray-50 text-ink font-extrabold text-xs px-4 py-2 rounded-full btn-brutal cursor-pointer"
            >
              <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" strokeWidth="2.3" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
                />
              </svg>
              <span>Gunakan Lokasi Saya</span>
            </button>
          </div>

          {/* Outlet Cards Grid */}
          {visibleOutlets.length === 0 ? (
            <div className="bg-white border-2 border-ink rounded-2xl p-8 text-center text-sm font-bold text-gray-500">
              {dbStatus === 'connecting'
                ? 'Memuat data cabang dari database...'
                : 'Tidak ada cabang yang sesuai di tabel outlets.'}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {visibleOutlets.map((o) => (
                <div
                  key={o.id || o.name}
                  className="relative bg-white border-2 border-ink rounded-2xl p-4 shadow-brutal-sm flex flex-col justify-between"
                >
                  <span className="corner-tag text-[10px] font-extrabold px-2.5 py-0.5 rounded-full">
                    {o.isOpen === false ? 'Tutup' : 'Buka'}
                  </span>

                  <div>
                    <div className="aspect-[16/10] rounded-xl overflow-hidden border-2 border-ink mb-4 bg-sky-900">
                      <img
                        src={o.img}
                        onError={(e) => {
                          e.currentTarget.src = `https://placehold.co/600x380/0284C7/FFFFFF?text=${encodeURIComponent(
                            o.name
                          )}`;
                        }}
                        alt={o.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="inline-block bg-primary-subtle text-primary border border-primary text-[11px] font-extrabold px-2.5 py-0.5 rounded-full">
                        {o.city}
                      </span>
                      <span className="text-[11px] font-bold text-gray-500 tabular-nums">{o.distance}</span>
                    </div>

                    <h3 className="text-base font-extrabold text-ink mb-1">{o.name}</h3>
                    <a
                      href={`https://maps.google.com/?q=${encodeURIComponent(o.address)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-gray-600 hover:text-primary flex items-start gap-1.5 leading-relaxed mb-4"
                    >
                      <svg
                        className="w-4 h-4 text-primary shrink-0 mt-0.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
                        />
                      </svg>
                      <span>{o.address}</span>
                    </a>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={() => onBookOutlet(`${o.name} (${o.city})`)}
                      className="bg-secondary hover:bg-secondary-hover text-ink font-extrabold text-xs py-2.5 px-3 rounded-full btn-brutal text-center cursor-pointer"
                    >
                      Order Pickup
                    </button>
                    <a
                      href={`https://maps.google.com/?q=${encodeURIComponent(o.address)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white hover:bg-gray-50 text-ink font-extrabold text-xs py-2.5 px-3 rounded-full btn-brutal text-center"
                    >
                      Buka Maps
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}

          {filteredOutlets.length > 3 && (
            <div className="text-center mt-10">
              <button
                type="button"
                onClick={() => setShowAllOutlets((v) => !v)}
                className="bg-white hover:bg-gray-50 text-ink font-extrabold text-xs sm:text-sm px-6 py-3 rounded-full btn-brutal cursor-pointer"
              >
                {showAllOutlets ? 'Tampilkan Lebih Sedikit' : 'Tampilkan Cabang Lainnya'}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* KEMITRAAN & KORPORAT BANNER (Warm Tangerine Canvas) */}
      <section id="mitra" className="py-16 md:py-20 bg-tertiary border-y-2 border-ink text-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <span className="inline-block bg-white text-ink border-2 border-ink px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider shadow-brutal-xs mb-4">
                Kemitraan &amp; B2B
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-tight mb-4">
                Bangun Bisnis Laundry Autopilot Bersama FreshLaundry
              </h2>
              <p className="text-sm sm:text-base text-white/95 leading-relaxed mb-7 max-w-xl">
                Dapatkan dukungan sistem kasir terintegrasi, pelatihan SOP berstandar tinggi, serta
                pasokan chemical ramah lingkungan untuk membuka cabang baru maupun kerja sama laundry
                korporat &amp; hotel.
              </p>
              <div className="flex flex-col sm:flex-row gap-3.5">
                <a
                  href="https://wa.me/6281299004455?text=Halo%20FreshLaundry%2C%20saya%20tertarik%20proposal%20kemitraan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-secondary hover:bg-secondary-hover text-ink font-extrabold text-sm px-6 py-3.5 rounded-full btn-brutal"
                >
                  <span>Konsultasi Kemitraan</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                  </svg>
                </a>
                <a
                  href="#faq"
                  className="inline-flex items-center justify-center bg-ink hover:bg-slate-800 text-white font-extrabold text-sm px-6 py-3.5 rounded-full border-2 border-white shadow-brutal-xs transition"
                >
                  Pelajari Syarat Mitra
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="bg-white p-2.5 rounded-3xl border-2 border-ink shadow-brutal-lg rotate-1 max-w-sm w-full">
                <img
                  src="https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=800&q=80"
                  onError={(e) => {
                    e.currentTarget.src =
                      'https://placehold.co/700x500/0284C7/FFFFFF?text=Kemitraan+FreshLaundry';
                  }}
                  alt="Outlet Kemitraan FreshLaundry"
                  className="w-full h-64 object-cover rounded-2xl border border-gray-200"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ ACCORDION */}
      <section id="faq" className="py-16 md:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <span className="inline-block bg-primary-subtle text-primary border-2 border-primary px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider mb-3">
              Pusat Informasi
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-ink tracking-tight">
              Pertanyaan yang Sering Diajukan
            </h2>
          </div>

          <div className="space-y-3.5">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="bg-white border-2 border-ink rounded-2xl shadow-brutal-xs overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 py-4 flex items-center justify-between text-left font-extrabold text-sm sm:text-base text-ink hover:bg-gray-50 transition cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <span
                      className={`w-7 h-7 rounded-lg border-2 border-ink flex items-center justify-center shrink-0 transition ${
                        isOpen ? 'bg-secondary' : 'bg-white'
                      }`}
                    >
                      {isOpen ? (
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14" />
                        </svg>
                      ) : (
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                        </svg>
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
