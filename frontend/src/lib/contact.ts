// Public contact details shown on /contact and in the landing-page "Contact"
// section. Edit the values here only — every contact surface reads this file.
// Leave a value as an empty string to hide that card.

export interface ContactLink {
  label: string;
  href: string;
  /** Short text shown under the label (for example the handle or repo name). */
  display: string;
  kind: 'github' | 'link';
}

export const CONTACT = {
  /** Public contact email, e.g. 'hello@example.com'. */
  email: 'kashyaphimanshu136@gmail.com',
  /** Phone number as it should be displayed, e.g. '+91 98765 43210'. */
  phone: '+91 93681 03801',
  /** WhatsApp number in international format, digits only, e.g. '919876543210'. */
  whatsapp: '919368103801',
  /** Typical reply time shown on the contact page. */
  responseTime: 'We usually reply within two working days.',
  links: [
    {
      label: 'GitHub',
      href: 'https://github.com/Kashyap136/InternPath',
      display: 'Kashyap136/InternPath',
      kind: 'github',
    },
  ] as ContactLink[],
};

/** `tel:` href from a display number ('+91 98765 43210' -> 'tel:+919876543210'). */
export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, '')}`;
}
