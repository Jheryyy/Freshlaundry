import { useState } from 'react';
import { LogIn, ShieldCheck, LogOut, Menu, X, Plus } from 'lucide-react';
import { useLaundry } from '../context/LaundryContext';

export default function Navbar({ activeTab, setActiveTab, onOpenLogin, onOrderNow }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { staffUser, logoutStaff } = useLaundry();

  const handleNav = (id) => {
    setActiveTab(id);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAnchor = (hash) => {
    setMobileOpen(false);
    if (activeTab !== 'home') {
      setActiveTab('home');
      setTimeout(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    } else {
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b-2 border-ink h-[74px]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-full flex items-center justify-between gap-3">
        {/* Brand Logo (Custom SVG + Typography) */}
        <button
          onClick={() => handleNav('home')}
          className="flex items-center gap-2.5 group cursor-pointer text-left"
        >
          <div className="w-10 h-10 bg-primary text-white border-2 border-ink rounded-xl shadow-brutal-xs flex items-center justify-center group-hover:-translate-y-0.5 transition">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.4" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 3c-3.8 4.8-6 7.9-6 11a6 6 0 1 0 12 0c0-3.1-2.2-6.2-6-11Z"
              />
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5" />
            </svg>
          </div>
          <div className="leading-none">
            <span className="font-extrabold text-lg sm:text-xl tracking-tight text-ink">
              Fresh<span className="text-primary">Laundry</span>
            </span>
            <span className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mt-0.5">
              Smart Hygiene Care
            </span>
          </div>
        </button>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-5 text-sm font-bold text-ink">
          <button
            onClick={() => handleAnchor('#keunggulan')}
            className="hover:text-primary transition cursor-pointer"
          >
            Keunggulan
          </button>
          <button
            onClick={() => handleAnchor('#layanan')}
            className="hover:text-primary transition cursor-pointer"
          >
            Layanan
          </button>
          <button
            onClick={() => handleAnchor('#harga')}
            className="hover:text-primary transition cursor-pointer"
          >
            Tarif
          </button>
          <button
            onClick={() => handleAnchor('#cabang')}
            className="hover:text-primary transition cursor-pointer"
          >
            Cabang
          </button>
          <button
            onClick={() => handleNav('track')}
            className={`transition cursor-pointer ${
              activeTab === 'track' ? 'text-primary underline decoration-2 underline-offset-4' : 'hover:text-primary'
            }`}
          >
            Lacak Cucian
          </button>
          <button
            onClick={() => handleNav('profile')}
            className={`transition cursor-pointer ${
              activeTab === 'profile' ? 'text-primary underline decoration-2 underline-offset-4' : 'hover:text-primary'
            }`}
          >
            Testimoni
          </button>
        </nav>

        {/* Desktop CTA & Staff Login + Mobile Menu Button */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={onOrderNow}
            className="hidden sm:inline-flex items-center gap-1.5 bg-secondary hover:bg-secondary-hover text-ink font-extrabold text-xs sm:text-sm px-4 py-2 rounded-full btn-brutal cursor-pointer"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>Order Jemput</span>
          </button>

          {staffUser ? (
            <div className="hidden sm:flex items-center gap-2">
              <button
                onClick={() => handleNav('staff')}
                className={`inline-flex items-center gap-1.5 font-extrabold text-xs sm:text-sm px-4 py-2 rounded-full btn-brutal cursor-pointer ${
                  activeTab === 'staff'
                    ? 'bg-ink text-white'
                    : 'bg-primary text-white hover:bg-primary-hover'
                }`}
              >
                <ShieldCheck className="w-4 h-4" />
                <span>{staffUser.role === 'admin' ? 'Panel Admin' : 'POS Kasir'}</span>
              </button>
              <button
                onClick={() => {
                  logoutStaff();
                  if (activeTab === 'staff') handleNav('home');
                }}
                className="p-2 rounded-xl bg-white text-ink hover:bg-rose-50 hover:text-rose-600 btn-brutal cursor-pointer"
                title="Keluar"
                aria-label="Keluar"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenLogin}
              className="hidden sm:inline-flex items-center gap-1.5 bg-white hover:bg-gray-50 text-ink font-extrabold text-xs sm:text-sm px-4 py-2 rounded-full btn-brutal cursor-pointer"
            >
              <LogIn className="w-4 h-4" />
              <span>Admin / Kasir</span>
            </button>
          )}

          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Buka menu navigasi"
            className="lg:hidden bg-white text-ink font-bold text-sm p-2.5 rounded-xl btn-brutal cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-b-2 border-ink px-6 py-4 space-y-2.5 shadow-brutal-md">
          <button
            onClick={() => handleAnchor('#keunggulan')}
            className="block w-full text-left font-bold text-base py-1 hover:text-primary"
          >
            Keunggulan
          </button>
          <button
            onClick={() => handleAnchor('#layanan')}
            className="block w-full text-left font-bold text-base py-1 hover:text-primary"
          >
            Layanan
          </button>
          <button
            onClick={() => handleAnchor('#harga')}
            className="block w-full text-left font-bold text-base py-1 hover:text-primary"
          >
            Tarif
          </button>
          <button
            onClick={() => handleAnchor('#cabang')}
            className="block w-full text-left font-bold text-base py-1 hover:text-primary"
          >
            Cabang
          </button>
          <button
            onClick={() => handleNav('track')}
            className={`block w-full text-left font-bold text-base py-1 ${
              activeTab === 'track' ? 'text-primary' : 'hover:text-primary'
            }`}
          >
            Lacak Cucian
          </button>
          <button
            onClick={() => handleNav('profile')}
            className={`block w-full text-left font-bold text-base py-1 ${
              activeTab === 'profile' ? 'text-primary' : 'hover:text-primary'
            }`}
          >
            Profil &amp; Testimoni
          </button>

          <div className="pt-2 space-y-2.5 border-t border-gray-200">
            <button
              onClick={() => {
                setMobileOpen(false);
                onOrderNow();
              }}
              className="block w-full text-center bg-secondary text-ink font-extrabold py-3 rounded-full btn-brutal"
            >
              Order Jemput Sekarang
            </button>

            {staffUser ? (
              <div className="flex gap-2">
                <button
                  onClick={() => handleNav('staff')}
                  className="flex-1 bg-primary text-white font-extrabold py-2.5 px-4 rounded-full btn-brutal flex items-center justify-center gap-2 text-sm"
                >
                  <ShieldCheck className="w-4 h-4" />
                  {staffUser.role === 'admin' ? 'Panel Admin' : 'POS Kasir'}
                </button>
                <button
                  onClick={() => {
                    logoutStaff();
                    handleNav('home');
                  }}
                  className="bg-white text-rose-600 font-extrabold py-2.5 px-4 rounded-full btn-brutal flex items-center justify-center"
                  aria-label="Keluar"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  setMobileOpen(false);
                  onOpenLogin();
                }}
                className="w-full bg-white text-ink font-extrabold py-2.5 rounded-full btn-brutal flex items-center justify-center gap-2 text-sm"
              >
                <LogIn className="w-4 h-4" />
                Login Admin / Kasir
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
