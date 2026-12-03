import { useState } from 'react';
import { Lock, Mail, X } from 'lucide-react';
import { useLaundry } from '../context/LaundryContext';

export default function StaffLoginModal({ isOpen, onClose, onSuccess }) {
  const { loginStaff } = useLaundry();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleEmailLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const res = await loginStaff({ email: email.trim(), password });
    setLoading(false);
    if (!res.ok) {
      setError(res.error || 'Login gagal. Periksa kembali email dan password.');
      return;
    }
    setEmail('');
    setPassword('');
    onSuccess();
  };

  return (
    <div className="fixed inset-0 z-50 bg-ink/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl border-2 border-ink shadow-brutal-lg max-w-md w-full p-6 sm:p-7 relative">
        <button
          onClick={onClose}
          className="p-2 rounded-xl border-2 border-ink bg-white hover:bg-gray-100 text-ink absolute top-4 right-4 cursor-pointer"
          aria-label="Tutup modal login"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="mb-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary border-2 border-ink text-ink text-xs font-extrabold uppercase tracking-wider mb-3 shadow-brutal-xs">
            Portal Staff FreshLaundry
          </span>
          <h2 className="text-2xl font-extrabold text-ink tracking-tight">Login Admin &amp; Kasir</h2>
          <p className="text-xs text-gray-600 mt-1">
            Masuk menggunakan akun Supabase Auth yang terdaftar di tabel <code className="font-mono font-bold">staff_profiles</code>.
          </p>
        </div>

        <form onSubmit={handleEmailLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-extrabold text-ink mb-1.5">
              Email Staff
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@freshlaundry.id"
                required
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border-2 border-gray-300 focus:border-ink text-sm font-semibold focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-extrabold text-ink mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border-2 border-gray-300 focus:border-ink text-sm font-semibold focus:outline-none"
              />
            </div>
          </div>

          {error && (
            <div className="rounded-xl bg-rose-50 border-2 border-rose-500 text-rose-700 px-3.5 py-2.5 text-xs font-bold">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-full bg-ink hover:bg-slate-800 text-white text-sm font-extrabold btn-brutal cursor-pointer disabled:opacity-60"
          >
            {loading ? 'Memverifikasi...' : 'Masuk ke Portal Staff'}
          </button>
        </form>
      </div>
    </div>
  );
}
