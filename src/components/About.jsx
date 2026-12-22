import React from 'react';
import {
  Smartphone,
  Zap,
  MessageCircle,
  Download,
  Linkedin,
} from 'lucide-react';
import { ABOUT_DATA, SITE_INFO } from '../data';
import SectionHeader from './SectionHeader';
import { FadeUp, CARD_BASE_CLASSES } from './MotionPrimitives';

const VALUE_ICONS = {
  Smartphone,
  Zap,
  MessageCircle,
};

export default function About() {
  return (
    <section id="about" className="bg-[#FAF6F0] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left: Bio & Buttons */}
          <div className="lg:col-span-6">
            <FadeUp>
              <SectionHeader
                eyebrow={ABOUT_DATA.eyebrow}
                headingBefore={ABOUT_DATA.headingBefore}
                headingItalic={ABOUT_DATA.headingItalic}
                headingAfter={ABOUT_DATA.headingAfter}
              />
              <p className="mt-6 text-base leading-relaxed text-[#6E625A] sm:text-lg">
                {ABOUT_DATA.bio}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={SITE_INFO.cvUrl}
                  download
                  className="inline-flex items-center gap-2 rounded-full bg-[#6B7F5E] px-6 py-3 text-sm font-medium text-[#FAF6F0] transition-colors hover:bg-[#586A4D]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  {ABOUT_DATA.cvLabel}
                </a>
                <a
                  href={SITE_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#E6DCCF] bg-[#FAF6F0] px-6 py-3 text-sm font-medium text-[#2E2620] transition-colors hover:border-[#6B7F5E] hover:text-[#6B7F5E]"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  {ABOUT_DATA.linkedinLabel}
                </a>
              </div>
            </FadeUp>
          </div>

          {/* Right: 3 Value Points */}
          <div className="space-y-4 lg:col-span-6">
            {ABOUT_DATA.values.map((val, idx) => {
              const Icon = VALUE_ICONS[val.icon] || Smartphone;
              return (
                <FadeUp key={val.title} delay={idx * 0.08}>
                  <div className={`flex items-start gap-4 p-5 sm:p-6 ${CARD_BASE_CLASSES}`}>
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F1E9DF] text-[#B86F52]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-[#2E2620]">
                        {val.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#6E625A]">
                        {val.description}
                      </p>
                    </div>
                  </div>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
