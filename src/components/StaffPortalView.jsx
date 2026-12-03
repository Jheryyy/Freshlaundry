import { useMemo, useState } from 'react';
import {
  LayoutDashboard,
  Users,
  Search,
  Trash2,
  ArrowRightCircle,
  RefreshCw,
  ExternalLink,
  PlusCircle,
  Database,
  CheckCircle2,
} from 'lucide-react';
import { ORDER_STATUSES, formatDateTime, formatRupiah } from '../data/laundryData';
import { useLaundry } from '../context/LaundryContext';

export default function StaffPortalView({ onTrackOrder }) {
  const {
    services,
    orders,
    staffUser,
    dbStatus,
    dbError,
    addOrder,
    updateOrderStatus,
    deleteOrder,
    refreshAll,
  } = useLaundry();

  const isAdmin = staffUser?.role === 'admin';
  const [tab, setTab] = useState(isAdmin ? 'orders' : 'pos');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  // POS Kasir Quick Input State
  const [posName, setPosName] = useState('');
  const [posPhone, setPosPhone] = useState('');
  const [posServiceId, setPosServiceId] = useState(services[0]?.id || 'cuci-komplit');
  const [posQty, setPosQty] = useState(2);
  const [posNotes, setPosNotes] = useState('');
  const [posSuccess, setPosSuccess] = useState('');

  const selectedPosService = services.find((s) => s.id === posServiceId) ||
    services[0] || {
      id: '',
      name: 'Memuat...',
      price: 0,
      unit: 'kg',
      minQty: 1,
    };

  const stats = useMemo(() => {
    const totalRevenue = orders.reduce((sum, o) => sum + o.totalPrice, 0);
    const activeCount = orders.filter((o) => o.status !== 'Selesai').length;
    const readyCount = orders.filter((o) => o.status === 'Siap Antar').length;
    const completedCount = orders.filter((o) => o.status === 'Selesai').length;
    const totalKg = orders.filter((o) => o.unit === 'kg').reduce((sum, o) => sum + o.qty, 0);
    return { totalRevenue, activeCount, readyCount, completedCount, totalKg };
  }, [orders]);

  const customers = useMemo(() => {
    const map = new Map();
    orders.forEach((o) => {
      const key = o.phone;
      const existing = map.get(key) || {
        name: o.customerName,
        phone: o.phone,
        address: o.address,
        orderCount: 0,
        totalSpend: 0,
      };
      existing.orderCount += 1;
      existing.totalSpend += o.totalPrice;
      map.set(key, existing);
    });
    return Array.from(map.values());
  }, [orders]);

  const filteredOrders = orders.filter((o) => {
    const matchesStatus = statusFilter === 'ALL' || o.status === statusFilter;
    const q = searchTerm.toLowerCase();
    const matchesQuery =
      !q ||
      o.id.toLowerCase().includes(q) ||
      o.customerName.toLowerCase().includes(q) ||
      o.serviceName.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  const advanceStatus = (order) => {
    const idx = ORDER_STATUSES.findIndex((s) => s.key === order.status);
    if (idx >= 0 && idx < ORDER_STATUSES.length - 1) {
      updateOrderStatus(order.id, ORDER_STATUSES[idx + 1].key);
    }
  };

  const handlePosSubmit = async (e) => {
    e.preventDefault();
    if (!posName.trim() || !posPhone.trim()) return;

    const total = selectedPosService.price * posQty;
    const created = await addOrder({
      customerName: posName.trim(),
      phone: posPhone.trim(),
      serviceId: selectedPosService.id,
      serviceName: selectedPosService.name,
      qty: posQty,
      unit: selectedPosService.unit,
      addons: [],
      deliveryMethod: 'drop-off',
      address: 'Walk-in Outlet (Kasir)',
      pickupSlot: 'Drop-off Outlet',
      notes: posNotes.trim(),
      totalPrice: total,
      status: 'Dicuci',
      handledBy: staffUser?.name || 'Kasir',
    });

    setPosName('');
    setPosPhone('');
    setPosQty(selectedPosService.minQty);
    setPosNotes('');
    setPosSuccess(`Order ${created.id} berhasil masuk antrian!`);
    setTimeout(() => setPosSuccess(''), 4000);
  };

  return (
    <section className="bg-primary-subtle/50 min-h-[82vh] py-10 sm:py-12">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-7">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2.5">
              <span
                className={`px-3.5 py-1 rounded-full text-xs font-extrabold uppercase border-2 border-ink shadow-brutal-xs ${
                  isAdmin ? 'bg-primary text-white' : 'bg-secondary text-ink'
                }`}
              >
                {isAdmin ? 'Role: Admin' : 'Role: Kasir'} — {staffUser?.name}
              </span>
              <span
                className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-extrabold border-2 border-ink shadow-brutal-xs ${
                  dbStatus === 'connected'
                    ? 'bg-mint text-emerald-800'
                    : dbStatus === 'connecting'
                    ? 'bg-primary-subtle text-primary'
                    : 'bg-rose-50 text-rose-700'
                }`}
              >
                <Database className="w-3.5 h-3.5" />
                {dbStatus === 'connected'
                  ? 'Supabase DB Terhubung'
                  : dbStatus === 'connecting'
                  ? 'Menghubungkan Database...'
                  : `DB Error: ${dbError || 'Jalankan supabase/schema.sql'}`}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight">
              {isAdmin ? 'Dashboard Admin FreshLaundry' : 'POS Kasir & Antrian Outlet'}
            </h1>
          </div>

          <button
            onClick={refreshAll}
            className="px-4 py-2.5 rounded-full bg-white hover:bg-gray-50 text-ink text-xs font-extrabold flex items-center gap-2 self-start md:self-auto btn-brutal cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            Sinkronkan Data DB
          </button>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {isAdmin ? (
            <div className="bg-white rounded-2xl border-2 border-ink p-5 shadow-brutal-sm">
              <span className="text-xs font-extrabold text-gray-500 uppercase block mb-1">
                Total Omzet
              </span>
              <span className="font-mono font-extrabold text-2xl text-primary tabular-nums">
                {formatRupiah(stats.totalRevenue)}
              </span>
            </div>
          ) : (
            <div className="bg-secondary rounded-2xl border-2 border-ink p-5 shadow-brutal-sm">
              <span className="text-xs font-extrabold text-ink uppercase block mb-1">
                Siap Antar / Ambil
              </span>
              <span className="font-mono font-extrabold text-2xl text-ink tabular-nums">
                {stats.readyCount}
              </span>
            </div>
          )}

          <div className="bg-white rounded-2xl border-2 border-ink p-5 shadow-brutal-sm">
            <span className="text-xs font-extrabold text-gray-500 uppercase block mb-1">
              Order Aktif
            </span>
            <span className="font-mono font-extrabold text-2xl text-tertiary tabular-nums">
              {stats.activeCount}
            </span>
          </div>

          <div className="bg-mint rounded-2xl border-2 border-ink p-5 shadow-brutal-sm">
            <span className="text-xs font-extrabold text-emerald-800 uppercase block mb-1">
              Order Selesai
            </span>
            <span className="font-mono font-extrabold text-2xl text-emerald-700 tabular-nums">
              {stats.completedCount}
            </span>
          </div>

          <div className="bg-white rounded-2xl border-2 border-ink p-5 shadow-brutal-sm">
            <span className="text-xs font-extrabold text-gray-500 uppercase block mb-1">
              Total Cucian Kiloan
            </span>
            <span className="font-mono font-extrabold text-2xl text-ink tabular-nums">
              {stats.totalKg} kg
            </span>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2.5">
          <button
            onClick={() => setTab('orders')}
            className={`px-5 py-2.5 rounded-full text-sm font-extrabold flex items-center gap-2 cursor-pointer btn-brutal ${
              tab === 'orders' ? 'bg-ink text-white' : 'bg-white text-ink hover:bg-gray-50'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            Daftar Order ({orders.length})
          </button>

          <button
            onClick={() => setTab('pos')}
            className={`px-5 py-2.5 rounded-full text-sm font-extrabold flex items-center gap-2 cursor-pointer btn-brutal ${
              tab === 'pos' ? 'bg-secondary text-ink' : 'bg-white text-ink hover:bg-gray-50'
            }`}
          >
            <PlusCircle className="w-4 h-4" />
            POS Kasir (Input Cepat)
          </button>

          {isAdmin && (
            <button
              onClick={() => setTab('customers')}
              className={`px-5 py-2.5 rounded-full text-sm font-extrabold flex items-center gap-2 cursor-pointer btn-brutal ${
                tab === 'customers' ? 'bg-primary text-white' : 'bg-white text-ink hover:bg-gray-50'
              }`}
            >
              <Users className="w-4 h-4" />
              Data Pelanggan ({customers.length})
            </button>
          )}
        </div>

        {/* Tab: POS Kasir */}
        {tab === 'pos' && (
          <form
            onSubmit={handlePosSubmit}
            className="bg-white rounded-3xl border-2 border-ink shadow-brutal-md p-6 sm:p-8 max-w-2xl space-y-5"
          >
            <div>
              <h2 className="text-lg font-extrabold text-ink">Input Order Walk-in (Kasir)</h2>
              <p className="text-xs text-gray-600 mt-0.5">
                Untuk pelanggan yang datang langsung ke outlet. Status otomatis masuk ke Proses Cuci.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-extrabold text-ink mb-1.5">
                  Nama Pelanggan *
                </label>
                <input
                  type="text"
                  required
                  value={posName}
                  onChange={(e) => setPosName(e.target.value)}
                  placeholder="Nama pelanggan"
                  className="w-full px-3.5 py-2.5 rounded-xl border-2 border-gray-300 focus:border-ink text-sm font-semibold focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-extrabold text-ink mb-1.5">
                  No. WhatsApp *
                </label>
                <input
                  type="tel"
                  required
                  value={posPhone}
                  onChange={(e) => setPosPhone(e.target.value)}
                  placeholder="0812-xxxx-xxxx"
                  className="w-full px-3.5 py-2.5 rounded-xl border-2 border-gray-300 focus:border-ink text-sm font-mono font-semibold focus:outline-none"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-extrabold text-ink mb-1.5">Layanan</label>
                <select
                  value={posServiceId}
                  onChange={(e) => {
                    const next = services.find((s) => s.id === e.target.value);
                    setPosServiceId(e.target.value);
                    if (next) setPosQty(next.minQty);
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl border-2 border-gray-300 focus:border-ink text-sm font-bold focus:outline-none"
                >
                  {services.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} ({formatRupiah(s.price)}/{s.unit})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-extrabold text-ink mb-1.5">
                  Berat / Jumlah ({selectedPosService.unit})
                </label>
                <input
                  type="number"
                  min={1}
                  value={posQty}
                  onChange={(e) => setPosQty(Math.max(1, Number(e.target.value) || 1))}
                  className="w-full px-3.5 py-2.5 rounded-xl border-2 border-gray-300 focus:border-ink text-sm font-mono font-bold focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-extrabold text-ink mb-1.5">
                Catatan (Opsional)
              </label>
              <input
                type="text"
                value={posNotes}
                onChange={(e) => setPosNotes(e.target.value)}
                placeholder="Catatan khusus cucian..."
                className="w-full px-3.5 py-2.5 rounded-xl border-2 border-gray-300 focus:border-ink text-sm font-medium focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-between rounded-2xl bg-primary-subtle border-2 border-ink p-4">
              <span className="text-sm font-extrabold text-ink">Total Tagihan</span>
              <span className="font-mono font-extrabold text-xl text-primary tabular-nums">
                {formatRupiah(selectedPosService.price * posQty)}
              </span>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-full bg-secondary hover:bg-secondary-hover text-ink text-sm font-extrabold btn-brutal cursor-pointer"
            >
              Simpan Order Outlet
            </button>

            {posSuccess && (
              <div className="rounded-xl bg-mint border-2 border-ink text-ink px-4 py-3 text-sm font-extrabold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                {posSuccess}
              </div>
            )}
          </form>
        )}

        {/* Tab: Orders */}
        {tab === 'orders' && (
          <div className="bg-white rounded-3xl border-2 border-ink shadow-brutal-md p-5 sm:p-6 space-y-5">
            <div className="flex flex-col md:flex-row gap-3 justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Cari kode order, nama pelanggan, atau layanan..."
                  className="w-full pl-10 pr-4 py-2 rounded-full border-2 border-ink text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-secondary"
                />
              </div>

              <div className="flex flex-wrap gap-1.5">
                <button
                  onClick={() => setStatusFilter('ALL')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold border-2 border-ink cursor-pointer transition ${
                    statusFilter === 'ALL'
                      ? 'bg-ink text-white shadow-brutal-xs'
                      : 'bg-white text-ink hover:bg-gray-50'
                  }`}
                >
                  Semua
                </button>
                {ORDER_STATUSES.map((s) => (
                  <button
                    key={s.key}
                    onClick={() => setStatusFilter(s.key)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold border-2 border-ink cursor-pointer transition ${
                      statusFilter === s.key
                        ? 'bg-primary text-white shadow-brutal-xs'
                        : 'bg-white text-ink hover:bg-gray-50'
                    }`}
                  >
                    {s.key}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b-2 border-ink text-xs font-extrabold text-ink uppercase">
                    <th className="py-3 px-3">Kode</th>
                    <th className="py-3 px-3">Pelanggan</th>
                    <th className="py-3 px-3">Layanan</th>
                    <th className="py-3 px-3">Total</th>
                    <th className="py-3 px-3">Status</th>
                    <th className="py-3 px-3 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-sm">
                  {filteredOrders.map((order) => {
                    const statusObj = ORDER_STATUSES.find((s) => s.key === order.status);
                    const isLast = order.status === 'Selesai';
                    return (
                      <tr key={order.id} className="hover:bg-primary-subtle/30">
                        <td className="py-3.5 px-3 font-mono font-bold whitespace-nowrap">
                          <button
                            onClick={() => onTrackOrder(order.id)}
                            className="inline-flex items-center gap-1 text-primary hover:underline cursor-pointer"
                          >
                            {order.id}
                            <ExternalLink className="w-3.5 h-3.5" />
                          </button>
                          <div className="text-[11px] text-gray-500 font-sans font-medium">
                            {formatDateTime(order.createdAt)}
                          </div>
                        </td>
                        <td className="py-3.5 px-3">
                          <div className="font-extrabold text-ink">{order.customerName}</div>
                          <div className="font-mono text-xs text-gray-500">{order.phone}</div>
                        </td>
                        <td className="py-3.5 px-3">
                          <div className="font-bold text-ink">{order.serviceName}</div>
                          <div className="text-xs text-gray-500 font-medium">
                            {order.qty} {order.unit} • {order.pickupSlot}
                          </div>
                        </td>
                        <td className="py-3.5 px-3 font-mono font-extrabold text-ink whitespace-nowrap">
                          {formatRupiah(order.totalPrice)}
                        </td>
                        <td className="py-3.5 px-3">
                          <select
                            value={order.status}
                            onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                            className={`px-3 py-1 rounded-full text-xs font-extrabold border-2 cursor-pointer ${
                              statusObj?.badgeClass || 'bg-gray-100 text-ink border-ink'
                            }`}
                          >
                            {ORDER_STATUSES.map((s) => (
                              <option key={s.key} value={s.key} className="bg-white text-ink">
                                {s.key}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="py-3.5 px-3 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-2">
                            {!isLast && (
                              <button
                                onClick={() => advanceStatus(order)}
                                className="px-3 py-1.5 rounded-full bg-secondary hover:bg-secondary-hover text-ink text-xs font-extrabold inline-flex items-center gap-1 border-2 border-ink shadow-brutal-xs cursor-pointer"
                              >
                                <ArrowRightCircle className="w-3.5 h-3.5" />
                                Next
                              </button>
                            )}
                            {isAdmin && (
                              <button
                                onClick={() => deleteOrder(order.id)}
                                className="p-1.5 rounded-xl border-2 border-ink bg-white text-ink hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                                title="Hapus order"
                                aria-label={`Hapus ${order.id}`}
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab: Customers (Admin only) */}
        {tab === 'customers' && isAdmin && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {customers.map((cust) => (
              <div
                key={cust.phone}
                className="bg-white rounded-2xl border-2 border-ink p-5 space-y-3 shadow-brutal-sm"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-extrabold text-base text-ink">{cust.name}</h3>
                    <p className="font-mono text-xs text-gray-500">{cust.phone}</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-secondary border border-ink text-ink font-mono text-xs font-extrabold">
                    {cust.orderCount}x Order
                  </span>
                </div>
                <p className="text-xs text-gray-600 font-medium">{cust.address}</p>
                <div className="border-t-2 border-gray-100 pt-2.5 flex justify-between items-center">
                  <span className="text-xs font-extrabold text-gray-400 uppercase">
                    Total Transaksi
                  </span>
                  <span className="font-mono font-extrabold text-base text-primary">
                    {formatRupiah(cust.totalSpend)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
