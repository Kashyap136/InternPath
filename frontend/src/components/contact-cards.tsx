import { ChatBubbleIcon, CodeBracketIcon, ExternalLinkIcon, LinkIcon, MailIcon, PhoneIcon } from '@/components/icons';
import { CONTACT, telHref } from '@/lib/contact';

interface Card {
  key: string;
  label: string;
  value: string;
  href: string;
  external: boolean;
  Icon: (props: { className?: string }) => React.ReactElement;
}

/** Contact cards built from lib/contact.ts; values left empty are not shown. */
export function contactCards(): Card[] {
  const cards: Card[] = [];
  if (CONTACT.email) {
    cards.push({ key: 'email', label: 'Email', value: CONTACT.email, href: `mailto:${CONTACT.email}`, external: false, Icon: MailIcon });
  }
  if (CONTACT.phone) {
    cards.push({ key: 'phone', label: 'Phone', value: CONTACT.phone, href: telHref(CONTACT.phone), external: false, Icon: PhoneIcon });
  }
  if (CONTACT.whatsapp) {
    cards.push({
      key: 'whatsapp',
      label: 'WhatsApp',
      // Show the nicely spaced phone number when WhatsApp uses the same number.
      value: CONTACT.phone.replace(/\D/g, '') === CONTACT.whatsapp ? CONTACT.phone : `+${CONTACT.whatsapp}`,
      href: `https://wa.me/${CONTACT.whatsapp}`,
      external: true,
      Icon: ChatBubbleIcon,
    });
  }
  for (const link of CONTACT.links) {
    cards.push({
      key: link.href,
      label: link.label,
      value: link.display,
      href: link.href,
      external: true,
      Icon: link.kind === 'github' ? CodeBracketIcon : LinkIcon,
    });
  }
  return cards;
}

export function ContactCards({ className = '' }: { className?: string }) {
  const cards = contactCards();
  return (
    <ul className={`grid gap-4 sm:grid-cols-2 ${className}`}>
      {cards.map(({ key, label, value, href, external, Icon }) => (
        <li key={key}>
          <a
            href={href}
            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="group flex h-full items-center gap-4 rounded-2xl border border-line bg-white p-5 shadow-card transition-shadow hover:shadow-panel focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary-500"
          >
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-700 ring-1 ring-primary-100">
              <Icon className="h-5 w-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-secondary">{label}</span>
              <span className="mt-0.5 block truncate text-[15px] font-semibold text-ink group-hover:text-primary-700">{value}</span>
            </span>
            {external && <ExternalLinkIcon className="h-4 w-4 shrink-0 text-secondary" />}
          </a>
        </li>
      ))}
    </ul>
  );
}
