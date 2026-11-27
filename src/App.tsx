import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';

// Layout
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { PageTransition } from '@/components/shared/Motion';

// Pages
import HomePage from '@/pages/HomePage';
import AboutPage from '@/pages/AboutPage';
import BooksPage from '@/pages/BooksPage';
import BookDetailPage from '@/pages/BookDetailPage';
import ServicesPage from '@/pages/ServicesPage';
import CommunityPage from '@/pages/CommunityPage';
import ArticlePage from '@/pages/ArticlePage';
import WriterProfilePage from '@/pages/WriterProfilePage';
import EventsPage from '@/pages/EventsPage';
import EventDetailPage from '@/pages/EventDetailPage';
import ContactPage from '@/pages/ContactPage';
import NotFoundPage from '@/pages/NotFoundPage';

// Scroll Restoration Utility: Automatically scrolls to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><HomePage /></PageTransition>} />
        <Route path="/about" element={<PageTransition><AboutPage /></PageTransition>} />
        <Route path="/books" element={<PageTransition><BooksPage /></PageTransition>} />
        <Route path="/books/:slug" element={<PageTransition><BookDetailPage /></PageTransition>} />
        <Route path="/publishing-services" element={<PageTransition><ServicesPage /></PageTransition>} />
        <Route path="/community" element={<PageTransition><CommunityPage /></PageTransition>} />
        <Route path="/community/:slug" element={<PageTransition><ArticlePage /></PageTransition>} />
        <Route path="/writers/:username" element={<PageTransition><WriterProfilePage /></PageTransition>} />
        <Route path="/events" element={<PageTransition><EventsPage /></PageTransition>} />
        <Route path="/events/:slug" element={<PageTransition><EventDetailPage /></PageTransition>} />
        <Route path="/contact" element={<PageTransition><ContactPage /></PageTransition>} />
        <Route path="*" element={<PageTransition><NotFoundPage /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-paper text-charcoal selection:bg-burgundy/20">
          
          {/* Prototype Pitch Banner */}
          <div className="bg-charcoal text-paper py-2 px-4 text-center text-xs tracking-widest uppercase font-medium">
            Concept Prototype — Independent Project Built for Jollie Publication Internship Pitch
          </div>

          <Navbar />
          
          <main className="flex-1">
            <AnimatedRoutes />
          </main>

          <Footer />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}