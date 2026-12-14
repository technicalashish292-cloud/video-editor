import { useState } from 'react';
import { Menu, Send, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface HeaderProps {
  onNavigateContact: () => void;
}

const NAV_LINKS = [
  { href: '#projects', label: 'Work' },
  { href: '#services', label: 'Services' },
  { href: '#process', label: 'How It Works' },
  { href: '#questions', label: 'Questions' },
];

export function Header({ onNavigateContact }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 px-4 pt-4 sm:px-6">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-8 rounded-full border border-stone-300/80 bg-[#f7f5f0]/88 px-5 shadow-[0_8px_30px_rgba(0,0,0,0.05)] backdrop-blur-xl dark:border-white/[0.08] dark:bg-[#0c0c10]/85 dark:shadow-[0_14px_38px_rgba(0,0,0,0.5)] sm:px-6">
        {/* Zone 1: Single-element Brand wordmark */}
        <a
          href="#about"
          className="font-editorial text-lg font-semibold tracking-tight text-stone-950 transition-colors hover:text-amber-700 dark:text-[#f7f5f0] dark:hover:text-amber-400 whitespace-nowrap shrink-0"
        >
          {PROFILE.name}
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600 dark:text-stone-400"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 transition-colors duration-150 hover:text-stone-950 dark:hover:text-[#f7f5f0] whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-amber-500 after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action on desktop, menu toggle on mobile */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onNavigateContact}
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-stone-950 px-5 py-2 text-xs font-semibold text-[#f7f5f0] transition-all duration-150 hover:bg-stone-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f7f5f0] dark:bg-amber-400 dark:text-stone-950 dark:hover:bg-amber-300 dark:focus-visible:ring-offset-[#070709] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Send className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Start a Project</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone-300 text-stone-800 transition-colors hover:bg-stone-200/70 md:hidden dark:border-white/10 dark:text-stone-200 dark:hover:bg-white/10 cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation panel */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="mx-auto mt-2 max-w-6xl rounded-2xl border border-stone-300/80 bg-[#f7f5f0]/95 p-4 shadow-xl backdrop-blur-xl md:hidden dark:border-white/[0.08] dark:bg-[#0c0c10]/95"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-medium text-stone-700 transition-colors hover:bg-stone-200/60 hover:text-stone-950 dark:text-stone-300 dark:hover:bg-white/[0.06] dark:hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigateContact();
              }}
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-stone-950 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-stone-800 dark:bg-amber-400 dark:text-stone-950 dark:hover:bg-amber-300 cursor-pointer"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Start a Project</span>
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
