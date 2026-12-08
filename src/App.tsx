import React from 'react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { RouterProvider, useRouter } from './lib/router';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { PageTransitionWrapper, ScrollProgressBar } from './components/Reveal';
import { HomePage } from './pages/HomePage';
import { PeoplePage } from './pages/PeoplePage';
import { BuiltPage } from './pages/BuiltPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { CapabilitiesPage } from './pages/CapabilitiesPage';
import { WorkshopPage } from './pages/WorkshopPage';
import { ContactPage } from './pages/ContactPage';
import { BuiltByBadge } from './components/BuiltByBadge';

const AppRoutes: React.FC = () => {
  const { path } = useRouter();

  const renderPage = () => {
    if (path === '/people') {
      return <PeoplePage />;
    }
    if (path === '/built') {
      return <BuiltPage />;
    }
    if (path.startsWith('/built/')) {
      const projectId = path.replace('/built/', '');
      return <ProjectDetailPage projectId={projectId} />;
    }
    if (path === '/capabilities') {
      return <CapabilitiesPage />;
    }
    if (path === '/craft') {
      return <WorkshopPage />;
    }
    if (path === '/contact') {
      return <ContactPage />;
    }
    return <HomePage />;
  };

  return (
    <div className="min-h-screen bg-[#FAF9F2] text-[#141517] selection:bg-amber-600 selection:text-white flex flex-col justify-between">
      <ScrollProgressBar />
      <Navbar />

      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <PageTransitionWrapper routeKey={path}>
            {renderPage()}
          </PageTransitionWrapper>
        </AnimatePresence>
      </main>

      <Footer />
      <BuiltByBadge />
    </div>
  );
};

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <RouterProvider>
        <AppRoutes />
      </RouterProvider>
    </MotionConfig>
  );
}
