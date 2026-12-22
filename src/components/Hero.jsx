import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { HERO_DATA, SITE_INFO } from '../data';
import { FadeUp } from './MotionPrimitives';

export default function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="overflow-hidden bg-[#FAF6F0] py-16 sm:py-24 lg:py-28">
      <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left: Text */}
        <div className="lg:col-span-7">
          <FadeUp>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#B86F52]">
              {HERO_DATA.eyebrow}
            </p>
            <h1 className="font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-[#2E2620] sm:text-5xl lg:text-[3.35rem]">
              {HERO_DATA.headingBefore}
              <span className="italic font-medium text-[#6B7F5E]">
                {HERO_DATA.headingItalic}
              </span>
              {HERO_DATA.headingAfter}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#6E625A] sm:text-lg">
              {HERO_DATA.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={HERO_DATA.primaryCtaHref}
                className="inline-flex items-center gap-2 rounded-full bg-[#6B7F5E] px-7 py-3.5 text-sm font-medium text-[#FAF6F0] shadow-sm transition-all hover:bg-[#586A4D]"
              >
                {HERO_DATA.primaryCta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={HERO_DATA.secondaryCtaHref}
                className="inline-flex items-center justify-center rounded-full border border-[#E6DCCF] bg-[#FAF6F0] px-7 py-3.5 text-sm font-medium text-[#2E2620] transition-colors hover:border-[#B86F52] hover:text-[#B86F52]"
              >
                {HERO_DATA.secondaryCta}
              </a>
            </div>

            <p className="mt-5 inline-flex items-center gap-2 text-sm text-[#6E625A]">
              <span
                className="h-2.5 w-2.5 rounded-full bg-[#4F8A5B]"
                aria-hidden="true"
              />
              <span>{HERO_DATA.availability}</span>
            </p>
          </FadeUp>
        </div>

        {/* Right: Arch-framed photo with soft sage blob & thin decorative leaf line */}
        <div className="lg:col-span-5">
          <FadeUp delay={0.12} className="relative mx-auto max-w-[320px] sm:max-w-[360px]">
            {/* Soft sage blob behind frame */}
            <div
              aria-hidden="true"
              className="absolute -inset-4 -z-0 translate-x-3 translate-y-3 rounded-t-[200px] rounded-b-[48px] bg-[#6B7F5E]/15 blur-[1px]"
            />

            {/* Thin decorative leaf line SVG */}
            <svg
              aria-hidden="true"
              viewBox="0 0 120 140"
              fill="none"
              className="pointer-events-none absolute -bottom-6 -left-8 z-20 h-28 w-24 text-[#6B7F5E]"
            >
              <path
                d="M16 128 C 28 96, 48 62, 92 22"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              <path
                d="M42 86 C 24 80, 18 64, 34 54 C 46 64, 48 76, 42 86 Z"
                stroke="currentColor"
                strokeWidth="1.3"
                fill="#FAF6F0"
                fillOpacity="0.6"
              />
              <path
                d="M64 56 C 82 58, 92 46, 82 32 C 68 36, 62 46, 64 56 Z"
                stroke="currentColor"
                strokeWidth="1.3"
                fill="#FAF6F0"
                fillOpacity="0.6"
              />
            </svg>

            {/* Arch frame */}
            <div className="relative z-10 overflow-hidden rounded-t-[200px] rounded-b-2xl border border-[#E6DCCF] bg-[#F1E9DF] shadow-[0_14px_34px_-10px_rgba(46,38,32,0.12)] aspect-[4/5]">
              {!imgError ? (
                <img
                  src={HERO_DATA.image}
                  alt={HERO_DATA.imageAlt}
                  width="360"
                  height="450"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-[#F1E9DF] px-6 text-center">
                  <span className="font-serif text-5xl italic text-[#6B7F5E]">
                    {SITE_INFO.initials}
                  </span>
                  <span className="mt-3 text-xs uppercase tracking-widest text-[#6E625A]">
                    Add public/aliya.jpg
                  </span>
                </div>
              )}
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
