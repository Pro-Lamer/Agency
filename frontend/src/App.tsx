import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { MobileBottomBar } from './components/layout/MobileBottomBar';
import { MobileMenu } from './components/layout/MobileMenu';
import { LeadModal } from './components/sections/LeadModal';
import { useLeadModal } from './hooks/useLeadModal';
import { CasesPage } from './pages/CasesPage';
import { ContactsPage } from './pages/ContactsPage';
import { FAQPage } from './pages/FAQPage';
import { HomePage } from './pages/HomePage';
import { ProcessPage } from './pages/ProcessPage';
import { ServicesPage } from './pages/ServicesPage';
import type { PageKey } from './types/content';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState<PageKey>('home');
  const { isLeadModalOpen, openLeadModal, closeLeadModal } = useLeadModal();

  const selectPage = (page: PageKey) => {
    setCurrentPage(page);
    setMenuOpen(false);
  };

  const goToContacts = () => {
    selectPage('contacts');
  };

  const handlePrimaryCTA = () => {
    setMenuOpen(false);

    if (currentPage === 'contacts') {
      setCurrentPage('contacts');
      return;
    }

    openLeadModal();
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'services':
        return <ServicesPage onDiscussCTA={goToContacts} onPrimaryCTA={openLeadModal} />;
      case 'cases':
        return <CasesPage onDiscussCTA={goToContacts} />;
      case 'process':
        return <ProcessPage onPrimaryCTA={openLeadModal} />;
      case 'faq':
        return <FAQPage />;
      case 'contacts':
        return <ContactsPage />;
      case 'home':
      default:
        return <HomePage onDiscussCTA={goToContacts} onPrimaryCTA={openLeadModal} />;
    }
  };

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#f8fafc_0%,#ffffff_20%,#f8fbff_52%,#ffffff_100%)] text-slate-950 selection:bg-slate-950 selection:text-white">
      <div className="pointer-events-none fixed inset-x-0 top-0 h-[560px] bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.16),transparent_38%),radial-gradient(circle_at_20%_10%,rgba(168,85,247,0.12),transparent_24%)]" />
      <div className="pointer-events-none fixed right-0 top-[24%] hidden h-72 w-72 rounded-full bg-sky-100/60 blur-3xl md:block" />
      <div className="pointer-events-none fixed left-0 top-[48%] hidden h-72 w-72 rounded-full bg-violet-100/45 blur-3xl md:block" />

      <Header
        currentPage={currentPage}
        onOpenMenu={() => setMenuOpen(true)}
        onPrimaryCTA={handlePrimaryCTA}
        setCurrentPage={selectPage}
      />
      <MobileMenu
        open={menuOpen}
        currentPage={currentPage}
        onClose={() => setMenuOpen(false)}
        onPrimaryCTA={handlePrimaryCTA}
        setCurrentPage={selectPage}
      />
      <MobileBottomBar onPrimaryCTA={handlePrimaryCTA} onGoHome={() => selectPage('home')} />
      <LeadModal isOpen={isLeadModalOpen} onClose={closeLeadModal} />

      <main className="relative overflow-hidden pb-24 lg:pb-0">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 28, scale: 0.988, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -18, scale: 0.992, filter: 'blur(6px)' }}
            transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1] }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer setCurrentPage={selectPage} />
    </div>
  );
}
