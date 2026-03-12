"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Globe, Target, TreePine, FileText } from "lucide-react";
import Button from "@/components/ui/Button";

// Copy finalized 2026-03-12

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

/* ------------------------------------------------------------------ */
/*  Reusable animated section wrapper                                  */
/* ------------------------------------------------------------------ */
function AnimatedSection({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.section
      ref={ref}
      variants={fadeUp}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className={className}
    >
      {children}
    </motion.section>
  );
}

/* ------------------------------------------------------------------ */
/*  Methodology pillars data                                           */
/* ------------------------------------------------------------------ */
const PILLARS = [
  {
    number: 1,
    title: "Umbrella Species Health (USH)",
    body: "Measures the presence, range, and behavioral health of the jaguar \u2014 the region\u2019s apex predator and ecological indicator species. Monitoring combines camera trap data, community-reported sightings, and movement corridor analysis.",
    amber: false,
  },
  {
    number: 2,
    title: "Habitat Quality (HQ)",
    body: "Assesses the ecological integrity and biocultural health of the landscape: forest cover, species composition, watershed health, and the condition of culturally significant sites and practices.",
    amber: false,
  },
  {
    number: 3,
    title: "Unique Species-Place Theory of Change (USpToC)",
    body: "Documents and verifies the community-authored stewardship plan: the activities the community commits to, the resources allocated, and the cultural practices maintained. This pillar distinguishes biocultural credits from conventional biodiversity instruments \u2014 it verifies that the community is the author of the stewardship, not just a beneficiary.",
    amber: true,
  },
] as const;

/* ------------------------------------------------------------------ */
/*  ESG framework rows                                                 */
/* ------------------------------------------------------------------ */
const ESG_ROWS = [
  {
    icon: Globe,
    title: "TNFD Alignment",
    body: "TNFD (Taskforce on Nature-related Financial Disclosures): Biocultural credits demonstrate social co-benefits and community stewardship \u2014 core elements of TNFD\u2019s LEAP assessment framework.",
  },
  {
    icon: Target,
    title: "SBTi Compatibility",
    body: "SBTi for Nature: Credits provide verifiable land stewardship outcomes aligned with SBTi\u2019s nature-based targets.",
  },
  {
    icon: TreePine,
    title: "GBF 30x30 Contribution",
    body: "CBD Global Biodiversity Framework (30x30): Every credit represents verified stewardship of intact, monitored territory toward the global 30x30 protection target.",
  },
  {
    icon: FileText,
    title: "GRI 304 Reporting",
    body: "GRI Standards (GRI 304 \u2014 Biodiversity): Custom impact reports provided to Institutional Members are designed to support GRI biodiversity disclosure requirements.",
  },
] as const;

