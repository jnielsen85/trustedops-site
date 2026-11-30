import type { Metadata } from "next";
import { Card } from "@/components/Card";
import { CtaBand } from "@/components/CtaBand";
import { HowItWorks } from "@/components/HowItWorks";
import { IconList } from "@/components/IconList";
import { PageHero } from "@/components/PageHero";
import { PageSection } from "@/components/PageSection";
import { SectionEyebrow } from "@/components/SectionEyebrow";

export const metadata: Metadata = {
  title: "What we do",
  description:
    "Cut the time and cost of hiring. TrustedOps finds, employs and supervises a dedicated specialist in the Philippines who works in your systems on the priorities you set.",
};

const stats = [
  { value: "~40 days", label: "Average time to hire (AU benchmark)" },
  { value: "~$23.9k", label: "Reported cost to hire per worker (AU/NZ study)" },
  { value: "~100 hrs", label: "Total internal effort to reach an offer (best-case example)" },
  { value: "20%+", label: "Replacement cost as % of salary (mid-level estimate)" },
];

const ownership = [
  {
    title: "What you do",
    items: [
      "Set the priorities and standards for the work",
      "Work alongside your specialist every day, in your own systems",
      "Tell us your preferred candidate from the shortlist",
      "Provide the accounts and licences they need to do the job",
    ],
  },
  {
    title: "What we do",
    items: [
      "Source, screen and skills-test candidates, and make the hire",
      "Employ them: contract, payroll, statutory benefits and HR",
      "Supervise them day to day through our Philippines team",
      "Coordinate onboarding, equipment and system access",
    ],
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        kicker={<SectionEyebrow>What we do</SectionEyebrow>}
        title="Lower overhead. Increased capability."
        image={{
          src: "/brand/team-discussion-office.jpg",
          alt: "Two colleagues discussing work across a desk in a modern office",
          position: "33% 35%",
          // A narrower frame than the default keeps the woman on the left clear of the text
          left: "max(430px, calc(50% - 160px))",
          fade: "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.5) 14%, #000 30%)",
          raise: "-8%",
        }}
      >
        <p className="mt-5 text-base leading-relaxed text-brand-navy/70">
          Hiring eats leadership time, attention and budget well beyond base salary. TrustedOps takes that load off
          you. We find, employ and supervise a dedicated specialist in the Philippines who works in your systems, on
          your priorities, during your business day.
        </p>
      </PageHero>

      <PageSection tone="grey">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((s) => (
            <Card key={s.label} className="p-5">
              <div className="text-2xl font-bold tracking-tight text-brand-navy md:text-3xl">{s.value}</div>
              <div className="mt-1 text-sm text-brand-navy/70">{s.label}</div>
            </Card>
          ))}
        </div>
        <p className="mt-4 text-xs text-brand-navy/60">Benchmarks vary by role, seniority, and market conditions.</p>
      </PageSection>

      <HowItWorks />

      <PageSection tone="grey">
        <div className="grid gap-5 md:grid-cols-2">
          {ownership.map((o) => (
            <Card key={o.title}>
              <h3 className="text-lg font-bold text-brand-navy">{o.title}</h3>
              <IconList items={o.items} marker="check" />
            </Card>
          ))}
        </div>
      </PageSection>

      <CtaBand secondary={{ label: "Cost Calculator", href: "/resources/cost-calculator" }} />
    </>
  );
}
