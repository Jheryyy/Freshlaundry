import { useState } from 'react';
import { Star, MapPin, Clock, Sparkles, Send } from 'lucide-react';
import { useLaundry } from '../context/LaundryContext';

export default function ProfileTestimonialsView() {
  const { services, reviews, addReview } = useLaundry();
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [service, setService] = useState(services[0]?.name || 'Cuci Komplit Reguler');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;
    await addReview({
      name: name.trim(),
      role: role.trim() || 'Pelanggan FreshLaundry',
      rating,
      service,
      comment: comment.trim(),
    });
    setName('');
    setRole('');
    setComment('');
    setRating(5);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="bg-white">
      <section className="bg-primary-subtle/60 py-14 sm:py-16 border-b-2 border-ink">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-10">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-block px-3.5 py-1 rounded-full bg-white text-primary border-2 border-primary text-xs font-extrabold uppercase tracking-wider">
                Tentang FreshLaundry
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-ink tracking-tight leading-tight">
                Laundry Modern &amp; Higienis untuk Keseharian Anda
              </h1>
              <p className="text-base text-gray-600 leading-relaxed">
                Hadir di 32+ cabang Jabodetabek, FreshLaundry menghadirkan layanan perawatan pakaian
                dengan mesin komersial berteknologi uap, deterjen ramah kulit, dan sistem 1 mesin
                untuk 1 pelanggan.
              </p>
            </div>

            <div className="lg:col-span-5 bg-white rounded-3xl border-2 border-ink shadow-brutal-md p-6 space-y-4">
              <h2 className="font-extrabold text-lg text-ink border-b-2 border-gray-100 pb-3">
                Informasi Hub Utama
              </h2>
              <div className="space-y-3 text-sm text-gray-700 font-medium">
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-5 h-5 text-primary shrink-0" />
                  <span>Jl. Margonda Raya No. 214, Kemiri Muka, Depok &amp; Jakarta Selatan</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Clock className="w-5 h-5 text-primary shrink-0" />
                  <span>Senin – Minggu: 07.00 – 21.00 WIB</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Sparkles className="w-5 h-5 text-primary shrink-0" />
                  <span>WhatsApp CS: 0812-9900-4455</span>
                </p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                num: '01',
                bg: 'bg-primary text-white',
                title: 'Pesan & Jemput',
                desc: 'Jadwalkan penjemputan dari website, kurir kami datang gratis dalam radius 3 km.',
              },
              {
                num: '02',
                bg: 'bg-secondary text-ink',
                title: 'Cuci Higienis',
                desc: '1 mesin khusus 1 pelanggan, deterjen ramah kulit, setrika uap, dan parfum pilihan.',
              },
              {
                num: '03',
                bg: 'bg-tertiary text-white',
                title: 'Antar Rapi & Wangi',
                desc: 'Pantau status lewat kode tracking, lalu cucian diantar rapi siap pakai.',
              },
            ].map((step) => (
              <div key={step.num} className="bg-white rounded-2xl border-2 border-ink shadow-brutal-sm p-6">
                <span
                  className={`w-10 h-10 rounded-xl border-2 border-ink font-mono font-extrabold text-sm flex items-center justify-center mb-3 ${step.bg}`}
                >
                  {step.num}
                </span>
                <h3 className="font-extrabold text-lg text-ink mb-1.5">{step.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="mb-10">
            <span className="inline-block px-3.5 py-1 rounded-full bg-secondary text-ink border-2 border-ink text-xs font-extrabold uppercase tracking-wider shadow-brutal-xs mb-3">
              Ulasan Pelanggan
            </span>
            <h2 className="text-3xl font-extrabold text-ink tracking-tight">
              Testimoni Pelanggan ({reviews.length})
            </h2>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 grid sm:grid-cols-2 gap-5">
              {reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="rounded-2xl border-2 border-ink bg-mint/60 shadow-brutal-xs p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="px-2.5 py-1 rounded-full bg-white border border-ink text-primary text-xs font-extrabold">
                        {rev.service}
                      </span>
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: rev.rating }).map((_, idx) => (
                          <Star
                            key={idx}
                            className="w-4 h-4 fill-amber-400 text-amber-500"
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-ink font-medium leading-relaxed mb-4">
                      &ldquo;{rev.comment}&rdquo;
                    </p>
                  </div>
                  <div className="border-t-2 border-ink/10 pt-3 flex items-center justify-between text-xs">
                    <div>
                      <p className="font-extrabold text-ink">{rev.name}</p>
                      <p className="text-gray-600 font-semibold">{rev.role}</p>
                    </div>
                    <span className="font-mono text-gray-500 font-semibold">{rev.date}</span>
                  </div>
                </div>
              ))}
            </div>

            <form
              onSubmit={handleReviewSubmit}
              className="lg:col-span-4 rounded-3xl border-2 border-ink bg-white shadow-brutal-md p-6 space-y-4"
            >
              <h3 className="font-extrabold text-lg text-ink">Bagikan Pengalaman Anda</h3>

              <div>
                <label className="block text-xs font-extrabold text-ink mb-1">Nama *</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nama Anda"
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl border-2 border-gray-300 focus:border-ink text-sm font-semibold focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-ink mb-1">
                  Profesi / Domisili
                </label>
                <input
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="Contoh: Karyawan / Kemang"
                  className="w-full px-3.5 py-2.5 rounded-xl border-2 border-gray-300 focus:border-ink text-sm font-semibold focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-extrabold text-ink mb-1">Layanan</label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full px-2.5 py-2 rounded-xl border-2 border-gray-300 focus:border-ink text-xs font-bold focus:outline-none"
                  >
                    {services.map((s) => (
                      <option key={s.id} value={s.name}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-extrabold text-ink mb-1">Rating</label>
                  <select
                    value={rating}
                    onChange={(e) => setRating(Number(e.target.value))}
                    className="w-full px-2.5 py-2 rounded-xl border-2 border-gray-300 focus:border-ink text-xs font-mono font-bold focus:outline-none"
                  >
                    <option value={5}>5 ★ Sempurna</option>
                    <option value={4}>4 ★ Bagus</option>
                    <option value={3}>3 ★ Cukup</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-extrabold text-ink mb-1">Ulasan *</label>
                <textarea
                  rows={3}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Ceritakan pengalaman Anda..."
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl border-2 border-gray-300 focus:border-ink text-sm font-medium focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full bg-secondary hover:bg-secondary-hover text-ink text-sm font-extrabold flex items-center justify-center gap-2 btn-brutal cursor-pointer"
              >
                <Send className="w-4 h-4" />
                Kirim Testimoni
              </button>

              {submitted && (
                <div className="rounded-xl bg-mint border-2 border-ink text-ink p-2.5 text-xs font-extrabold text-center">
                  Terima kasih! Testimoni Anda sudah tampil.
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
