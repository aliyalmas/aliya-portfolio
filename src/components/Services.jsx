import React, { useState } from 'react';
import {
  Globe,
  LayoutTemplate,
  RefreshCw,
  BarChart3,
  MessageCircle,
  Clock,
  Layers,
  RotateCcw,
} from 'lucide-react';
import { CURRENCIES, SERVICES_DATA, getWhatsappLink } from '../data';
import SectionHeader from './SectionHeader';
import { FadeUp, CARD_BASE_CLASSES } from './MotionPrimitives';

const ICON_MAP = {
  Globe,
  LayoutTemplate,
  RefreshCw,
  BarChart3,
};

export default function Services() {
  const [currency, setCurrency] = useState('AED');

  return (
    <section id="services" className="bg-[#FAF6F0] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <FadeUp>
          <SectionHeader
            eyebrow={SERVICES_DATA.eyebrow}
            headingBefore={SERVICES_DATA.headingBefore}
            headingItalic={SERVICES_DATA.headingItalic}
            headingAfter={SERVICES_DATA.headingAfter}
          />
        </FadeUp>

        {/* 4 Service Cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES_DATA.services.map((service, idx) => {
            const Icon = ICON_MAP[service.icon] || Globe;
            return (
              <FadeUp key={service.id} delay={idx * 0.06}>
                <div className={`flex h-full flex-col p-6 ${CARD_BASE_CLASSES}`}>
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F1E9DF] text-[#6B7F5E]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#2E2620]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#6E625A]">
                    {service.description}
                  </p>
                </div>
              </FadeUp>
            );
          })}
        </div>

        {/* Packages Header + Currency Switcher */}
        <FadeUp className="mt-20">
          <div
            id="packages"
            className="flex scroll-mt-24 flex-col items-start justify-between gap-4 sm:flex-row sm:items-center"
          >
            <h3 className="font-serif text-2xl font-semibold text-[#2E2620] sm:text-3xl">
              {SERVICES_DATA.packagesHeading}
            </h3>

            <div
              role="group"
              aria-label="Select currency"
              className="inline-flex flex-wrap items-center gap-1 rounded-full border border-[#E6DCCF] bg-[#F1E9DF]/70 p-1"
            >
              {CURRENCIES.map((curr) => {
                const isSelected = curr.code === currency;
                return (
                  <button
                    key={curr.code}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setCurrency(curr.code)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide transition-colors ${
                      isSelected
                        ? 'bg-[#6B7F5E] text-[#FAF6F0] shadow-xs'
                        : 'text-[#6E625A] hover:text-[#2E2620]'
                    }`}
                  >
                    {curr.label}
                  </button>
                );
              })}
            </div>
          </div>
        </FadeUp>

        {/* 3 Package Cards */}
        <div className="mt-8 grid items-stretch gap-6 lg:grid-cols-3">
          {SERVICES_DATA.packages.map((pkg, idx) => (
            <FadeUp key={pkg.id} delay={idx * 0.08}>
              <div
                className={`relative flex h-full flex-col justify-between rounded-2xl p-7 sm:p-8 transition-all duration-300 hover:-translate-y-1 ${
                  pkg.popular
                    ? 'border-2 border-[#6B7F5E] bg-[#FAF6F0] shadow-[0_14px_34px_-8px_rgba(107,127,94,0.18)]'
                    : 'border border-[#E6DCCF] bg-[#FAF6F0] shadow-[0_4px_20px_-4px_rgba(46,38,32,0.06)] hover:shadow-[0_12px_28px_-6px_rgba(46,38,32,0.1)]'
                }`}
              >
                {pkg.popular && (
                  <span className="absolute -top-3.5 left-7 rounded-full bg-[#6B7F5E] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#FAF6F0]">
                    {SERVICES_DATA.popularBadge}
                  </span>
                )}

                <div>
                  <h4 className="font-serif text-2xl font-semibold text-[#2E2620]">
                    {pkg.name}
                  </h4>
                  <p className="mt-1.5 text-sm text-[#6E625A]">{pkg.bestFor}</p>

                  <div className="mt-5 border-b border-[#E6DCCF] pb-5">
                    <span className="font-serif text-3xl font-semibold text-[#2E2620] sm:text-4xl">
                      {pkg.prices[currency]}
                    </span>
                  </div>

                  {/* Specs */}
                  <dl className="mt-5 space-y-2.5 text-sm">
                    <div className="flex items-center justify-between gap-2">
                      <dt className="inline-flex items-center gap-2 text-[#6E625A]">
                        <Layers className="h-4 w-4 text-[#6B7F5E]" aria-hidden="true" />
                        Pages
                      </dt>
                      <dd className="font-medium text-[#2E2620]">{pkg.pages}</dd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <dt className="inline-flex items-center gap-2 text-[#6E625A]">
                        <Clock className="h-4 w-4 text-[#6B7F5E]" aria-hidden="true" />
                        Delivery
                      </dt>
                      <dd className="font-medium text-[#2E2620]">{pkg.delivery}</dd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <dt className="inline-flex items-center gap-2 text-[#6E625A]">
                        <RotateCcw className="h-4 w-4 text-[#6B7F5E]" aria-hidden="true" />
                        Revisions
                      </dt>
                      <dd className="font-medium text-[#2E2620]">{pkg.revisions}</dd>
                    </div>
                  </dl>

                  {/* Included */}
                  <div className="mt-5 border-t border-[#E6DCCF] pt-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#B86F52]">
                      Included
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#2E2620]">
                      {pkg.included}
                    </p>
                  </div>
                </div>

                <div className="mt-8 pt-2">
                  <a
                    href={getWhatsappLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-colors ${
                      pkg.popular
                        ? 'bg-[#6B7F5E] text-[#FAF6F0] hover:bg-[#586A4D]'
                        : 'border border-[#E6DCCF] bg-[#F1E9DF]/60 text-[#2E2620] hover:border-[#6B7F5E] hover:bg-[#6B7F5E] hover:text-[#FAF6F0]'
                    }`}
                  >
                    {SERVICES_DATA.packageCta}
                  </a>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>

        {/* Add-ons (4 small cards) */}
        <FadeUp className="mt-16">
          <h3 className="font-serif text-xl font-semibold text-[#2E2620] sm:text-2xl">
            {SERVICES_DATA.addonsHeading}
          </h3>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES_DATA.addons.map((addon) => (
              <div
                key={addon.id}
                className={`flex flex-col justify-between p-5 ${CARD_BASE_CLASSES}`}
              >
                <h4 className="font-serif text-base font-semibold leading-snug text-[#2E2620]">
                  {addon.title}
                </h4>
                <p className="mt-3 text-sm font-semibold text-[#B86F52]">
                  {addon.prices[currency]}
                </p>
              </div>
            ))}
          </div>
        </FadeUp>

        {/* Small print & WhatsApp button */}
        <FadeUp className="mt-10 flex flex-col items-start justify-between gap-6 border-t border-[#E6DCCF] pt-8 sm:flex-row sm:items-center">
          <p className="max-w-xl text-xs leading-relaxed text-[#6E625A] sm:text-sm">
            {SERVICES_DATA.smallPrint}
          </p>
          <a
            href={getWhatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#B86F52] px-6 py-3 text-sm font-medium text-[#FAF6F0] transition-colors hover:bg-[#9E5C42]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            {SERVICES_DATA.whatsappCta}
          </a>
        </FadeUp>
      </div>
    </section>
  );
}
