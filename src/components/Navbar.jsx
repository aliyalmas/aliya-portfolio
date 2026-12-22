import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE_INFO } from '../data';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E6DCCF]/80 bg-[#FAF6F0]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-5 py-3.5 sm:px-8">
        <a
          href="#"
          className="group flex flex-col leading-none transition-colors"
        >
          <span className="font-serif text-xl font-semibold tracking-tight text-[#2E2620] group-hover:text-[#6B7F5E]">
            {SITE_INFO.name}
          </span>
          <span className="mt-1 text-[11px] font-medium uppercase tracking-[0.14em] text-[#6E625A]">
            {SITE_INFO.role}
          </span>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {SITE_INFO.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#6E625A] transition-colors hover:text-[#2E2620]"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-full bg-[#6B7F5E] px-5 py-2.5 text-sm font-medium text-[#FAF6F0] transition-colors hover:bg-[#586A4D]"
          >
            {SITE_INFO.navCta}
          </a>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-menu"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E6DCCF] bg-[#FAF6F0] text-[#2E2620] transition-colors hover:bg-[#F1E9DF] md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="border-t border-[#E6DCCF] bg-[#FAF6F0] px-5 pb-6 pt-4 md:hidden"
        >
          <ul className="flex flex-col gap-2">
            {SITE_INFO.navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-xl px-3 py-2.5 text-base font-medium text-[#2E2620] transition-colors hover:bg-[#F1E9DF]"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="block w-full rounded-full bg-[#6B7F5E] px-5 py-3 text-center text-sm font-medium text-[#FAF6F0] transition-colors hover:bg-[#586A4D]"
              >
                {SITE_INFO.navCta}
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
