import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_ITEMS, SITE_META } from '../data/portfolioData';

interface NavbarProps {
  activeSection: string;
  onNavigate: (selector: string) => void;
  onDownloadResume: () => void;
}

export default function Navbar({
  activeSection,
  onNavigate,
  onDownloadResume,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNav = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(`#${id}`);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3.5 sm:px-6 lg:px-8">
        <motion.nav
          aria-label="Primary navigation"
          initial={{ y: -18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className={`mx-auto flex max-w-6xl items-center justify-between rounded-full px-4 py-2 transition-all duration-300 ${
            scrolled
              ? 'border border-studio-line bg-studio-surface/95 shadow-studio backdrop-blur-md'
              : 'border border-studio-line/80 bg-studio-surface/80 backdrop-blur-sm'
          }`}
        >
          {/* Brand */}
          <a
            href="#home"
            onClick={(e) => handleNav(e, 'home')}
            className="flex items-center gap-2.5 transition-opacity hover:opacity-80"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink-950 font-display text-xs font-bold tracking-tight text-white">
              {SITE_META.monogram}
            </span>
            <span className="hidden font-display text-sm font-semibold tracking-tight text-ink-950 sm:inline-block">
              {SITE_META.brandName}
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-0.5 lg:flex">
            {NAV_ITEMS.map((item) => {
              const active = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => handleNav(e, item.id)}
                    aria-current={active ? 'page' : undefined}
                    className={`studio-link-underline relative rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                      active ? 'text-electric-700' : 'text-ink-600 hover:text-ink-950'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="studio-nav-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 -z-10 rounded-full bg-electric-50 ring-1 ring-electric-200"
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Resume & mobile trigger */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onDownloadResume}
              className="hidden items-center gap-1.5 rounded-full bg-ink-950 px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-electric-600 sm:inline-flex"
            >
              Resume
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-studio-line bg-studio-surface text-ink-950 lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </motion.nav>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-studio-canvas px-6 pb-10 pt-24 lg:hidden"
          >
            <nav aria-label="Mobile navigation">
              <ul className="divide-y divide-studio-line">
                {NAV_ITEMS.map((item, idx) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => handleNav(e, item.id)}
                      className="flex items-center justify-between py-4 font-display text-2xl font-bold tracking-tight text-ink-950 transition-colors hover:text-electric-600"
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-xs text-ink-400">0{idx + 1}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onDownloadResume();
              }}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink-950 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-electric-600"
            >
              Download Resume
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
