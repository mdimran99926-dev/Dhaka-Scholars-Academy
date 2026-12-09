import { Menu, Phone, X } from 'lucide-react';
import { useState } from 'react';
import { UI_COPY } from '../data/academyData';
import { Language } from '../types/academy';

interface HeaderNavProps {
  lang: Language;
  onToggleLang: (next: Language) => void;
  onNavigateToAdmission: () => void;
}

export function HeaderNav({ lang, onToggleLang, onNavigateToAdmission }: HeaderNavProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const copy = UI_COPY[lang];

  const navItems = [
    { href: '#programs', label: copy.nav.programs },
    { href: '#routine', label: copy.nav.routine },
    { href: '#faculty', label: copy.nav.faculty },
    { href: '#results', label: copy.nav.results },
    { href: '#notices', label: copy.nav.notices },
  ];

  const handleMobileLinkClick = () => {
    setMobileMenuOpen(false);
  };

  const handleMobileEnroll = () => {
    setMobileMenuOpen(false);
    onNavigateToAdmission();
  };

  return (
    <>
      {/* Non-sticky Top Info Bar — preserves mobile sticky height cap */}
      <div className="bg-[#020617] text-slate-300 border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5 text-xs">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <a
              href="tel:+8801711004820"
              className="inline-flex items-center gap-1.5 font-medium text-sky-400 hover:text-sky-300 transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="font-mono tabular-nums">+880 1711-004820</span>
            </a>
            <span className="hidden sm:inline text-slate-600" aria-hidden="true">
              /
            </span>
            <span className="text-slate-300 hidden sm:inline">{copy.topBarCampus}</span>
            <span className="hidden lg:inline text-slate-600" aria-hidden="true">
              ·
            </span>
            <span className="text-slate-300 hidden lg:inline">{copy.topBarAnnouncement}</span>
          </div>

          <div
            className="inline-flex items-center bg-slate-900 border border-slate-700/80 rounded-md p-0.5 ml-auto"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => onToggleLang('bn')}
              className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                lang === 'bn'
                  ? 'bg-sky-500 text-slate-950 font-semibold'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              বাংলা
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                lang === 'en'
                  ? 'bg-sky-500 text-slate-950 font-semibold'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              EN
            </button>
          </div>
        </div>
      </div>

      {/* Sticky 3-Zone Header */}
      <header className="sticky top-0 z-40 bg-[#060D21]/90 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#home"
            className="font-display text-lg sm:text-xl font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400 rounded"
          >
            {copy.brandName}
          </a>

          {/* Zone 2: 5 Single-line Nav Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-300"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative py-1 hover:text-white transition-colors whitespace-nowrap shrink-0 after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-0 after:bg-sky-400 hover:after:w-full after:transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400 rounded"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 Primary Action + Mobile Drawer Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onNavigateToAdmission}
              className="hidden lg:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
            >
              {copy.nav.enroll}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-700 text-slate-200 hover:bg-slate-800 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div
            id="mobile-navigation-drawer"
            className="lg:hidden border-t border-slate-800 bg-[#060D21] px-4 py-4 space-y-2 shadow-lg"
          >
            <nav className="flex flex-col space-y-1" aria-label="Mobile navigation">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleMobileLinkClick}
                  className="px-3 py-2.5 text-sm font-medium text-slate-200 hover:text-white hover:bg-slate-800/70 rounded-lg transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="pt-2 border-t border-slate-800">
              <button
                type="button"
                onClick={handleMobileEnroll}
                className="w-full py-3 px-4 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors cursor-pointer"
              >
                {copy.nav.enroll}
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