/* ================================================================== */
/*  Credits Page                                                       */
/* ================================================================== */
export default function CreditsPage() {
  return (
    <main>
      {/* ---------------------------------------------------------- */}
      {/* Section 1 -- Page Hero                                      */}
      {/* ---------------------------------------------------------- */}
      <AnimatedSection className="bg-forest-deep py-24 px-6 text-white">
        <div className="mx-auto max-w-4xl">
          <h1 className="font-heading text-5xl font-black leading-tight">
            Biocultural Jaguar Credits &mdash; what they are, how they work, and why they matter.
          </h1>
          <p className="mt-6 max-w-2xl font-body text-lg leading-relaxed text-stone-light">
            A new class of verified biodiversity credit, anchored in Indigenous-led stewardship and issued on a transparent public ledger.
          </p>
        </div>
      </AnimatedSection>

      {/* ---------------------------------------------------------- */}
      {/* Section 2 -- Methodology                                    */}
      {/* ---------------------------------------------------------- */}
      <AnimatedSection className="bg-white py-24 px-6">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-heading text-3xl font-black text-stone-dark md:text-4xl">
            Three Pillars. One Credit.
          </h2>

          <p className="mt-4 max-w-2xl font-body text-lg leading-relaxed text-stone-mid">
            Biocultural Jaguar Credits are issued under the ERA Biodiversity Crediting Protocol&apos;s Umbrella Species Stewardship (USS01) framework, extended with a biocultural layer developed in collaboration with the Amazon Sacred Headwaters Alliance.
          </p>
          <p className="mt-4 max-w-2xl font-body text-lg leading-relaxed text-stone-mid">
            Credit quantity is calculated as a geometric mean of three composite indices, multiplied by the project&apos;s habitat area:
          </p>

          <div className="mt-12 flex flex-col gap-8">
            {PILLARS.map((pillar) => {
              const inner = (
                <div className="flex items-start gap-5">
                  <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-forest-light font-heading font-bold text-white">
                    {pillar.number}
                  </span>
                  <div>
                    <h3 className="font-heading text-xl font-bold text-stone-dark">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 font-body leading-relaxed text-stone-mid">
                      {pillar.body}
                    </p>
                  </div>
                </div>
              );

              if (pillar.amber) {
                return (
                  <div
                    key={pillar.number}
                    className="rounded border-l-4 border-earth-amber bg-earth-amber-bg p-6"
                  >
                    {inner}
                  </div>
                );
              }

              return <div key={pillar.number}>{inner}</div>;
            })}
          </div>
        </div>
      </AnimatedSection>

      {/* ---------------------------------------------------------- */}
      {/* Section 3 -- Sharamentsa Pilot                              */}
      {/* ---------------------------------------------------------- */}
      <AnimatedSection className="bg-stone-pale py-24 px-6">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-heading text-3xl font-black text-stone-dark md:text-4xl">
            First issuance: Sharamentsa, Achuar Nation, Ecuador
          </h2>

          <div className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-3">
            {[
              { value: "10,000 ha", label: "Intact Amazonian rainforest" },
              { value: "6,238", label: "Biocultural Jaguar Credits issued" },
              { value: "$24.34", label: "Per credit" },
              { value: "$151,849", label: "Total annual stewardship cost" },
              { value: "Annual", label: "Crediting period (revision planned for 2026)" },
              { value: "Live", label: "Credits issued on Regen Network\u2019s public ledger" },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <p className="font-heading text-3xl font-black text-forest-mid">
                  {stat.value}
                </p>
                <p className="mt-1 font-body text-sm text-stone-mid">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-10 max-w-2xl font-body text-lg leading-relaxed text-stone-mid">
            The Sharamentsa project is the first operational biocultural credit scheme of its kind &mdash; the subject of the first empirical academic study of this emerging market category. Initial credits were distributed to 2024&ndash;2025 pre-finance supporters, with the balance available for Buyers Circle members.
          </p>
          <p className="mt-4 max-w-2xl font-body text-lg leading-relaxed text-stone-mid">
            Phase 1 of a four-stage expansion that will bring 3 new communities online in Phase 2, scale to multiple Amazonian nationalities in Phase 3, and ultimately encompass the full Amazon Sacred Headwaters Alliance territory in Phase 4.
          </p>
        </div>
      </AnimatedSection>

      {/* ---------------------------------------------------------- */}
      {/* Section 4 -- ESG Relevance                                  */}
      {/* ---------------------------------------------------------- */}
      <AnimatedSection className="bg-white py-24 px-6">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-heading text-3xl font-black text-stone-dark md:text-4xl">
            How biocultural credits fit into leading ESG and biodiversity frameworks
          </h2>

          <div className="mt-12 flex flex-col gap-8">
            {ESG_ROWS.map((row) => {
              const Icon = row.icon;
              return (
                <div key={row.title} className="flex items-start gap-5">
                  <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-forest-pale text-forest-mid">
                    <Icon className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="font-heading text-xl font-bold text-stone-dark">
                      {row.title}
                    </h3>
                    <p className="mt-2 font-body leading-relaxed text-stone-mid">
                      {row.body}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </AnimatedSection>

      {/* ---------------------------------------------------------- */}
      {/* Section 5 -- CTA                                            */}
      {/* ---------------------------------------------------------- */}
      <AnimatedSection className="bg-forest-deep py-16 px-6 text-center text-white">
        <div className="mx-auto max-w-2xl">
          <h2 className="font-heading text-3xl font-black md:text-4xl">
            Have questions about methodology or reporting?
          </h2>
          <div className="mt-8">
            <Button href="/join" className="text-base">
              Reach Out to the Working Group &rarr;
            </Button>
          </div>
        </div>
      </AnimatedSection>
    </main>
  );
}
