import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { applyPreferencesToDocument, getPreferences } from './storage';
import { Header } from './Header';
import { Footer } from './Footer';
import { Home } from './Home';

const Categories = lazy(() =>
  import('./Categories').then((m) => ({ default: m.Categories }))
);
const Problems = lazy(() =>
  import('./Problems').then((m) => ({ default: m.Problems }))
);
const Solution = lazy(() =>
  import('./Solution').then((m) => ({ default: m.Solution }))
);
const Favorites = lazy(() =>
  import('./Favorites').then((m) => ({ default: m.Favorites }))
);
const Technicians = lazy(() =>
  import('./Technicians').then((m) => ({ default: m.Technicians }))
);
const Partnerships = lazy(() =>
  import('./Partnerships').then((m) => ({ default: m.Partnerships }))
);
const VIP = lazy(() =>
  import('./VIP').then((m) => ({ default: m.VIP }))
);
const VIPLogin = lazy(() =>
  import('./VIPLogin').then((m) => ({ default: m.VIPLogin }))
);
const About = lazy(() =>
  import('./About').then((m) => ({ default: m.About }))
);
const Legal = lazy(() =>
  import('./Legal').then((m) => ({ default: m.Legal }))
);
const NotFound = lazy(() =>
  import('./NotFound').then((m) => ({ default: m.NotFound }))
);

const ScrollManager: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
};

const PageLoader: React.FC = () => (
  <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16 text-sm text-[#526059]">
    A carregar conteúdo...
  </div>
);

export default function App() {
  useEffect(() => {
    applyPreferencesToDocument(getPreferences());
  }, []);

  return (
    <BrowserRouter>
      <ScrollManager />
      <div className="min-h-screen flex flex-col bg-white text-[#18221D]">
        <Header />
        <main className="flex-1">
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/categorias" element={<Categories />} />
              <Route path="/categorias/:slug" element={<Problems />} />
              <Route path="/pesquisa" element={<Problems />} />
              <Route path="/solucao/:slug" element={<Solution />} />
              <Route path="/favoritos" element={<Favorites />} />
              <Route path="/tecnicos" element={<Technicians />} />
              <Route path="/parcerias" element={<Partnerships />} />
              <Route path="/vip" element={<VIP />} />
              <Route path="/vip/login" element={<VIPLogin />} />
              <Route path="/vip/:slug" element={<VIP />} />
              <Route path="/sobre" element={<About />} />
              <Route path="/privacidade" element={<Legal mode="privacy" />} />
              <Route path="/termos" element={<Legal mode="terms" />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
