"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Button from "@/components/ui/Button";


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

/* ================================================================== */
/*  Community Page                                                     */
/* ================================================================== */
export default function CommunityPage() {
  return (
    <main>
      {/* ---------------------------------------------------------- */}
      {/* Section 1 -- Page Hero with photo placeholder               */}
      {/* ---------------------------------------------------------- */}
      <AnimatedSection className="relative h-[60vh] min-h-[400px] bg-forest-deep">
        {/* Placeholder for full-width photo */}
        <div className="absolute inset-0 bg-forest-pale/20" />

        {/* Text overlay */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-forest-deep/90 to-transparent p-12">
          <div className="mx-auto max-w-4xl">
            <h1 className="font-heading text-5xl font-black leading-tight text-white">
              The Achuar people of Sharamentsa have protected this territory for generations. Now they are building the financial tools to protect it for generations more.
            </h1>
          </div>
        </div>
      </AnimatedSection>

      {/* ---------------------------------------------------------- */}
      {/* Section 2 -- Who Are the Achuar?                            */}
      {/* ---------------------------------------------------------- */}
      <AnimatedSection className="bg-white py-24 px-6">
        <div className="mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-2">
          {/* Text column */}
          <div>
            <h2 className="font-heading text-3xl font-black text-stone-dark md:text-4xl">
              Guardians of the Amazon Sacred Headwaters
            </h2>

            <p className="mt-6 font-body text-lg leading-relaxed text-stone-mid">
              The Achuar Nation is one of several Indigenous peoples of the Amazon Sacred Headwaters Basin — one of the most biodiverse and ecologically intact regions on Earth. For the Achuar, the forest is not a resource to be managed. It is a living system they are part of, governed by relationships, responsibilities, and knowledge systems built across generations.
            </p>

            <p className="mt-4 font-body text-lg leading-relaxed text-stone-mid">
              The Sharamentsa community sits within a 10,000-hectare territory in the Ecuadorian Amazon. Their stewardship practices — territorial patrols, cultural ceremonies, ecological monitoring, and community governance — are precisely what keep this forest standing.
            </p>

            <p className="mt-4 font-body text-lg leading-relaxed text-stone-mid">
              The Biocultural Jaguar Credit project was designed in direct partnership with the Sharamentsa community. They co-authored the monitoring indicators, co-designed the stewardship plan, and hold the right to renegotiate terms through a living contract structure. This is not a project done for them. It is a project they lead.
            </p>
          </div>

          {/* Photo placeholder */}
          <div className="flex aspect-[4/3] items-center justify-center rounded-lg bg-forest-pale">
            <p className="font-body italic text-forest-mid">
              Community photo placeholder
            </p>
          </div>
        </div>
      </AnimatedSection>

      {/* ---------------------------------------------------------- */}
      {/* Section 3 -- Media Gallery                                  */}
      {/* ---------------------------------------------------------- */}
      <AnimatedSection className="bg-stone-pale py-24 px-6">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-heading text-3xl font-black text-stone-dark md:text-4xl">
            Life in the Territory
          </h2>

          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="flex aspect-square items-center justify-center rounded-lg bg-forest-pale"
              >
                <p className="font-body italic text-forest-mid">
                  Gallery photo
                </p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* ---------------------------------------------------------- */}
      {/* Section 4 -- Visit the Territory                            */}
      {/* ---------------------------------------------------------- */}
      <AnimatedSection className="bg-white py-24 px-6">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-heading text-3xl font-black text-stone-dark md:text-4xl">
            The invitation to enter is not given lightly.
          </h2>

          <p className="mt-6 max-w-2xl font-body text-lg leading-relaxed text-stone-mid">
            Each year, the Buyers Circle organizes a small number of curated visits to Sharamentsa and partner community territories. These are not tourism. They are structured opportunities for members to build genuine relationship with the place and people they are committed to supporting.
          </p>

          <p className="mt-4 max-w-2xl font-body text-lg leading-relaxed text-stone-mid">
            Visit logistics are coordinated by a dedicated community liaison. Individual members are on a priority waitlist. Institutional members hold a reserved allocation. Attendance is at the member&apos;s own expense.
          </p>

          <p className="mt-4 max-w-2xl font-body text-lg leading-relaxed text-stone-mid">
            If you are interested in attending, note it in your expression of interest.
          </p>

          <div className="mt-8">
            <Button href="/join?visit=true">
              Express Interest in Visiting &rarr;
            </Button>
          </div>
        </div>
      </AnimatedSection>
    </main>
  );
}
