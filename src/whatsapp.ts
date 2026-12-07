import { whatsappMessage, whatsappNumber } from './content';
import { publicOrigin } from './site-mode';

// One place that decides what every WhatsApp button does:
//  - number set      → open a WhatsApp chat with the message pre-filled
//  - no number, demo → open the "WhatsApp preview" dialog (see SiteLayout)
//  - no number, live → fall back to the callback form
const live = Boolean(whatsappNumber);
const preview = !live && !publicOrigin;

export const whatsapp = {
  live,
  preview,
  href: live ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}` : '/book/',
  label: live ? 'Chat with MK Dental on WhatsApp (opens WhatsApp)'
    : preview ? 'Preview a WhatsApp chat with MK Dental'
    : 'Request a callback from MK Dental',
  attrs: (live ? { target: '_blank', rel: 'noopener' } : preview ? { 'data-wa-preview': '' } : {}) as Record<string, string>,
};

const escape = (v: string) => v.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
// The same link as raw HTML attributes, for the hero markup that is inserted as a string.
export const whatsappLinkHtml = [
  `href="${escape(whatsapp.href)}"`,
  `aria-label="${escape(whatsapp.label)}"`,
  ...Object.entries(whatsapp.attrs).map(([k, v]) => (v ? `${k}="${escape(v)}"` : k)),
].join(' ');
