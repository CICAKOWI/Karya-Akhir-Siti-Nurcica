import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { BahasaProvider } from '../i18n';

export function Root() {
  const { pathname } = useLocation();

  // pindah halaman selalu mulai dari atas
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <BahasaProvider>
    <div className="min-h-screen flex flex-col bg-kertas">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
    </BahasaProvider>
  );
}
