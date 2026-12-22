import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { CLIENT_WORK_DATA } from '../data';
import SectionHeader from './SectionHeader';
import { FadeUp, CARD_BASE_CLASSES } from './MotionPrimitives';

function WorkImage({ src, alt, title }) {
  const [error, setError] = useState(false);

  if (error || !src) {
    return (
      <div className="flex aspect-[16/10] w-full items-center justify-center bg-[#FAF6F0] px-6 text-center">
        <div>
          <p className="font-serif text-xl italic text-[#6B7F5E]">{title}</p>
          <p className="mt-1 text-xs text-[#6E625A]">Screenshot: {src}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="aspect-[16/10] w-full overflow-hidden bg-[#FAF6F0]">
      <img
        src={src}
        alt={alt}
        width="800"
        height="500"
        loading="lazy"
        decoding="async"
        onError={() => setError(true)}
        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
      />
    </div>
  );
}

export default function ClientWork() {
  return (
    <section id="work" className="bg-[#F1E9DF] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <FadeUp>
          <SectionHeader
            eyebrow={CLIENT_WORK_DATA.eyebrow}
            headingBefore={CLIENT_WORK_DATA.headingBefore}
            headingItalic={CLIENT_WORK_DATA.headingItalic}
            headingAfter={CLIENT_WORK_DATA.headingAfter}
            subtitle={CLIENT_WORK_DATA.subtitle}
          />
        </FadeUp>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {CLIENT_WORK_DATA.items.map((item, idx) => (
            <FadeUp key={item.id} delay={idx * 0.1}>
              <article className={`group flex h-full flex-col overflow-hidden ${CARD_BASE_CLASSES}`}>
                <div className="border-b border-[#E6DCCF]">
                  <WorkImage src={item.image} alt={item.imageAlt} title={item.title} />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#B86F52]">
                      {item.category}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl font-semibold text-[#2E2620]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#6E625A] sm:text-base">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-2">
                    {item.url ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#6B7F5E] px-5 py-2.5 text-sm font-medium text-[#FAF6F0] transition-colors hover:bg-[#586A4D]"
                      >
                        {CLIENT_WORK_DATA.visitLabel}
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : (
                      <span
                        title="Add live URL in src/data.js"
                        className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-[#E6DCCF] bg-[#F1E9DF]/60 px-5 py-2.5 text-sm font-medium text-[#6E625A]"
                      >
                        {CLIENT_WORK_DATA.visitLabel}
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </span>
                    )}
                  </div>
                </div>
              </article>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
