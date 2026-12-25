import { Link, usePageMeta } from '../components/RouterContext';
import { SITE_CONFIG } from '../config/siteConfig';

interface LegalPageProps {
  mode: 'privacy' | 'terms';
}

export function LegalPage({ mode }: LegalPageProps) {
  const isPrivacy = mode === 'privacy';

  usePageMeta(
    isPrivacy ? 'Privacy Policy' : 'Terms and Conditions',
    isPrivacy
      ? 'How NEXAARTH respectfully handles and protects the details you share with us.'
      : 'Simple, clear terms for visiting and communicating with NEXAARTH.'
  );

  return (
    <div className="bg-[#FFFFFF] text-[#1E293B]">
      <section className="relative navy-band bg-tech-grid text-white border-b border-[#172554] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-1/3 w-[420px] h-[240px] rounded-full bg-[#3B82F6]/16 blur-[100px]"
        />
        <div className="relative max-w-[840px] mx-auto px-5 sm:px-8 py-14 sm:py-18">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#22D3EE] mb-2.5">
            Legal Information
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-[-0.02em]">
            {isPrivacy ? 'Privacy Policy' : 'Terms and Conditions'}
          </h1>
          <p className="mt-2.5 text-sm text-[#CBD5E1]">
            {SITE_CONFIG.brandName} · Plain-English summary for visitors and messages
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-[#F1F5F9]">
        <div className="max-w-[840px] mx-auto px-5 sm:px-8 space-y-6 text-[15px] leading-relaxed text-[#1E293B]">
          {isPrivacy ? (
            <>
              <div className="space-y-3 p-6 surface-card rounded-xl">
                <h2 className="font-display text-xl font-bold text-[#0B1120]">
                  1. Information we collect
                </h2>
                <p className="text-[#475569]">
                  When you send us a message through our Contact page, we only collect the details
                  you choose to share: your name, email address, optional phone number, optional
                  organisation name, what you need help with, and your message.
                </p>
              </div>

              <div className="space-y-3 p-6 surface-card rounded-xl">
                <h2 className="font-display text-xl font-bold text-[#0B1120]">
                  2. How we use your details
                </h2>
                <p className="text-[#475569]">
                  In alignment with Indian digital personal data protection principles, we only use
                  your information with your clear permission and strictly to understand your
                  enquiry and reply to you. We never sell, rent, or trade contact details to third
                  parties.
                </p>
              </div>

              <div className="space-y-3 p-6 surface-card rounded-xl">
                <h2 className="font-display text-xl font-bold text-[#0B1120]">
                  3. Keeping your message safe
                </h2>
                <p className="text-[#475569]">
                  Messages submitted through the form are validated and saved securely on our
                  server solely to follow up on our conversation.
                </p>
              </div>

              <div className="space-y-3 p-6 surface-card rounded-xl">
                <h2 className="font-display text-xl font-bold text-[#0B1120]">
                  4. Updating or removing your details
                </h2>
                <p className="text-[#475569]">
                  You may ask to view, correct, or delete your submitted message at any time by
                  emailing{' '}
                  <a
                    href={SITE_CONFIG.contact.emailHref}
                    className="underline text-[#3B82F6] hover:text-[#172554]"
                  >
                    {SITE_CONFIG.contact.emailValue}
                  </a>{' '}
                  with your reference number.
                </p>
              </div>
            </>
          ) : (
            <>
              <div className="space-y-3 p-6 surface-card rounded-xl">
                <h2 className="font-display text-xl font-bold text-[#0B1120]">
                  1. About this website
                </h2>
                <p className="text-[#475569]">
                  This website shares general information about how {SITE_CONFIG.brandName} works
                  with organisations, the practical services we offer, and early-stage tools we are
                  exploring for the future.
                </p>
              </div>

              <div className="space-y-3 p-6 surface-card rounded-xl">
                <h2 className="font-display text-xl font-bold text-[#0B1120]">
                  2. Honest service and product stages
                </h2>
                <p className="text-[#475569]">
                  Services marked as Launching Soon and future tools marked as Exploring, In
                  Development, or Coming Soon represent work in progress rather than finished
                  releases. Actual project scope, timelines, and pricing are always agreed clearly
                  in writing before work starts.
                </p>
              </div>

              <div className="space-y-3 p-6 surface-card rounded-xl">
                <h2 className="font-display text-xl font-bold text-[#0B1120]">
                  3. Content ownership
                </h2>
                <p className="text-[#475569]">
                  All original branding, designs, and guides on this website belong to{' '}
                  {SITE_CONFIG.brandName} and may not be reused commercially without permission.
                </p>
              </div>

              <div className="space-y-3 p-6 surface-card rounded-xl">
                <h2 className="font-display text-xl font-bold text-[#0B1120]">
                  4. Questions
                </h2>
                <p className="text-[#475569]">
                  If anything here is unclear, please write to us anytime via our{' '}
                  <Link
                    to="/contact"
                    className="underline text-[#3B82F6] hover:text-[#172554]"
                  >
                    Contact page
                  </Link>
                  .
                </p>
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
