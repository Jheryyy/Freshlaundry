import { useRef, useState } from 'react';
import { LaundryProvider, useLaundry } from './context/LaundryContext';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import OrderCalculatorSection from './components/OrderCalculatorSection';
import LandingExtrasSection from './components/LandingExtrasSection';
import TrackingView from './components/TrackingView';
import ProfileTestimonialsView from './components/ProfileTestimonialsView';
import StaffPortalView from './components/StaffPortalView';
import StaffLoginModal from './components/StaffLoginModal';

function AppShell() {
  const { staffUser } = useLaundry();
  const [activeTab, setActiveTab] = useState('home');
  const [trackOrderId, setTrackOrderId] = useState('');
  const [loginOpen, setLoginOpen] = useState(false);
  const [selectedOutlet, setSelectedOutlet] = useState('');
  const [toastMsg, setToastMsg] = useState('');
  const calculatorRef = useRef(null);
  const toastTimerRef = useRef(null);

  const showToast = (msg) => {
    setToastMsg(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMsg('');
    }, 3500);
  };

  const scrollToCalculator = () => {
    setActiveTab('home');
    setTimeout(() => {
      calculatorRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const handleTrackOrder = (orderId) => {
    setTrackOrderId(orderId);
    setActiveTab('track');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBookOutlet = (outletFullName) => {
    setSelectedOutlet(outletFullName);
    scrollToCalculator();
    showToast(`Cabang dipilih: ${outletFullName}`);
  };

  const handleDetectLocation = () => {
    showToast('Mencari cabang FreshLaundry terdekat dari lokasi Anda...');
    const scrollToCabang = () => {
      setTimeout(() => {
        document.getElementById('cabang')?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    };

    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        () => {
          showToast('Lokasi ditemukan! Menampilkan cabang terdekat.');
          scrollToCabang();
        },
        () => {
          showToast('Menampilkan daftar cabang utama FreshLaundry.');
          scrollToCabang();
        }
      );
    } else {
      scrollToCabang();
    }
  };

  const handleFooterAnchor = (hash) => {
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
    <div className="min-h-screen flex flex-col bg-white text-ink">
      {/* FLOATING WHATSAPP FAB (Bottom Right) */}
      <a
        href="https://wa.me/6281299004455"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat WhatsApp FreshLaundry"
        className="fixed bottom-5 right-5 z-40 w-14 h-14 bg-[#10B981] text-white rounded-2xl border-2 border-ink shadow-brutal-md flex items-center justify-center hover:scale-105 active:translate-y-0.5 transition"
      >
        <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
          <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824z" />
        </svg>
      </a>

      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenLogin={() => setLoginOpen(true)}
        onOrderNow={scrollToCalculator}
      />

      <main className="flex-1">
        {activeTab === 'home' && (
          <>
            <HeroSection
              onOrderNow={scrollToCalculator}
              onQuickTrack={handleTrackOrder}
              onDetectLocation={handleDetectLocation}
            />
            <ServicesSection onSelectService={scrollToCalculator} />
            <OrderCalculatorSection
              sectionRef={calculatorRef}
              onTrackOrder={handleTrackOrder}
              selectedOutlet={selectedOutlet}
              setSelectedOutlet={setSelectedOutlet}
              onNotify={showToast}
            />
            <LandingExtrasSection
              onBookOutlet={handleBookOutlet}
              onDetectLocation={handleDetectLocation}
            />
          </>
        )}

        {activeTab === 'track' && <TrackingView initialOrderId={trackOrderId} />}

        {activeTab === 'profile' && <ProfileTestimonialsView />}

        {activeTab === 'staff' && staffUser && (
          <StaffPortalView onTrackOrder={handleTrackOrder} />
        )}
      </main>

      {/* FOOTER (Deep Slate Ink Canvas) */}
      <footer className="bg-ink text-white border-t-2 border-ink">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/15">
            {/* Brand Column */}
            <div className="md:col-span-5">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-9 h-9 bg-primary text-white border-2 border-white rounded-xl flex items-center justify-center">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.4" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 3c-3.8 4.8-6 7.9-6 11a6 6 0 1 0 12 0c0-3.1-2.2-6.2-6-11Z"
                    />
                  </svg>
                </div>
                <span className="font-extrabold text-xl tracking-tight text-white">
                  Fresh<span className="text-secondary">Laundry</span>
                </span>
              </div>
              <p className="text-sm text-gray-300 leading-relaxed max-w-sm mb-5">
                Solusi perawatan pakaian modern dengan standar higienis 1 mesin 1 pelanggan,
                pengerjaan kilat 3 jam, dan antar jemput tepat waktu.
              </p>
              <div className="flex items-center gap-4 text-xs font-extrabold uppercase tracking-wider text-secondary">
                <a href="#keunggulan" onClick={() => handleFooterAnchor('#keunggulan')} className="hover:underline">
                  Instagram
                </a>
                <a href="#layanan" onClick={() => handleFooterAnchor('#layanan')} className="hover:underline">
                  TikTok
                </a>
                <a href="#mitra" onClick={() => handleFooterAnchor('#mitra')} className="hover:underline">
                  LinkedIn
                </a>
              </div>
            </div>

            {/* Menu Column */}
            <div className="md:col-span-3">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-gray-400 mb-4">
                Navigasi
              </h3>
              <ul className="space-y-2.5 text-sm font-semibold text-gray-200">
                <li>
                  <button onClick={() => handleFooterAnchor('#keunggulan')} className="hover:text-secondary transition cursor-pointer">
                    Keunggulan Kami
                  </button>
                </li>
                <li>
                  <button onClick={() => handleFooterAnchor('#layanan')} className="hover:text-secondary transition cursor-pointer">
                    Kategori Layanan
                  </button>
                </li>
                <li>
                  <button onClick={() => handleFooterAnchor('#harga')} className="hover:text-secondary transition cursor-pointer">
                    Simulasi Tarif
                  </button>
                </li>
                <li>
                  <button onClick={() => handleFooterAnchor('#cabang')} className="hover:text-secondary transition cursor-pointer">
                    Lokasi Cabang
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => {
                      setActiveTab('track');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="hover:text-secondary transition cursor-pointer"
                  >
                    Lacak Cucian
                  </button>
                </li>
              </ul>
            </div>

            {/* Kontak Column */}
            <div className="md:col-span-4">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-gray-400 mb-4">
                Layanan Pelanggan
              </h3>
              <ul className="space-y-2.5 text-sm font-semibold text-gray-200">
                <li>WhatsApp Center: 0812-9900-4455</li>
                <li>Jam Operasional: 07.00–21.00 WIB</li>
                <li>Email: halo@freshlaundry.id</li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium text-gray-400">
            <p>© 2026 FreshLaundry Indonesia. Hak cipta dilindungi undang-undang.</p>
            <span className="text-gray-300 font-bold">Clean • Hygienic • On-Time</span>
          </div>
        </div>
      </footer>

      {/* GLOBAL NOTIFICATION TOAST */}
      {toastMsg && (
        <div className="fixed bottom-24 right-5 z-50 bg-ink text-white border-2 border-secondary rounded-2xl px-4 py-3 shadow-brutal-md text-xs sm:text-sm font-bold max-w-xs">
          {toastMsg}
        </div>
      )}

      <StaffLoginModal
        isOpen={loginOpen}
        onClose={() => setLoginOpen(false)}
        onSuccess={() => {
          setLoginOpen(false);
          setActiveTab('staff');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <LaundryProvider>
      <AppShell />
    </LaundryProvider>
  );
}
