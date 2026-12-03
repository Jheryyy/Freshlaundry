import { useEffect, useState } from 'react';
import { CheckCircle2, Minus, Plus, X } from 'lucide-react';
import { formatRupiah } from '../data/laundryData';
import { useLaundry } from '../context/LaundryContext';

export default function OrderCalculatorSection({
  sectionRef,
  onTrackOrder,
  selectedOutlet,
  setSelectedOutlet,
  onNotify,
}) {
  const { services, addons, outlets, selectedServiceId, setSelectedServiceId, addOrder } =
    useLaundry();
  const activeService = services.find((s) => s.id === selectedServiceId) ||
    services[0] || {
      id: '',
      name: 'Memuat layanan...',
      price: 0,
      unit: 'kg',
      minQty: 1,
    };

  const [step, setStep] = useState(1);
  const [laundryType, setLaundryType] = useState('Kiloan');
  const [qty, setQty] = useState(activeService.minQty);
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [bleedOption, setBleedOption] = useState('Tidak ada pakaian luntur');
  const [deliveryOption, setDeliveryOption] = useState('Langsung antar ke alamat');
  const [notes, setNotes] = useState('');

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [pickupSlot, setPickupSlot] = useState('10:00 - 12:00');

  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [receiptOrder, setReceiptOrder] = useState(null);

  useEffect(() => {
    setQty((prev) => Math.max(prev, activeService.minQty));
    const isKiloan = activeService.unit === 'kg';
    setLaundryType(isKiloan ? 'Kiloan' : 'Satuan');
  }, [activeService.id, activeService.minQty, activeService.unit]);

  const toggleAddon = (addonId) => {
    setSelectedAddons((prev) =>
      prev.includes(addonId) ? prev.filter((id) => id !== addonId) : [...prev, addonId]
    );
  };

  const handleSelectLaundryType = (type) => {
    setLaundryType(type);
    const match = services.find((s) => (type === 'Kiloan' ? s.unit === 'kg' : s.unit !== 'kg'));
    if (match) {
      setSelectedServiceId(match.id);
    }
  };

  const serviceSubtotal = activeService.price * qty;
  const addonsSubtotal = selectedAddons.reduce((sum, id) => {
    const found = addons.find((a) => a.id === id);
    return sum + (found ? found.price : 0);
  }, 0);
  const totalPrice = serviceSubtotal + addonsSubtotal;

  const isDropOff = deliveryOption === 'Ambil sendiri di cabang';

  const handleGoToStep = (nextStep) => {
    setError('');
    if (nextStep === 3) {
      if (!customerName.trim() || !phone.trim()) {
        setError('Nama lengkap dan nomor WhatsApp wajib diisi.');
        setStep(2);
        return;
      }
      if (!isDropOff && !address.trim()) {
        setError('Alamat penjemputan wajib diisi untuk layanan antar-jemput.');
        setStep(2);
        return;
      }
    }
    setStep(nextStep);
  };

  const handleSubmitOrder = async () => {
    setError('');
    if (!customerName.trim() || !phone.trim()) {
      setError('Nama lengkap dan nomor WhatsApp wajib diisi.');
      setStep(2);
      return;
    }
    if (!isDropOff && !address.trim()) {
      setError('Alamat penjemputan wajib diisi.');
      setStep(2);
      return;
    }

    try {
      setSubmitting(true);
      const outletLabel = selectedOutlet || 'Cabang Terdekat (Otomatis)';
      const combinedNotes = [`Cabang: ${outletLabel}`, bleedOption, notes.trim()]
        .filter(Boolean)
        .join(' | ');

      const created = await addOrder({
        customerName: customerName.trim(),
        phone: phone.trim(),
        serviceId: activeService.id,
        serviceName: activeService.name,
        qty,
        unit: activeService.unit,
        addons: selectedAddons,
        deliveryMethod: isDropOff ? 'drop-off' : 'pickup-delivery',
        address: isDropOff ? `Drop-off: ${outletLabel}` : address.trim(),
        pickupSlot: isDropOff ? 'Drop-off Outlet' : pickupSlot,
        notes: combinedNotes,
        totalPrice,
      });

      setReceiptOrder(created);
      setCustomerName('');
      setPhone('');
      setAddress('');
      setNotes('');
      setSelectedAddons([]);
      setStep(1);
      if (onNotify) {
        onNotify(`Order ${created.id} berhasil disimpan ke database!`);
      }
    } catch (err) {
      setError(err?.message || 'Gagal menyimpan order ke database.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSendWhatsApp = (orderObj) => {
    const msg = `Halo FreshLaundry! Saya telah membuat order pickup:\n• Kode Order: ${orderObj.id}\n• Nama: ${orderObj.customerName}\n• Paket: ${orderObj.serviceName} (${orderObj.qty} ${orderObj.unit})\n• Estimasi Total: ${formatRupiah(orderObj.totalPrice)}\n• Alamat: ${orderObj.address}\n• Catatan: ${orderObj.notes || '-'}`;
    window.open(`https://wa.me/6281299004455?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <section id="pesan" ref={sectionRef} className="py-16 md:py-24 bg-primary border-y-2 border-ink">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Storefront Info */}
          <div className="lg:col-span-5 text-white">
            <span className="inline-block bg-white text-ink border-2 border-ink px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider shadow-brutal-xs mb-4">
              Booking Online &amp; Kalkulator
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">
              Jadwalkan Penjemputan
            </h2>
            <p className="text-sm sm:text-base text-white/95 leading-relaxed mb-7">
              Lengkapi 3 langkah singkat berikut. Pesanan langsung masuk ke sistem antrian outlet
              FreshLaundry dan dapat dilacak real-time. Operasional setiap hari pukul 07.00–21.00 WIB.
            </p>

            {/* Clean Storefront Photo Card */}
            <div className="bg-white p-2.5 rounded-3xl border-2 border-ink shadow-brutal-lg mb-6">
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-sky-900">
                <img
                  src="https://images.unsplash.com/photo-1545173168-9f1947eebb7f?auto=format&fit=crop&w=800&q=80"
                  onError={(e) => {
                    e.currentTarget.src =
                      'https://placehold.co/800x600/0284C7/FFFFFF?text=FreshLaundry+Workshop';
                  }}
                  alt="Workshop FreshLaundry"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-xs border-2 border-ink rounded-xl px-3.5 py-2 flex items-center justify-between">
                  <span className="text-xs font-extrabold text-ink">FreshLaundry Smart Hub</span>
                  <span className="text-[11px] font-extrabold bg-secondary text-ink px-2.5 py-0.5 rounded-full border border-ink">
                    07.00–21.00 WIB
                  </span>
                </div>
              </div>
            </div>

            {/* Live Estimate Pill */}
            <div className="bg-ink text-white border-2 border-white rounded-2xl p-4 shadow-brutal-sm flex items-center justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-secondary block">
                  Estimasi Total Saat Ini
                </span>
                <span className="font-mono font-extrabold text-2xl tabular-nums">
                  {formatRupiah(totalPrice)}
                </span>
              </div>
              <span className="text-xs font-bold bg-white/10 border border-white/20 px-3 py-1.5 rounded-xl">
                {qty} {activeService.unit}
              </span>
            </div>
          </div>

          {/* Right Interactive 3-Step Form Card */}
          <div className="lg:col-span-7">
            <div className="bg-white border-2 border-ink rounded-3xl p-5 sm:p-8 shadow-brutal-lg">
              {/* 3-Step Indicator */}
              <div className="flex items-center justify-between mb-7 pb-4 border-b-2 border-gray-100">
                {[
                  { num: 1, label: 'Detail Cucian' },
                  { num: 2, label: 'Data Pemesan' },
                  { num: 3, label: 'Konfirmasi' },
                ].map((item, idx) => {
                  const isCurrent = step === item.num;
                  const isDone = step > item.num;
                  return (
                    <div key={item.num} className="contents">
                      <button
                        type="button"
                        onClick={() => handleGoToStep(item.num)}
                        className="flex items-center gap-2 text-left cursor-pointer"
                      >
                        <span
                          className={`w-7 h-7 rounded-lg border-2 font-extrabold text-xs flex items-center justify-center ${
                            isCurrent
                              ? 'bg-primary text-white border-ink'
                              : isDone
                              ? 'bg-secondary text-ink border-ink'
                              : 'bg-gray-100 text-gray-500 border-gray-300'
                          }`}
                        >
                          {item.num}
                        </span>
                        <span
                          className={`text-xs sm:text-sm ${
                            isCurrent
                              ? 'font-extrabold text-ink'
                              : isDone
                              ? 'font-bold text-ink'
                              : 'font-bold text-gray-400'
                          }`}
                        >
                          {item.label}
                        </span>
                      </button>
                      {idx < 2 && <div className="h-0.5 flex-1 bg-gray-200 mx-2 sm:mx-4" />}
                    </div>
                  );
                })}
              </div>

              {/* STEP 1: DETAIL CUCIAN */}
              {step === 1 && (
                <div className="space-y-5">
                  <div>
                    <label htmlFor="outlet-select" className="block text-xs font-extrabold text-ink mb-1.5">
                      Cabang FreshLaundry terdekat
                    </label>
                    <select
                      id="outlet-select"
                      value={selectedOutlet}
                      onChange={(e) => setSelectedOutlet(e.target.value)}
                      className="w-full bg-white border-2 border-ink rounded-xl px-3.5 py-2.5 text-sm font-semibold text-ink focus:outline-none focus:ring-2 focus:ring-secondary"
                    >
                      <option value="">Pilih cabang terdekat (otomatis)</option>
                      {outlets.map((o) => {
                        const val = `${o.name} (${o.city})`;
                        return (
                          <option key={o.id || val} value={val}>
                            {o.name} — {o.city}
                          </option>
                        );
                      })}
                    </select>
                  </div>

                  {/* Ringkasan Pilihan Layanan */}
                  <div className="bg-primary-subtle/50 border-2 border-ink rounded-2xl p-4">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-extrabold text-ink">Ringkasan Layanan Terpilih</span>
                      <span className="text-[11px] font-extrabold bg-secondary border border-ink text-ink px-2.5 py-0.5 rounded-full font-mono">
                        {formatRupiah(totalPrice)}
                      </span>
                    </div>
                    <p className="text-xs text-gray-700 leading-relaxed">
                      <strong className="text-ink">[{laundryType}]</strong> {activeService.name} ({qty}{' '}
                      {activeService.unit})
                      {selectedAddons.length > 0 && ` + ${selectedAddons.length} Add-on`}
                    </p>
                  </div>

                  {/* Pilih Kategori Layanan */}
                  <div>
                    <span className="block text-xs font-extrabold text-ink mb-2">Kategori Layanan</span>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => handleSelectLaundryType('Kiloan')}
                        className={`py-3 px-4 rounded-xl border-2 font-extrabold text-sm transition cursor-pointer ${
                          laundryType === 'Kiloan'
                            ? 'border-ink bg-primary text-white shadow-brutal-xs'
                            : 'border-gray-300 text-ink hover:border-ink'
                        }`}
                      >
                        Kiloan Harian
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSelectLaundryType('Satuan')}
                        className={`py-3 px-4 rounded-xl border-2 font-extrabold text-sm transition cursor-pointer ${
                          laundryType === 'Satuan'
                            ? 'border-ink bg-tertiary text-white shadow-brutal-xs'
                            : 'border-gray-300 text-ink hover:border-ink'
                        }`}
                      >
                        Satuan &amp; Khusus
                      </button>
                    </div>
                  </div>

                  {/* Pilih Paket & Jumlah */}
                  <div className="bg-gray-50 border-2 border-ink rounded-2xl p-4 grid sm:grid-cols-12 gap-4 items-end">
                    <div className="sm:col-span-7">
                      <label className="block text-xs font-extrabold text-ink mb-1.5">
                        Paket Layanan
                      </label>
                      <select
                        value={activeService.id}
                        onChange={(e) => setSelectedServiceId(e.target.value)}
                        className="w-full bg-white border-2 border-ink rounded-xl px-3 py-2 text-xs sm:text-sm font-bold text-ink focus:outline-none"
                      >
                        {services.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.name} ({formatRupiah(s.price)}/{s.unit})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="sm:col-span-5">
                      <label className="block text-xs font-extrabold text-ink mb-1.5">
                        Jumlah ({activeService.unit}) • Min. {activeService.minQty}
                      </label>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setQty((q) => Math.max(activeService.minQty, q - 1))}
                          className="p-2 rounded-xl border-2 border-ink bg-white hover:bg-gray-100 text-ink cursor-pointer"
                          aria-label="Kurangi jumlah"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <input
                          type="number"
                          min={activeService.minQty}
                          value={qty}
                          onChange={(e) =>
                            setQty(
                              Math.max(activeService.minQty, Number(e.target.value) || activeService.minQty)
                            )
                          }
                          className="w-full text-center py-1.5 rounded-xl border-2 border-ink bg-white font-mono font-bold text-sm focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => setQty((q) => q + 1)}
                          className="p-2 rounded-xl border-2 border-ink bg-secondary hover:bg-secondary-hover text-ink cursor-pointer"
                          aria-label="Tambah jumlah"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Addons */}
                  <div>
                    <span className="block text-xs font-extrabold text-ink mb-2">
                      Perawatan Tambahan (Opsional)
                    </span>
                    <div className="grid sm:grid-cols-3 gap-2.5">
                      {addons.map((addon) => {
                        const checked = selectedAddons.includes(addon.id);
                        return (
                          <button
                            key={addon.id}
                            type="button"
                            onClick={() => toggleAddon(addon.id)}
                            className={`p-2.5 rounded-xl border-2 text-left transition cursor-pointer ${
                              checked
                                ? 'border-ink bg-mint shadow-brutal-xs'
                                : 'border-gray-300 bg-white hover:border-ink'
                            }`}
                          >
                            <span className="block text-xs font-extrabold text-ink leading-snug">
                              {addon.name}
                            </span>
                            <span className="block text-[11px] font-mono font-bold text-primary mt-1">
                              +{formatRupiah(addon.price)}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Additional Care Options */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2 border-t border-gray-100">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">
                        Pemisahan Pakaian Luntur?
                      </label>
                      <select
                        value={bleedOption}
                        onChange={(e) => setBleedOption(e.target.value)}
                        className="w-full bg-white border-2 border-gray-300 focus:border-ink rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none"
                      >
                        <option value="Tidak ada pakaian luntur">Tidak ada pakaian luntur</option>
                        <option value="Ada (mohon dipisah mesin)">Ada (mohon dipisah mesin)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">
                        Opsi Pengantaran Selesai
                      </label>
                      <select
                        value={deliveryOption}
                        onChange={(e) => setDeliveryOption(e.target.value)}
                        className="w-full bg-white border-2 border-gray-300 focus:border-ink rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none"
                      >
                        <option value="Langsung antar ke alamat">Langsung antar ke alamat</option>
                        <option value="Konfirmasi via WA sebelum antar">
                          Konfirmasi via WA sebelum antar
                        </option>
                        <option value="Ambil sendiri di cabang">Ambil sendiri di cabang</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-ink mb-1">
                      Catatan Khusus <span className="font-normal text-gray-400">(opsional)</span>
                    </label>
                    <textarea
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Contoh: Parfum aroma soft, lipat gantung kemeja, atau patokan rumah"
                      className="w-full bg-white border-2 border-gray-300 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-medium focus:border-ink focus:outline-none"
                    />
                  </div>

                  <div className="flex justify-end pt-2">
                    <button
                      type="button"
                      onClick={() => handleGoToStep(2)}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-secondary hover:bg-secondary-hover text-ink font-extrabold text-sm px-7 py-3 rounded-full btn-brutal cursor-pointer"
                    >
                      <span>Lanjut: Data Pemesan</span>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                      </svg>
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 2: DATA PEMESAN */}
              {step === 2 && (
                <div className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-extrabold text-ink mb-1">Nama Lengkap *</label>
                      <input
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Masukkan nama Anda"
                        className="w-full bg-white border-2 border-gray-300 focus:border-ink rounded-xl px-3.5 py-2.5 text-sm font-semibold focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-extrabold text-ink mb-1">
                        Nomor WhatsApp Aktif *
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="0812xxxxxxxx"
                        className="w-full bg-white border-2 border-gray-300 focus:border-ink rounded-xl px-3.5 py-2.5 text-sm font-mono font-semibold focus:outline-none"
                      />
                    </div>
                  </div>

                  {!isDropOff && (
                    <>
                      <div>
                        <label className="block text-xs font-extrabold text-ink mb-1">
                          Slot Waktu Penjemputan
                        </label>
                        <select
                          value={pickupSlot}
                          onChange={(e) => setPickupSlot(e.target.value)}
                          className="w-full bg-white border-2 border-gray-300 focus:border-ink rounded-xl px-3.5 py-2.5 text-sm font-semibold focus:outline-none"
                        >
                          <option value="08:00 - 10:00">08:00 - 10:00 WIB</option>
                          <option value="10:00 - 12:00">10:00 - 12:00 WIB</option>
                          <option value="13:00 - 15:00">13:00 - 15:00 WIB</option>
                          <option value="16:00 - 18:00">16:00 - 18:00 WIB</option>
                          <option value="19:00 - 21:00">19:00 - 21:00 WIB</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-extrabold text-ink mb-1">
                          Alamat Penjemputan Lengkap *
                        </label>
                        <textarea
                          rows={3}
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          placeholder="Jalan, nomor rumah/apartemen/kost, RT/RW, serta patokan lokasi..."
                          className="w-full bg-white border-2 border-gray-300 focus:border-ink rounded-xl px-3.5 py-2.5 text-sm font-semibold focus:outline-none"
                        />
                      </div>
                    </>
                  )}

                  {error && (
                    <div className="rounded-xl bg-rose-50 border-2 border-rose-500 text-rose-700 px-3.5 py-2.5 text-xs font-bold">
                      {error}
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-3 pt-4">
                    <button
                      type="button"
                      onClick={() => handleGoToStep(1)}
                      className="bg-white text-ink font-extrabold text-sm px-5 py-2.5 rounded-full btn-brutal cursor-pointer"
                    >
                      Kembali
                    </button>
                    <button
                      type="button"
                      onClick={() => handleGoToStep(3)}
                      className="bg-secondary hover:bg-secondary-hover text-ink font-extrabold text-sm px-7 py-3 rounded-full btn-brutal cursor-pointer"
                    >
                      Lanjut: Konfirmasi
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: KONFIRMASI */}
              {step === 3 && (
                <div className="space-y-5">
                  <div className="bg-primary-subtle border-2 border-ink rounded-2xl p-4 space-y-2.5 text-xs sm:text-sm">
                    <h4 className="font-extrabold text-ink text-base mb-2">Ringkasan Order Pickup</h4>
                    <div className="flex justify-between gap-4">
                      <span className="text-gray-600">Cabang:</span>
                      <strong className="text-ink text-right">
                        {selectedOutlet || 'Cabang Terdekat (Otomatis)'}
                      </strong>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-gray-600">Paket:</span>
                      <strong className="text-ink text-right">
                        {activeService.name} ({qty} {activeService.unit})
                      </strong>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-gray-600">Pemesan:</span>
                      <strong className="text-ink text-right">
                        {customerName} ({phone})
                      </strong>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-gray-600">Alamat:</span>
                      <strong className="text-ink text-right max-w-[60%]">
                        {isDropOff ? 'Antar Sendiri ke Cabang' : address}
                      </strong>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-gray-600">Pengantaran:</span>
                      <strong className="text-ink text-right">{deliveryOption}</strong>
                    </div>
                    <div className="flex justify-between gap-4 pt-2 border-t border-ink/15">
                      <span className="font-extrabold text-ink">Estimasi Total:</span>
                      <strong className="font-mono font-extrabold text-base text-primary">
                        {formatRupiah(totalPrice)}
                      </strong>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => handleGoToStep(2)}
                      className="bg-white text-ink font-extrabold text-sm px-5 py-2.5 rounded-full btn-brutal cursor-pointer"
                    >
                      Ubah Data
                    </button>
                    <button
                      type="button"
                      disabled={submitting}
                      onClick={handleSubmitOrder}
                      className="inline-flex items-center gap-2 bg-secondary hover:bg-secondary-hover text-ink font-extrabold text-sm px-7 py-3 rounded-full btn-brutal cursor-pointer disabled:opacity-60"
                    >
                      <span>{submitting ? 'Menyimpan...' : 'Buat Order Sekarang'}</span>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Receipt Modal */}
      {receiptOrder && (
        <div className="fixed inset-0 z-50 bg-ink/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border-2 border-ink rounded-3xl shadow-brutal-lg max-w-md w-full p-6 sm:p-7 relative">
            <button
              onClick={() => setReceiptOrder(null)}
              className="p-2 rounded-xl border-2 border-ink bg-white hover:bg-gray-100 absolute top-4 right-4 cursor-pointer"
              aria-label="Tutup nota"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="w-12 h-12 rounded-2xl bg-secondary border-2 border-ink flex items-center justify-center text-ink mb-4 shadow-brutal-xs">
              <CheckCircle2 className="w-6 h-6" />
            </div>

            <h3 className="text-xl font-extrabold text-ink">Order Berhasil Dibuat!</h3>
            <p className="text-xs text-gray-600 mt-1 mb-5">
              Simpan kode order Anda untuk melacak status pencucian secara real-time.
            </p>

            <div className="bg-primary-subtle border-2 border-ink rounded-2xl p-4 space-y-2 text-xs sm:text-sm mb-5">
              <div className="flex justify-between">
                <span className="text-gray-600">Kode Order</span>
                <strong className="font-mono text-primary font-extrabold">{receiptOrder.id}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Pelanggan</span>
                <strong className="text-ink">{receiptOrder.customerName}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Layanan</span>
                <strong className="text-ink">
                  {receiptOrder.serviceName} ({receiptOrder.qty} {receiptOrder.unit})
                </strong>
              </div>
              <div className="flex justify-between pt-2 border-t border-ink/15">
                <span className="font-bold text-ink">Estimasi Total</span>
                <strong className="font-mono font-extrabold text-ink">
                  {formatRupiah(receiptOrder.totalPrice)}
                </strong>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  const id = receiptOrder.id;
                  setReceiptOrder(null);
                  onTrackOrder(id);
                }}
                className="bg-primary text-white font-extrabold text-xs sm:text-sm py-3 px-4 rounded-full btn-brutal cursor-pointer"
              >
                Lacak Order
              </button>
              <button
                type="button"
                onClick={() => handleSendWhatsApp(receiptOrder)}
                className="bg-secondary text-ink font-extrabold text-xs sm:text-sm py-3 px-4 rounded-full btn-brutal cursor-pointer"
              >
                Kirim ke WA
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
