import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import { Mail, MessageCircle, MapPin, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { SERVICE_ID, TEMPLATE_ID, PUBLIC_KEY } from '../config';
import { CONTACT_DATA, SITE_INFO, getWhatsappLink } from '../data';
import SectionHeader from './SectionHeader';
import { FadeUp, CARD_BASE_CLASSES } from './MotionPrimitives';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    whatsapp: '',
    message: '',
  });
  const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'success' | 'error'
  const [feedback, setFeedback] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    setFeedback('');

    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          name: formData.name,
          email: formData.email,
          whatsapp: formData.whatsapp || '',
          message: formData.message,
        },
        { publicKey: PUBLIC_KEY }
      );
      setStatus('success');
      setFeedback("Thank you! I'll get back to you soon.");
      setFormData({ name: '', email: '', whatsapp: '', message: '' });
    } catch (error) {
      console.error(error);
      setStatus('error');
      setFeedback('Something went wrong. Please message me on WhatsApp instead.');
    }
  };

  const inputClasses =
    'mt-1.5 w-full rounded-xl border border-[#E6DCCF] bg-[#FAF6F0] px-4 py-3 text-sm text-[#2E2620] placeholder:text-[#6E625A]/70 transition-colors focus:border-[#6B7F5E] focus:outline-none';

  return (
    <section id="contact" className="bg-[#FAF6F0] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <FadeUp>
          <SectionHeader
            eyebrow={CONTACT_DATA.eyebrow}
            headingBefore={CONTACT_DATA.headingBefore}
            headingItalic={CONTACT_DATA.headingItalic}
            headingAfter={CONTACT_DATA.headingAfter}
            subtitle={CONTACT_DATA.subtitle}
          />
        </FadeUp>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Contact Form */}
          <FadeUp className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className={`p-6 sm:p-8 ${CARD_BASE_CLASSES} hover:translate-y-0`}
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-[#2E2620]">
                    {CONTACT_DATA.form.nameLabel} <span className="text-[#B86F52]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={CONTACT_DATA.form.namePlaceholder}
                    className={inputClasses}
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-[#2E2620]">
                    {CONTACT_DATA.form.emailLabel} <span className="text-[#B86F52]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder={CONTACT_DATA.form.emailPlaceholder}
                    className={inputClasses}
                  />
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-whatsapp" className="block text-sm font-medium text-[#2E2620]">
                  {CONTACT_DATA.form.whatsappLabel}
                </label>
                <input
                  id="contact-whatsapp"
                  name="whatsapp"
                  type="tel"
                  autoComplete="tel"
                  value={formData.whatsapp}
                  onChange={handleChange}
                  placeholder={CONTACT_DATA.form.whatsappPlaceholder}
                  className={inputClasses}
                />
              </div>

              <div className="mt-5">
                <label htmlFor="contact-message" className="block text-sm font-medium text-[#2E2620]">
                  {CONTACT_DATA.form.messageLabel} <span className="text-[#B86F52]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder={CONTACT_DATA.form.messagePlaceholder}
                  className={inputClasses}
                />
              </div>

              {feedback && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`mt-5 flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm ${
                    status === 'success'
                      ? 'border-[#6B7F5E]/40 bg-[#6B7F5E]/10 text-[#2E2620]'
                      : 'border-[#B86F52]/40 bg-[#B86F52]/10 text-[#2E2620]'
                  }`}
                >
                  {status === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#6B7F5E]" aria-hidden="true" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#B86F52]" aria-hidden="true" />
                  )}
                  <span>{feedback}</span>
                </div>
              )}

              <div className="mt-6">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#6B7F5E] px-7 py-3.5 text-sm font-medium text-[#FAF6F0] transition-colors hover:bg-[#586A4D] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  {status === 'sending'
                    ? CONTACT_DATA.form.sendingLabel
                    : CONTACT_DATA.form.submitLabel}
                </button>
              </div>
            </form>
          </FadeUp>

          {/* Direct Contact Info */}
          <FadeUp delay={0.1} className="lg:col-span-5">
            <div className={`flex h-full flex-col justify-between p-6 sm:p-8 ${CARD_BASE_CLASSES} hover:translate-y-0`}>
              <div>
                <h3 className="font-serif text-2xl font-semibold text-[#2E2620]">
                  {CONTACT_DATA.infoHeading}
                </h3>

                <div className="mt-6 space-y-5">
                  <a
                    href={`mailto:${SITE_INFO.email}`}
                    className="flex items-start gap-4 rounded-xl border border-[#E6DCCF] bg-[#F1E9DF]/40 p-4 transition-colors hover:border-[#6B7F5E]"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FAF6F0] text-[#6B7F5E]">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#B86F52]">
                        {CONTACT_DATA.emailLabel}
                      </p>
                      <p className="mt-0.5 truncate text-sm font-medium text-[#2E2620] sm:text-base">
                        {SITE_INFO.email}
                      </p>
                    </div>
                  </a>

                  <a
                    href={getWhatsappLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 rounded-xl border border-[#E6DCCF] bg-[#F1E9DF]/40 p-4 transition-colors hover:border-[#6B7F5E]"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FAF6F0] text-[#6B7F5E]">
                      <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#B86F52]">
                        {CONTACT_DATA.whatsappLabel}
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-[#2E2620] sm:text-base">
                        {SITE_INFO.whatsappNumber}
                      </p>
                    </div>
                  </a>

                  <div className="flex items-start gap-4 rounded-xl border border-[#E6DCCF] bg-[#F1E9DF]/40 p-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FAF6F0] text-[#6B7F5E]">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#B86F52]">
                        {CONTACT_DATA.locationLabel}
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-[#2E2620] sm:text-base">
                        {SITE_INFO.location}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
