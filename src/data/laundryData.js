export const ORDER_STATUSES = [
  {
    key: 'Dijemput',
    label: 'Dijemput / Diterima',
    badgeClass: 'bg-tertiary-subtle text-tertiary border-ink',
    desc: 'Kurir menjemput atau cucian baru diterima di outlet.',
  },
  {
    key: 'Dicuci',
    label: 'Proses Cuci',
    badgeClass: 'bg-primary-subtle text-primary border-ink',
    desc: 'Cucian diproses higienis 1 mesin 1 pelanggan.',
  },
  {
    key: 'Disetrika',
    label: 'Setrika & Packing',
    badgeClass: 'bg-amber-100 text-amber-900 border-ink',
    desc: 'Disetrika uap rapi, diberi parfum pilihan, dan dikemas.',
  },
  {
    key: 'Siap Antar',
    label: 'Siap Antar / Ambil',
    badgeClass: 'bg-secondary text-ink border-ink',
    desc: 'Cucian sudah selesai dan siap dikirim atau diambil.',
  },
  {
    key: 'Selesai',
    label: 'Selesai',
    badgeClass: 'bg-mint text-emerald-800 border-ink',
    desc: 'Pesanan sudah diterima pelanggan. Terima kasih!',
  },
];

export const CITY_ADJUSTMENT = {
  Depok: 0,
  Bogor: 0,
  Bekasi: 500,
  Tangerang: 1000,
  Jakarta: 1500,
};

export function formatRupiah(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDateTime(isoString) {
  const date = new Date(isoString);
  return date.toLocaleString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}
