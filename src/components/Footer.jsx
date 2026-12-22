import React from 'react';
import { Linkedin, Github } from 'lucide-react';
import { FOOTER_DATA, SITE_INFO } from '../data';

export default function Footer() {
  return (
    <footer className="bg-[#3D4535] text-[#FAF6F0]">
      <div className="mx-auto max-w-[1200px] px-5 py-12 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-[#FAF6F0]/15 pb-8 md:flex-row md:items-center">
          <p className="font-serif text-lg font-semibold sm:text-xl">
            {FOOTER_DATA.brandLine}
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <nav aria-label="Footer navigation" className="flex flex-wrap gap-5 text-sm text-[#FAF6F0]/85">
              {SITE_INFO.navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="transition-colors hover:text-[#FAF6F0]"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <a
                href={SITE_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Aliya Almas on LinkedIn"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#FAF6F0]/25 text-[#FAF6F0]/90 transition-colors hover:border-[#FAF6F0] hover:text-[#FAF6F0]"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={SITE_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Aliya Almas on GitHub"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#FAF6F0]/25 text-[#FAF6F0]/90 transition-colors hover:border-[#FAF6F0] hover:text-[#FAF6F0]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <p className="pt-6 text-xs text-[#FAF6F0]/75">{FOOTER_DATA.copyright}</p>
      </div>
    </footer>
  );
}
