import { MessageCircle } from 'lucide-react';
import { BRAND } from '../data/nexa';

export function WhatsAppFab() {
  return (
    <a
      href={BRAND.whatsappUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with NEXA on WhatsApp"
      className="fixed right-5 bottom-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_14px_30px_rgba(37,211,102,0.42)] transition-all duration-200 hover:scale-110 hover:bg-[#1FB858] sm:right-7 sm:bottom-7"
    >
      <MessageCircle className="h-7 w-7 fill-white/15" />
    </a>
  );
}
