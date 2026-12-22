import React from 'react';

export default function SectionHeader({
  eyebrow,
  headingBefore,
  headingItalic,
  headingAfter,
  subtitle,
  align = 'left',
}) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-2xl ${alignment}`}>
      {eyebrow && (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#B86F52]">
          {eyebrow}
        </p>
      )}
      <h2 className="font-serif text-3xl font-semibold leading-tight tracking-tight text-[#2E2620] sm:text-4xl lg:text-[2.65rem]">
        {headingBefore}
        <span className="italic font-medium text-[#6B7F5E]">{headingItalic}</span>
        {headingAfter}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-[#6E625A] sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
