import type { Metadata } from 'next';
import Link from 'next/link';
import { Card } from '@/components/Card';
import { CtaBand } from '@/components/CtaBand';
import { IconList } from '@/components/IconList';
import { PageHero } from '@/components/PageHero';
import { PageSection } from '@/components/PageSection';
import { SectionEyebrow } from '@/components/SectionEyebrow';

export const metadata: Metadata = {
  title: 'Pricing',
  description:
    'Simple, transparent pricing for TrustedOps offshore team management. One flat fee covers employment contracts, payroll, HR admin and operational support. No hidden costs.',
};

const included = [
  'Employment contracts & compliance',
  'Philippine payroll processing',
  'HR administration',
  'Day-one readiness & onboarding support',
  'Ongoing operational support',
  "Free replacement if you're not happy with your Specialist",
];

// Small uppercase label used inside pricing cards
const cardLabel = 'text-[11px] font-bold tracking-widest uppercase text-brand-navy/60';

export default function PricingPage() {
  return (
    <>
      <PageHero
        kicker={<SectionEyebrow>Pricing</SectionEyebrow>}
        title="Simple, transparent pricing"
        image={{
          src: '/brand/calculator-desk.jpg',
          alt: 'Person using a calculator at a desk',
          position: 'right 65%',
        }}
      >
        <p className="mt-5 text-base leading-relaxed text-brand-navy/70">
          One flat fee covers employment contracts, payroll, HR admin and operational support. No hidden costs.
        </p>
      </PageHero>

      {/* ── Management fee ────────────────────────────────────────────────── */}
      <PageSection
        tone="grey"
        intro="Priced per team member, billed quarterly. Annual upfront available at a 10% discount."
      >
        {/* Featured tier: 1–2 staff */}
        <Card className="border-brand-teal p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2.5">
                <div className="text-[11px] font-bold tracking-widest uppercase text-brand-tealText">Standard</div>
                <span className="rounded-full bg-brand-teal px-3 py-0.5 text-[10px] font-bold tracking-wide uppercase text-white">
                  Most popular
                </span>
              </div>
              <div className="mt-1 text-xl font-bold text-brand-navy">1–2 staff</div>
              <div className="mt-4">
                <span className="text-4xl font-bold tracking-tight text-brand-navy">$2,500</span>
                <span className="ml-2 text-sm text-brand-navy/60">/ quarter per person</span>
              </div>
              <div className="mt-1.5 text-xs text-brand-navy/60">~$833/mo · $10,000/yr per person</div>
            </div>
            <div className="rounded-2xl border border-black/10 bg-slate-50 px-5 py-4 text-sm">
              <div className={cardLabel}>Annual plan</div>
              <div className="mt-1 font-semibold text-brand-navy">
                $9,000/yr per person <span className="font-normal text-brand-navy/60">(save 10%)</span>
              </div>
            </div>
          </div>

          <div className="mt-6 border-t border-black/10 pt-6">
            <div className={cardLabel}>Included in all plans</div>
            <IconList items={included} marker="check" className="grid gap-x-6 space-y-0 gap-y-2 sm:grid-cols-2" />
          </div>
        </Card>
      </PageSection>

      {/* ── Scaling tiers ───────────────────────────────────────────────────── */}
      <PageSection eyebrow="Scaling quickly?" title="Multi-staff rates apply as your team grows">
        <div className="grid gap-5 md:grid-cols-2">
          {/* Team: 3–4 */}
          <Card className="flex flex-col">
            <div className={cardLabel}>Team</div>
            <div className="mt-1 text-lg font-bold text-brand-navy">3–4 staff</div>
            <div className="mt-4">
              <span className="text-3xl font-bold tracking-tight text-brand-navy">$2,250</span>
              <span className="ml-1.5 text-sm text-brand-navy/60">/ quarter per person</span>
            </div>
            <div className="mt-1.5 text-xs text-brand-navy/60">~$750/mo · $9,000/yr per person</div>
            <div className="mt-1 text-[11px] font-semibold text-brand-tealText">10% multi-staff discount</div>
            <div className="my-4 border-t border-black/10" />
            <div className={cardLabel}>Annual plan</div>
            <div className="mt-1 text-sm font-semibold text-brand-navy">
              $8,100/yr per person <span className="font-normal text-brand-navy/60">(save 10%)</span>
            </div>
          </Card>

          {/* Volume: 5+ */}
          <Card className="flex flex-col">
            <div className={cardLabel}>Volume</div>
            <div className="mt-1 text-lg font-bold text-brand-navy">5+ staff</div>
            <div className="mt-4 text-3xl font-bold tracking-tight text-brand-navy">Let&apos;s talk</div>
            <p className="mt-2 flex-1 text-sm text-brand-navy/70">Bundled pricing based on your team size and needs.</p>
            <div className="my-4 border-t border-black/10" />
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-brand-teal px-6 py-2.5 text-sm font-semibold text-white hover:opacity-95"
            >
              Contact us
            </Link>
          </Card>
        </div>
      </PageSection>

      {/* ── Recruitment ─────────────────────────────────────────────────────── */}
      <PageSection tone="grey" eyebrow="Recruitment" title="Finding the right person">
        <Card className="lg:grid lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-10">
          <div>
            <span className="inline-flex w-fit rounded-full bg-brand-teal/10 px-3 py-1 text-[11px] font-semibold text-brand-navy">
              Included
            </span>
            <h3 className="mt-4 text-lg font-bold text-brand-navy">Recruitment is included</h3>
            <p className="mt-2 text-sm leading-relaxed text-brand-navy/70">
              We find, screen and shortlist candidates for your role. You interview them and approve who&apos;s assigned
              to your account. There&apos;s no recruitment fee on top of your monthly price, and you&apos;ll usually meet
              candidates within about 2 weeks.
            </p>
          </div>
          <div className="mt-5 border-t border-black/10 pt-4 text-xs leading-relaxed text-brand-navy/60 lg:mt-0 lg:flex lg:items-center lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0 lg:text-sm">
            <p>Not happy with who&apos;s working on your account? Tell us and we&apos;ll find a replacement at no extra cost.</p>
          </div>
        </Card>
      </PageSection>

      <CtaBand secondary={{ label: 'Cost Calculator', href: '/resources/cost-calculator' }} />
    </>
  );
}
