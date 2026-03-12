"use client";

import { useState } from "react";
import AccordionItem from "@/components/ui/AccordionItem";

const sections = [
  {
    heading: "General",
    items: [
      {
        question: "What is a Biocultural Jaguar Credit?",
        answer:
          "A Biocultural Jaguar Credit is a verified unit of Indigenous-led forest stewardship. Each credit represents one year of monitored, community-authored stewardship activity across one unit of habitat \u2014 combining ecological measurement (jaguar health, habitat quality) with verified community governance and cultural practice. Credits are issued on Regen Network\u2019s public ledger and come with full provenance documentation.",
      },
      {
        question: "How is this different from a carbon credit?",
        answer:
          "Carbon credits measure one thing: tonnes of CO\u2082 avoided or removed from the atmosphere. Biocultural credits measure a composite of ecological and social outcomes \u2014 species health, habitat integrity, and community stewardship \u2014 across a living territory. They are complementary to carbon, not a substitute. Some buyers hold both; others are specifically seeking the biodiversity and social dimensions that carbon credits don\u2019t capture.",
      },
      {
        question: "How is this different from a standard biodiversity credit?",
        answer:
          "Most biodiversity credits are based on habitat area or species count \u2014 static measurements of what exists. Biocultural credits add a governance layer: they verify that an active, community-led stewardship system is in place and functioning. The community of Sharamentsa co-authored the monitoring indicators and the stewardship plan. That authorship is what makes the credit biocultural.",
      },
      {
        question: "Is this a regulated financial instrument?",
        answer:
          "No. Biocultural Jaguar Credits are voluntary market instruments \u2014 similar to voluntary carbon credits. They are not securities, and purchasing them does not constitute an investment. They are a verified form of contribution to Indigenous-led conservation, with documented ecological and social outcomes.",
      },
    ],
  },
  {
    heading: "Buyers Circle Membership",
    items: [
      {
        question: "Who can join the Buyers Circle?",
        answer:
          "Individuals and organizations who demonstrate genuine alignment with Indigenous self-determination, ecological integrity, and long-term stewardship. Membership opens with an expression of interest, followed by a brief alignment conversation with the Working Group. We are not looking for the largest buyers \u2014 we are looking for the most committed ones.",
      },
      {
        question: "What does the $1,000 / $5,000 minimum mean?",
        answer:
          "The minimum represents the value of Biocultural Jaguar Credits purchased annually \u2014 not a membership fee. The credits themselves are the commitment. Individual members commit to a minimum of $1,000 in credits per year. Institutional members commit to a minimum of $5,000. Both can contribute more, and institutional members receive pro-rata priority on future issuances based on prior year volume.",
      },
      {
        question: "Can individuals contribute in-kind instead of cash?",
        answer:
          "Yes, subject to agreement with the Working Group. If you have skills, networks, or resources that directly support the project \u2014 legal expertise, media production, scientific research, policy access \u2014 we are open to a conversation about what an equivalent in-kind contribution might look like.",
      },
      {
        question: "What are the quarterly briefings?",
        answer:
          "Four times a year, Working Group members organize a structured briefing with direct participation from Sharamentsa and partner community representatives. These cover: ecological monitoring updates, territorial defense activities, cultural and social observations, and project development news. Individual members attend as observers. Institutional members participate fully, including direct Q&A with community members.",
      },
      {
        question: "What is the annual territory visit?",
        answer:
          "Once a year, the Buyers Circle organizes a small, curated visit to Sharamentsa and/or partner community territories in the Amazon. These are not ecotourism \u2014 they are structured relationship visits, organized with and by the community. Individual members are on a priority waitlist. Institutional members hold a reserved allocation. All costs are at the member\u2019s own expense.",
      },
      {
        question: "How long is the commitment?",
        answer:
          "The Buyers Circle is designed with a 30-year horizon \u2014 a generational timeframe that matches the reality of forest stewardship and cultural continuity. Annual credit purchases are the mechanism of commitment. There is no penalty for not renewing, but the pro-rata priority system for institutional members means longer commitment provides better access to future issuances.",
      },
    ],
  },
  {
    heading: "Credits and Impact",
    items: [
      {
        question: "How do I know the credits are real?",
        answer:
          "Credits are issued on Regen Network\u2019s public ledger, where methodology documentation, monitoring data, and community evidence are publicly available. The Sharamentsa project has been independently studied and documented. Retirement certificates provide full provenance. The Working Group is happy to walk any prospective buyer through the verification record.",
      },
      {
        question: "What happens to the money?",
        answer:
          "Credit revenue flows primarily to the Sharamentsa community to fund stewardship activities \u2014 territorial patrols, ecological monitoring, cultural programs, and community governance. A portion supports methodology development, data infrastructure, and working group coordination. Revenue splits are defined in the living contract and are available on request.",
      },
      {
        question:
          "Can I count these credits toward our ESG or biodiversity targets?",
        answer:
          "Yes. Biocultural Jaguar Credits are designed to support disclosure under TNFD, SBTi for Nature, and the CBD Global Biodiversity Framework. Institutional members receive a custom annual impact report to support their reporting needs. We recommend consulting with your sustainability team or advisor on how credits fit your specific reporting framework.",
      },
    ],
  },
];

// Pre-compute the starting index for each section so we avoid mutation during render.
const sectionOffsets = sections.reduce<number[]>((acc, section, i) => {
  acc.push(i === 0 ? 0 : acc[i - 1] + sections[i - 1].items.length);
  return acc;
}, []);

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <main>
      {/* ── Header ── */}
      <section className="bg-forest-deep text-white py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-5xl font-heading font-black">
            Frequently Asked Questions
          </h1>
        </div>
      </section>

      {/* ── FAQ Body ── */}
      <section className="bg-white py-24 px-6">
        <div className="max-w-3xl mx-auto">
          {sections.map((section, sectionIdx) => (
            <div key={section.heading} className="mb-12 last:mb-0">
              <h2 className="font-heading font-bold text-2xl text-forest-deep mb-6">
                {section.heading}
              </h2>

              <div className="divide-y divide-stone-light">
                {section.items.map((item, itemIdx) => {
                  const idx = sectionOffsets[sectionIdx] + itemIdx;
                  return (
                    <AccordionItem
                      key={idx}
                      question={item.question}
                      answer={item.answer}
                      isOpen={openIndex === idx}
                      onToggle={() =>
                        setOpenIndex((prev) => (prev === idx ? null : idx))
                      }
                    />
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
