/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { LightboxModal } from './components/LightboxModal';
import { Navbar } from './components/Navbar';
import type { Landmark, PageId } from './data/travelData';
import { CatalogPage } from './pages/CatalogPage';
import { HomePage } from './pages/HomePage';
import { RoutesPage } from './pages/RoutesPage';
import { TipsPage } from './pages/TipsPage';

const VALID_PAGES: PageId[] = ['home', 'ukraine', 'world', 'routes', 'tips'];

function getInitialPage(): PageId {
  const hash = window.location.hash.replace('#', '') as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(getInitialPage);
  const [highlightedLandmarkId, setHighlightedLandmarkId] = useState<string | null>(null);
  const [lightboxLandmark, setLightboxLandmark] = useState<Landmark | null>(null);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') as PageId;
      if (VALID_PAGES.includes(hash)) {
        setCurrentPage(hash);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (page: PageId, landmarkId?: string) => {
    setCurrentPage(page);
    setHighlightedLandmarkId(landmarkId ?? null);
    window.history.replaceState(null, '', `#${page}`);
    if (!landmarkId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleJumpToMap = () => {
    if (currentPage !== 'home') {
      setCurrentPage('home');
      setHighlightedLandmarkId(null);
      window.history.replaceState(null, '', '#home');
      setTimeout(() => {
        const el = document.getElementById('interactive-map');
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else {
      const el = document.getElementById('interactive-map');
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar
        currentPage={currentPage}
        onNavigate={(page) => handleNavigate(page)}
        onJumpToMap={handleJumpToMap}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onOpenLightbox={setLightboxLandmark}
          />
        )}
        {currentPage === 'ukraine' && (
          <CatalogPage
            scope="ukraine"
            highlightedLandmarkId={highlightedLandmarkId}
            onNavigate={(page) => handleNavigate(page)}
            onOpenLightbox={setLightboxLandmark}
          />
        )}
        {currentPage === 'world' && (
          <CatalogPage
            scope="world"
            highlightedLandmarkId={highlightedLandmarkId}
            onNavigate={(page) => handleNavigate(page)}
            onOpenLightbox={setLightboxLandmark}
          />
        )}
        {currentPage === 'routes' && <RoutesPage onNavigate={handleNavigate} />}
        {currentPage === 'tips' && <TipsPage />}
      </main>

      <Footer onNavigate={(page) => handleNavigate(page)} />

      <LightboxModal
        landmark={lightboxLandmark}
        onClose={() => setLightboxLandmark(null)}
      />
    </div>
  );
}
