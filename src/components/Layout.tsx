import { Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ThemeProvider, useTheme } from '@/hooks/useTheme';

function LayoutContent() {
  const location = useLocation();
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Ambient gradient at top — theme-aware */}
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 h-[600px] ${
          isDark
            ? 'bg-[radial-gradient(ellipse_at_top,_rgba(24,24,27,0.5),_transparent_70%)]'
            : 'bg-gradient-to-b from-zinc-200/40 via-zinc-100/10 to-transparent'
        }`}
      />

      <div className="relative z-10">
        <Header />
        <AnimatePresence mode="wait">
          <motion.main
            key={location.pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <Outlet />
          </motion.main>
        </AnimatePresence>
        <Footer />
      </div>
    </div>
  );
}

export function Layout() {
  return (
    <ThemeProvider>
      <LayoutContent />
    </ThemeProvider>
  );
}
