import type { Metadata } from 'next';
import Link from 'next/link';
import { PublicHeader } from '@/components/public-header';
import { PublicFooter } from '@/components/public-footer';
import { ContactCards } from '@/components/contact-cards';
import { CONTACT } from '@/lib/contact';

export const metadata: Metadata = {
  title: 'Contact — InternPath',
  description: 'How to get in touch with the InternPath team',
};

const linkClass =
  'font-semibold text-primary-700 underline decoration-primary-200 underline-offset-4 hover:decoration-primary-600';

const topics = [
  {
    title: 'Students and mentors',
    body: (
      <>
        Questions about programs, applications or your internship? If you are signed in, the in-app{' '}
        <strong>Reports</strong> feature reaches administrators directly and keeps a record of the reply.
      </>
    ),
  },
  {
    title: 'Colleges and organisations',
    body: <>Want to run internships for your students or offer mentors? Message us with a short description of your programme.</>,
  },
  {
    title: 'Certificate checks',
    body: (
      <>
        Employers can confirm a certificate instantly on the{' '}
        <Link href="/verify" className={linkClass}>
          verification page
        </Link>{' '}
        — no account needed.
      </>
    ),
  },
];

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <PublicHeader />
      <main className="flex-1">
        <div className="mx-auto w-full max-w-4xl px-4 py-12 sm:px-6 lg:py-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-primary-700">Contact</p>
          <h1 className="mt-2 font-serif text-3xl font-bold leading-[1.08] tracking-tight text-ink text-balance sm:text-4xl">
            Get in touch with InternPath
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-body text-pretty">
            Have a question, a suggestion or a partnership idea? Reach us on any of the channels below.{' '}
            {CONTACT.responseTime}
          </p>

          <ContactCards className="mt-10" />

          <div className="mt-14 grid gap-6 sm:grid-cols-3">
            {topics.map((topic) => (
              <section key={topic.title} className="rounded-2xl border border-line bg-surface-subtle/60 p-5">
                <h2 className="text-base font-semibold tracking-tight text-ink">{topic.title}</h2>
                <p className="mt-2 text-[14.5px] leading-relaxed text-body">{topic.body}</p>
              </section>
            ))}
          </div>

          <p className="mt-10 text-sm leading-6 text-secondary">
            Never share your password or verification codes with anyone, including us. Read more{' '}
            <Link href="/about" className={linkClass}>
              about InternPath
            </Link>{' '}
            and the{' '}
            <Link href="/policy" className={linkClass}>
              participation policy
            </Link>
            .
          </p>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
