import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { PROFILE } from '../data/resumeData';

interface NavbarProps {
  onOpenCv: () => void;
}

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#education', label: 'Education' },
  { href: '#capstone', label: 'Capstone' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar({ onOpenCv }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-[#DCE3DF] bg-[#F6F8F7]/95 backdrop-blur-sm dark:border-[#233540] dark:bg-[#0C1419]/95">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#about"
          className="font-display text-lg font-semibold tracking-tight text-[#112028] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B6E6E] dark:text-[#EDF2F4] dark:focus-visible:outline-[#4FD1C5]"
        >
          {PROFILE.shortName}
        </a>

        {/* Zone 2: Concise single-line nav links (desktop) */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#4E6069] hover:text-[#112028] hover:underline underline-offset-4 decoration-[#0B6E6E] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B6E6E] dark:text-[#9CB0B9] dark:hover:text-[#EDF2F4] dark:decoration-[#4FD1C5]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCv}
            className="inline-flex min-h-10 items-center justify-center rounded-lg bg-[#0B6E6E] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#085757] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B6E6E] dark:bg-[#4FD1C5] dark:text-[#0C1419] dark:hover:bg-[#3BB9AE] cursor-pointer"
          >
            View CV
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#DCE3DF] bg-white text-[#112028] transition-colors duration-150 hover:bg-[#EDF2F0] md:hidden dark:border-[#233540] dark:bg-[#131F26] dark:text-[#EDF2F4] dark:hover:bg-[#1B2B34] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile Navigation"
          className="border-t border-[#DCE3DF] bg-white px-5 py-4 md:hidden dark:border-[#233540] dark:bg-[#131F26]"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-11 items-center rounded-lg px-3 text-base font-medium text-[#112028] transition-colors hover:bg-[#F6F8F7] dark:text-[#EDF2F4] dark:hover:bg-[#1B2B34]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
