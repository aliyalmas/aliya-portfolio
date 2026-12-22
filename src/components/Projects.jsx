import React, { useState } from 'react';
import {
  ExternalLink,
  Github,
  CheckSquare,
  Sparkles,
  BarChart3,
  Folder,
} from 'lucide-react';
import { PROJECTS_DATA } from '../data';
import SectionHeader from './SectionHeader';
import { FadeUp, CARD_BASE_CLASSES } from './MotionPrimitives';

const PLACEHOLDER_ICONS = {
  CheckSquare,
  Sparkles,
  BarChart3,
};

function ProjectImage({ src, alt, iconName }) {
  const [error, setError] = useState(false);

  if (error || !src) {
    const Icon = PLACEHOLDER_ICONS[iconName] || Folder;
    return (
      <div className="flex aspect-[16/10] w-full items-center justify-center bg-[#D9E0CF]">
        <Icon className="h-11 w-11 text-[#6B7F5E]" strokeWidth={1.6} aria-hidden="true" />
      </div>
    );
  }

  return (
    <div className="aspect-[16/10] w-full overflow-hidden bg-[#FAF6F0]">
      <img
        src={src}
        alt={alt}
        width="640"
        height="400"
        loading="lazy"
        decoding="async"
        onError={() => setError(true)}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
      />
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="bg-[#F1E9DF] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <FadeUp>
          <SectionHeader
            eyebrow={PROJECTS_DATA.eyebrow}
            headingBefore={PROJECTS_DATA.headingBefore}
            headingItalic={PROJECTS_DATA.headingItalic}
            headingAfter={PROJECTS_DATA.headingAfter}
            subtitle={PROJECTS_DATA.subtitle}
          />
        </FadeUp>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS_DATA.items.map((project, idx) => {
            const hasLive = Boolean(project.liveUrl && project.liveUrl.trim());
            const hasCode = Boolean(project.codeUrl && project.codeUrl.trim());

            return (
              <FadeUp key={project.id} delay={idx * 0.08}>
                <article className={`group flex h-full flex-col overflow-hidden ${CARD_BASE_CLASSES}`}>
                  <div className="border-b border-[#E6DCCF]">
                    <ProjectImage
                      src={project.image}
                      alt={project.imageAlt}
                      iconName={project.placeholderIcon}
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <h3 className="font-serif text-2xl font-semibold text-[#2E2620]">
                        {project.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#6E625A] sm:text-base">
                        {project.description}
                      </p>

                      {project.tags?.length > 0 && (
                        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies used">
                          {project.tags.map((tag) => (
                            <li
                              key={tag}
                              className="rounded-full border border-[#E6DCCF] bg-[#F1E9DF]/60 px-3 py-1 text-xs font-medium text-[#6E625A]"
                            >
                              {tag}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    {(hasLive || hasCode) && (
                      <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
                        {hasLive && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full bg-[#6B7F5E] px-5 py-2.5 text-sm font-medium text-[#FAF6F0] transition-colors hover:bg-[#586A4D]"
                          >
                            {PROJECTS_DATA.liveDemoLabel}
                            <ExternalLink className="h-4 w-4" aria-hidden="true" />
                          </a>
                        )}
                        {hasCode && (
                          <a
                            href={project.codeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full border border-[#E6DCCF] bg-[#FAF6F0] px-5 py-2.5 text-sm font-medium text-[#2E2620] transition-colors hover:border-[#6B7F5E] hover:text-[#6B7F5E]"
                          >
                            <Github className="h-4 w-4" aria-hidden="true" />
                            {PROJECTS_DATA.codeLabel}
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
