import { useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';

export default function HeroSection({ onOrderNow, onQuickTrack, onDetectLocation }) {
  const [quickCode, setQuickCode] = useState('');

  const handleTrackSubmit = (e) => {
    e.preventDefault();
    if (!quickCode.trim()) return;
    onQuickTrack(quickCode.trim().toUpperCase());
  };

  return (
    <>
      {/* HERO SECTION (Clean Bright Canvas with Bento Showcase) */}
      <section className="relative bg-primary-subtle/60 overflow-hidden border-b-2 border-ink">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-6">
              {/* Fresh Badge */}
              <div className="inline-flex items-center gap-2 bg-white text-ink px-3.5 py-1.5 rounded-full border-2 border-ink shadow-brutal-xs mb-6">
                <span className="w-2.5 h-2.5 rounded-full bg-secondary border border-ink" />
                <span className="text-xs font-extrabold tracking-wide uppercase">
                  Teknologi Cuci Higienis &amp; Kilat
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-extrabold text-ink tracking-tight leading-[1.12] mb-5">
                Pakaian Bersih Segar{' '}
                <span className="inline-block bg-secondary px-2.5 py-0.5 rounded-xl border-2 border-ink -rotate-1">
                  3 Jam
                </span>{' '}
                Tanpa Ribet
              </h1>

              <p className="text-base sm:text-lg font-medium text-gray-600 leading-relaxed mb-7 max-w-xl">
                FreshLaundry menjemput cucian langsung ke depan pintu dalam 30 menit. Setiap pesanan
                diproses di mesin terpisah dengan deterjen ramah kulit &amp; anti-bakteri.
              </p>

              {/* Primary & Secondary CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-3.5 sm:items-center mb-7">
                <button
                  onClick={onOrderNow}
                  className="inline-flex items-center justify-center gap-2 bg-secondary hover:bg-secondary-hover text-ink font-extrabold text-base px-7 py-3.5 rounded-full btn-brutal cursor-pointer"
                >
                  <span>Jadwalkan Pickup</span>
                  <ArrowRight className="w-5 h-5 stroke-[2.4]" />
                </button>
                <a
                  href="#harga"
                  className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-ink font-extrabold text-base px-7 py-3.5 rounded-full btn-brutal"
                >
                  <span>Cek Daftar Tarif</span>
                </a>
              </div>

              {/* Quick Order Tracker Bar */}
              <form
                onSubmit={handleTrackSubmit}
                className="bg-white border-2 border-ink rounded-2xl p-2 shadow-brutal-xs max-w-lg flex flex-col sm:flex-row gap-2 mb-8"
              >
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={quickCode}
                    onChange={(e) => setQuickCode(e.target.value)}
                    placeholder="Lacak Kode Order (misal: CK-2026-041)"
                    className="w-full pl-9 pr-3 py-2 rounded-xl text-xs sm:text-sm font-mono font-bold text-ink placeholder:font-sans placeholder:font-medium placeholder:text-gray-400 focus:outline-none uppercase"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-primary hover:bg-primary-hover text-white font-extrabold text-xs sm:text-sm px-5 py-2 rounded-xl border-2 border-ink cursor-pointer transition whitespace-nowrap"
                >
                  Lacak Status
                </button>
              </form>

              {/* 3 Key Metrics Bento Pills */}
              <div className="grid grid-cols-3 gap-3 sm:gap-4 max-w-lg">
                <div className="bg-white border-2 border-ink rounded-2xl p-3.5 shadow-brutal-xs">
                  <div className="text-xl sm:text-2xl font-extrabold text-primary tabular-nums">32+</div>
                  <div className="text-xs font-bold text-gray-600">Cabang Aktif</div>
                </div>
                <div className="bg-white border-2 border-ink rounded-2xl p-3.5 shadow-brutal-xs">
                  <div className="text-xl sm:text-2xl font-extrabold text-ink tabular-nums">30 Mnt</div>
                  <div className="text-xs font-bold text-gray-600">Kurir Tiba</div>
                </div>
                <div className="bg-white border-2 border-ink rounded-2xl p-3.5 shadow-brutal-xs">
                  <div className="text-xl sm:text-2xl font-extrabold text-tertiary tabular-nums">100%</div>
                  <div className="text-xs font-bold text-gray-600">1 Mesin 1 Order</div>
                </div>
              </div>
            </div>

            {/* Right Visual Bento Grid */}
            <div className="lg:col-span-6">
              <div className="bg-primary border-2 border-ink rounded-3xl p-5 sm:p-7 shadow-brutal-lg relative">
                {/* Top Status Strip inside Bento */}
                <div className="flex flex-wrap items-center justify-between gap-2 bg-white border-2 border-ink rounded-2xl px-4 py-2.5 shadow-brutal-xs mb-5">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-secondary border-2 border-ink flex items-center justify-center text-ink">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                        />
                      </svg>
                    </div>
                    <div>
                      <div className="text-xs font-extrabold text-ink">Jaminan Anti-Tukar</div>
                      <div className="text-[11px] font-semibold text-gray-500">
                        Tabung terpisah per pelanggan
                      </div>
                    </div>
                  </div>
                  <span className="text-[11px] font-extrabold bg-primary-subtle text-primary border border-primary px-2.5 py-0.5 rounded-full">
                    Higienis UV
                  </span>
                </div>

                {/* Custom 2D Flat Vector Laundry Scene (Clean SVG) */}
                <div className="bg-white border-2 border-ink rounded-2xl p-6 flex flex-col items-center justify-center">
                  <svg
                    className="w-full max-w-[340px] h-auto"
                    viewBox="0 0 360 215"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle cx="75" cy="60" r="32" fill="#A3E635" stroke="#0F172A" strokeWidth="3" />
                    <rect x="242" y="28" width="84" height="48" rx="12" fill="#F97316" stroke="#0F172A" strokeWidth="3" />
                    <line x1="256" y1="45" x2="310" y2="45" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
                    <line x1="256" y1="59" x2="292" y2="59" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />

                    <rect x="108" y="42" width="144" height="162" rx="18" fill="#F8FAFC" stroke="#0F172A" strokeWidth="3.5" />
                    <line x1="108" y1="78" x2="252" y2="78" stroke="#0F172A" strokeWidth="3.5" />
                    <circle cx="134" cy="60" r="8" fill="#0284C7" stroke="#0F172A" strokeWidth="2.5" />
                    <circle cx="156" cy="60" r="5" fill="#A3E635" stroke="#0F172A" strokeWidth="2" />
                    <rect x="196" y="52" width="40" height="16" rx="6" fill="#E0F2FE" stroke="#0F172A" strokeWidth="2" />
                    <circle cx="180" cy="138" r="45" fill="#E0F2FE" stroke="#0F172A" strokeWidth="3.5" />
                    <circle cx="180" cy="138" r="33" fill="#38BDF8" stroke="#0F172A" strokeWidth="3" />
                    <path
                      d="M149 140C159 132 170 148 180 140C190 132 201 148 211 140C211 158 197 171 180 171C163 171 149 158 149 140Z"
                      fill="#0284C7"
                      stroke="#0F172A"
                      strokeWidth="2.5"
                    />
                    <circle cx="168" cy="124" r="5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
                    <circle cx="192" cy="129" r="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
                    <rect x="266" y="152" width="54" height="16" rx="6" fill="#A3E635" stroke="#0F172A" strokeWidth="2.5" />
                    <rect x="264" y="168" width="58" height="18" rx="6" fill="#38BDF8" stroke="#0F172A" strokeWidth="2.5" />
                    <rect x="262" y="186" width="62" height="18" rx="6" fill="#FDBA74" stroke="#0F172A" strokeWidth="2.5" />
                    <line x1="25" y1="205" x2="335" y2="205" stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" />
                  </svg>
                </div>

                {/* Bottom Geolocation Card */}
                <div className="mt-4 bg-mint border-2 border-ink rounded-2xl px-4 py-3 shadow-brutal-xs flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-white border-2 border-ink flex items-center justify-center text-primary shrink-0">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.3" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
                        />
                      </svg>
                    </div>
                    <div>
                      <div className="text-xs sm:text-sm font-extrabold text-ink">Cek Cabang Terdekat</div>
                      <div className="text-[11px] font-medium text-gray-600">Gratis ongkir radius 3 km</div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onDetectLocation}
                    className="bg-secondary hover:bg-secondary-hover text-ink font-extrabold text-xs px-3.5 py-2 rounded-full btn-brutal shrink-0 cursor-pointer"
                  >
                    Deteksi Lokasi
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FULL-WIDTH LIME MARQUEE TICKER */}
      <div className="bg-secondary border-b-2 border-ink py-3 overflow-hidden">
        <div className="animate-marquee flex items-center gap-8 font-extrabold text-xs sm:text-sm text-ink whitespace-nowrap uppercase tracking-wide">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8">
              <span className="inline-flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z" />
                </svg>
                Paket Kilat 3 Jam Selesai
              </span>
              <span>•</span>
              <span className="inline-flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"
                  />
                </svg>
                1 Mesin 1 Pelanggan (Anti Campur)
              </span>
              <span>•</span>
              <span className="inline-flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 0 0-3.213-9.193 2.056 2.056 0 0 0-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 0 0-10.026 0 1.106 1.106 0 0 0-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12"
                  />
                </svg>
                Penjemputan Maksimal 30 Menit
              </span>
              <span>•</span>
              <span className="inline-flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09Z"
                  />
                </svg>
                Deterjen Hypoallergenic &amp; Wangi Tahan Lama
              </span>
              <span>•</span>
            </div>
          ))}
        </div>
      </div>

      {/* KEUNGGULAN FRESHLAUNDRY (Bento Value Cards Grid) */}
      <section id="keunggulan" className="py-16 md:py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="inline-block bg-primary-subtle text-primary border-2 border-primary px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider mb-3">
                Standar Kualitas Kami
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink tracking-tight leading-tight">
                Kenapa Ribuan Pelanggan Pindah ke FreshLaundry?
              </h2>
            </div>
            <button
              onClick={onOrderNow}
              className="self-start md:self-auto inline-flex items-center gap-2 bg-secondary hover:bg-secondary-hover text-ink font-extrabold text-sm px-6 py-3 rounded-full btn-brutal shrink-0 cursor-pointer"
            >
              <span>Mulai Pesan</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
              </svg>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-primary-subtle/60 border-2 border-ink rounded-3xl p-6 shadow-brutal-sm flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-primary text-white border-2 border-ink flex items-center justify-center shrink-0">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"
                  />
                </svg>
              </div>
              <div>
                <span className="inline-block bg-white border border-ink rounded-full px-2.5 py-0.5 text-[11px] font-extrabold text-ink mb-2">
                  Higienis Terjamin
                </span>
                <h3 className="text-lg font-extrabold text-ink mb-1.5">Satu Tabung Khusus Satu Pelanggan</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Tidak pernah mencampur pakaian antar pelanggan. Mengurangi risiko pakaian tertukar,
                  luntur, maupun kontaminasi silang.
                </p>
              </div>
            </div>

            <div className="bg-mint border-2 border-ink rounded-3xl p-6 shadow-brutal-sm flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-secondary text-ink border-2 border-ink flex items-center justify-center shrink-0">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z" />
                </svg>
              </div>
              <div>
                <span className="inline-block bg-white border border-ink rounded-full px-2.5 py-0.5 text-[11px] font-extrabold text-ink mb-2">
                  Kecepatan Maksimal
                </span>
                <h3 className="text-lg font-extrabold text-ink mb-1.5">Layanan Kilat 3 Jam Siap Pakai</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Butuh seragam atau pakaian mendadak? Pilih paket Kilat 3 Jam dengan pengeringan suhu
                  terkontrol tanpa merusak serat kain.
                </p>
              </div>
            </div>

            <div className="bg-tertiary-subtle border-2 border-ink rounded-3xl p-6 shadow-brutal-sm flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-tertiary text-white border-2 border-ink flex items-center justify-center shrink-0">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 0 0-3.213-9.193 2.056 2.056 0 0 0-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 0 0-10.026 0 1.106 1.106 0 0 0-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12"
                  />
                </svg>
              </div>
              <div>
                <span className="inline-block bg-white border border-ink rounded-full px-2.5 py-0.5 text-[11px] font-extrabold text-ink mb-2">
                  Antar Jemput Tepat Waktu
                </span>
                <h3 className="text-lg font-extrabold text-ink mb-1.5">Kurir Internal Tiba dalam 30 Menit</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Cukup jadwalkan lewat formulir online atau WhatsApp, kurir berseragam kami segera
                  menjemput dan mengantar kembali cucian rapi.
                </p>
              </div>
            </div>

            <div className="bg-gray-50 border-2 border-ink rounded-3xl p-6 shadow-brutal-sm flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-ink text-white border-2 border-ink flex items-center justify-center shrink-0">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Z"
                  />
                </svg>
              </div>
              <div>
                <span className="inline-block bg-white border border-ink rounded-full px-2.5 py-0.5 text-[11px] font-extrabold text-ink mb-2">
                  Transaksi Digital
                </span>
                <h3 className="text-lg font-extrabold text-ink mb-1.5">Nota Digital &amp; Pembayaran QRIS Instan</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Timbangan transparan dikirim via WhatsApp dan pembayaran praktis menggunakan QRIS,
                  e-wallet, maupun transfer bank.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
