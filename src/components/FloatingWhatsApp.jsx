import React from 'react';
import { MessageCircle } from 'lucide-react';
import { getWhatsappLink } from '../data';

export default function FloatingWhatsApp() {
  return (
    <a
      href={getWhatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Aliya on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#6B7F5E] px-4 py-3 text-sm font-medium text-[#FAF6F0] shadow-[0_10px_25px_-5px_rgba(46,38,32,0.3)] transition-all hover:-translate-y-0.5 hover:bg-[#586A4D] sm:px-5"
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
