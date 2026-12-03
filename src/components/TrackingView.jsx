import { useEffect, useState } from 'react';
import { Search, Check, Clock, MapPin, Phone, Package } from 'lucide-react';
import { ORDER_STATUSES, formatDateTime, formatRupiah } from '../data/laundryData';
import { useLaundry } from '../context/LaundryContext';

export default function TrackingView({ initialOrderId }) {
  const { orders } = useLaundry();
  const [query, setQuery] = useState(initialOrderId || orders[0]?.id || '');
  const [searchedId, setSearchedId] = useState(initialOrderId || orders[0]?.id || '');

  useEffect(() => {
    if (initialOrderId) {
      setQuery(initialOrderId);
      setSearchedId(initialOrderId);
    }
  }, [initialOrderId]);

  const foundOrder = orders.find(
    (o) => o.id.toUpperCase() === searchedId.trim().toUpperCase()
  );

  const currentStepIndex = foundOrder
    ? ORDER_STATUSES.findIndex((s) => s.key === foundOrder.status)
    : -1;

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchedId(query.trim().toUpperCase());
  };

  return (
    <section className="bg-primary-subtle/50 min-h-[78vh] py-12 sm:py-16">
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 space-y-8">
        {/* Search Box */}
        <div className="bg-white rounded-3xl border-2 border-ink shadow-brutal-md p-6 sm:p-8">
          <span className="inline-block px-3.5 py-1 rounded-full bg-secondary text-ink border-2 border-ink text-xs font-extrabold uppercase tracking-wider shadow-brutal-xs mb-3">
            Live Order Tracker
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight mb-5">
            Lacak Status Cucian Anda
          </h1>

          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ketik Kode Order (contoh: CK-2026-041)"
                className="w-full pl-11 pr-4 py-3 rounded-xl border-2 border-ink font-mono font-bold text-sm uppercase focus:outline-none focus:ring-2 focus:ring-secondary"
              />
            </div>
            <button
              type="submit"
              className="px-7 py-3 rounded-full bg-primary hover:bg-primary-hover text-white text-sm font-extrabold btn-brutal cursor-pointer"
            >
              Cek Status
            </button>
          </form>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-gray-500">Kode aktif:</span>
            {orders.slice(0, 4).map((ord) => (
              <button
                key={ord.id}
                type="button"
                onClick={() => {
                  setQuery(ord.id);
                  setSearchedId(ord.id);
                }}
                className={`px-3 py-1 rounded-full font-mono text-xs font-extrabold border-2 border-ink cursor-pointer transition ${
                  searchedId === ord.id
                    ? 'bg-secondary text-ink shadow-brutal-xs'
                    : 'bg-white text-ink hover:bg-gray-50'
                }`}
              >
                {ord.id}
              </button>
            ))}
          </div>
        </div>

        {/* Result */}
        {foundOrder ? (
          <div className="space-y-6">
            <div className="bg-white rounded-3xl border-2 border-ink shadow-brutal-md p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-gray-100 pb-5 mb-6">
                <div>
                  <span className="text-xs font-extrabold text-gray-400 uppercase block">
                    Kode Order
                  </span>
                  <h2 className="font-mono font-extrabold text-2xl sm:text-3xl text-ink">
                    {foundOrder.id}
                  </h2>
                </div>
                <div className="text-left sm:text-right">
                  <span className="text-xs font-extrabold text-gray-400 uppercase block mb-1">
                    Status Saat Ini
                  </span>
                  <span
                    className={`inline-block px-3.5 py-1 rounded-full text-xs font-extrabold border-2 ${
                      ORDER_STATUSES[currentStepIndex]?.badgeClass || 'bg-primary-subtle text-primary border-ink'
                    }`}
                  >
                    {foundOrder.status}
                  </span>
                </div>
              </div>

              <div className="grid sm:grid-cols-5 gap-3">
                {ORDER_STATUSES.map((step, idx) => {
                  const isDone = idx < currentStepIndex;
                  const isCurrent = idx === currentStepIndex;
                  return (
                    <div
                      key={step.key}
                      className={`rounded-2xl border-2 p-4 flex flex-col justify-between transition-all ${
                        isCurrent
                          ? 'border-ink bg-primary-subtle shadow-brutal-xs'
                          : isDone
                          ? 'border-ink bg-mint'
                          : 'border-gray-300 bg-gray-50 opacity-60'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-mono text-xs font-extrabold text-gray-500">
                          0{idx + 1}
                        </span>
                        <span
                          className={`w-6 h-6 rounded-lg border-2 border-ink flex items-center justify-center ${
                            isCurrent
                              ? 'bg-primary text-white'
                              : isDone
                              ? 'bg-secondary text-ink'
                              : 'bg-white text-gray-400 border-gray-300'
                          }`}
                        >
                          {isDone || isCurrent ? (
                            <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                          ) : (
                            <Clock className="w-3 h-3" />
                          )}
                        </span>
                      </div>
                      <div>
                        <p className="font-extrabold text-sm text-ink leading-tight">{step.label}</p>
                        <p className="text-[11px] text-gray-600 mt-1 leading-snug">{step.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <p className="text-xs font-semibold text-gray-500 mt-5 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-primary" />
                Terakhir diperbarui: {formatDateTime(foundOrder.updatedAt)}
              </p>
            </div>

            <div className="bg-white rounded-3xl border-2 border-ink shadow-brutal-sm p-6 grid sm:grid-cols-2 gap-6">
              <div className="space-y-2.5">
                <h3 className="font-extrabold text-base text-ink flex items-center gap-2">
                  <Package className="w-4 h-4 text-primary" />
                  Detail Pesanan
                </h3>
                <p className="text-sm text-gray-700">
                  Pelanggan: <span className="font-extrabold text-ink">{foundOrder.customerName}</span>
                </p>
                <p className="text-sm text-gray-700 flex items-center gap-1.5 font-mono">
                  <Phone className="w-4 h-4 text-primary" /> {foundOrder.phone}
                </p>
                <p className="text-sm text-gray-700 flex items-start gap-1.5">
                  <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>{foundOrder.address}</span>
                </p>
              </div>

              <div className="rounded-2xl bg-primary-subtle/50 border-2 border-ink p-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 font-semibold">Layanan</span>
                  <span className="font-extrabold text-ink">{foundOrder.serviceName}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 font-semibold">Jumlah</span>
                  <span className="font-mono font-bold text-ink">
                    {foundOrder.qty} {foundOrder.unit}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 font-semibold">Jadwal</span>
                  <span className="font-mono font-bold text-ink">{foundOrder.pickupSlot}</span>
                </div>
                {foundOrder.notes && (
                  <div className="text-xs bg-tertiary-subtle border-2 border-ink text-ink font-semibold rounded-xl p-2.5">
                    Catatan: {foundOrder.notes}
                  </div>
                )}
                <div className="border-t-2 border-ink/15 pt-2 flex justify-between items-center">
                  <span className="font-extrabold text-ink text-sm">Total</span>
                  <span className="font-mono font-extrabold text-lg text-primary">
                    {formatRupiah(foundOrder.totalPrice)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-3xl border-2 border-ink shadow-brutal-sm p-8 text-center">
            <p className="font-extrabold text-lg text-rose-600 mb-1">
              Kode Order &ldquo;{searchedId}&rdquo; Tidak Ditemukan
            </p>
            <p className="text-sm text-gray-600">
              Pastikan kode order sudah benar (contoh: CK-2026-041) atau pilih salah satu kode aktif di atas.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
