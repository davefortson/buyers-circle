"use client";

import { motion } from "framer-motion";

const partners = [
  {
    name: "Fundaci\u00f3n Pachamama",
    role: "Legal partner, community liaison, and co-architect of the Sharamentsa project",
    body: "Fundaci\u00f3n Pachamama has spent more than two decades building legal and organizational infrastructure in support of Indigenous land rights and self-determination in Ecuador. They co-designed the initial Biocultural Jaguar Credit agreement with the Sharamentsa community and remain the primary legal counterparty on the ground.",
  },
  {
    name: "Amazon Sacred Headwaters Alliance (ASHA)",
    role: "Landscape vision, multi-community coordination, bioregional financing",
    body: "ASHA is the coordinating body for the long-term vision of protecting the Amazon Sacred Headwaters Basin \u2014 the 30 million hectare territory that forms the full scale ambition of this work. ASHA coordinates across multiple Indigenous nationalities and is developing the Bioregional Financing Facility that will support multi-community credit issuance in Phases 2\u20134.",
  },
  {
    name: "Pachamama Alliance",
    role: "Strategic partner, network connector, and buyer development support",
    body: "Pachamama Alliance has been a strategic partner of Amazonian Indigenous communities for over 25 years. They bring a global network of mission-aligned individuals and institutions \u2014 and a track record of translating Indigenous-led conservation into durable relationships with the global north.",
  },
  {
    name: "Regen Network",
    role: "Technical infrastructure, credit issuance, methodology, and market development",
    body: "Regen Network provides the public ledger infrastructure on which Biocultural Jaguar Credits are issued and retired. They co-developed the USS01 Umbrella Species Stewardship protocol, built the credit calculator and data infrastructure, and are leading market development and buyer outreach for the Buyers Circle. Regen Network is the coordination hub for the working group.",
  },
  {
    name: "Stoknes Futures AS",
    role: "Strategic advisor, financial architecture, and ESG market development",
    body: "Per Espen Stoknes and Stoknes Futures bring expertise in sustainable finance, ESG market development, and the design of financial instruments that can carry both ecological and cultural value. Stoknes Futures has been central to designing the economic architecture of the Buyers Circle and developing the case for biocultural credits in institutional investment contexts.",
  },
  {
    name: "Rhea AS",
    role: "Strategic partner and co-steward of the Buyers Circle",
    body: "Rhea AS is a values-aligned strategic partner contributing to the governance and development of the Buyers Circle. [PLACEHOLDER: Additional detail pending from Rhea team.]",
  },
  {
    name: "C-minds / IDB-Labs",
    role: "Innovation partner and institutional credibility",
    body: "C-minds, in partnership with the Inter-American Development Bank\u2019s innovation lab IDB-Labs, brings institutional credibility, innovation frameworks, and access to multilateral networks relevant to the policy and financing dimensions of the Buyers Circle. [PLACEHOLDER: Additional detail pending.]",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" },
  }),
};

export default function PartnersPage() {
  return (
    <main>
      {/* ── Header ── */}
      <section className="bg-forest-deep text-white py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-heading font-black">The Buyers Circle is built on relationships that took decades to earn.</h1>
          <p className="mt-4 text-white/80 max-w-2xl">
            No single organization could create what this coalition has built. The work of connecting Indigenous territorial governance with global biodiversity finance requires legal expertise, ecological methodology, financial infrastructure, policy access, and — above all — trust earned over years of sustained collaboration with the communities at the center of it.
          </p>
          <p className="mt-4 text-white/80 max-w-2xl">
            Each partner in this circle plays a distinct role. Together they form the backbone of the most advanced biocultural crediting initiative currently operational.
          </p>
        </div>
      </section>

      {/* ── Partner Profiles ── */}
      <section className="bg-white py-24 px-6">
        <div className="max-w-4xl mx-auto">
          {partners.map((partner, i) => (
            <motion.div
              key={partner.name}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              className={`flex items-start gap-6 py-10 ${
                i < partners.length - 1 ? "border-b border-stone-light" : ""
              }`}
            >
              {/* Logo placeholder */}
              <div className="w-20 h-20 flex-shrink-0 bg-forest-pale rounded flex items-center justify-center text-sm text-forest-mid">
                Logo
              </div>

              <div>
                {/* Role overline */}
                <span className="font-body font-bold text-[11px] uppercase tracking-[2px] text-forest-mid">
                  {partner.role}
                </span>

                {/* Org name */}
                <h3 className="font-heading font-bold text-2xl text-forest-deep mt-1">
                  {partner.name}
                </h3>

                {/* Body text */}
                <p className="mt-2 text-stone-dark leading-relaxed">
                  {partner.body}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}
