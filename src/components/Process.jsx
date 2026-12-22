import React from 'react';
import { PROCESS_DATA } from '../data';
import SectionHeader from './SectionHeader';
import { FadeUp } from './MotionPrimitives';

export default function Process() {
  return (
    <section id="process" className="bg-[#F1E9DF] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <FadeUp>
          <SectionHeader
            eyebrow={PROCESS_DATA.eyebrow}
            headingBefore={PROCESS_DATA.headingBefore}
            headingItalic={PROCESS_DATA.headingItalic}
            headingAfter={PROCESS_DATA.headingAfter}
            subtitle={PROCESS_DATA.subtitle}
          />
        </FadeUp>

        {/* 4 numbered steps: horizontal line on md+, vertical line on mobile */}
        <div className="relative mt-14">
          {/* Desktop horizontal connecting line */}
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-6 hidden h-px bg-[#E6DCCF] md:block"
          />
          {/* Mobile vertical connecting line */}
          <div
            aria-hidden="true"
            className="absolute bottom-6 left-6 top-6 w-px bg-[#E6DCCF] md:hidden"
          />

          <ol className="grid gap-10 md:grid-cols-4 md:gap-8">
            {PROCESS_DATA.steps.map((step, idx) => (
              <FadeUp key={step.number} delay={idx * 0.08}>
                <li className="relative flex items-start gap-5 md:block">
                  <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#E6DCCF] bg-[#FAF6F0] font-serif text-base font-semibold text-[#6B7F5E] shadow-xs">
                    {step.number}
                  </div>
                  <div className="md:mt-6">
                    <h3 className="font-serif text-xl font-semibold text-[#2E2620]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#6E625A]">
                      {step.description}
                    </p>
                  </div>
                </li>
              </FadeUp>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
