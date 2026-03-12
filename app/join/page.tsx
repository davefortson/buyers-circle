"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import InterestForm from "@/components/forms/InterestForm";

function JoinContent() {
  const searchParams = useSearchParams();

  const tier = searchParams.get("tier") ?? undefined;
  const visit = searchParams.get("visit") === "true";

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
          {/* Left column - form */}
          <div className="md:col-span-7">
            <h1 className="font-heading font-black text-4xl md:text-5xl text-forest-deep mb-4">
              Join the Circle
            </h1>
            <p className="font-body text-stone-mid text-lg mb-10">
              Tell us a little about yourself. There&rsquo;s no commitment in
              filling out this form &mdash; just the start of a conversation.
            </p>

            <InterestForm defaultTier={tier} defaultVisit={visit} />
          </div>

          {/* Right column - context */}
          <div className="md:col-span-5">
            <div className="bg-forest-pale p-8 rounded-lg sticky top-32">
              <blockquote className="font-body italic text-forest-deep text-lg mb-6 border-l-4 border-forest-light pl-4">
                &ldquo;This is more than a credit purchase. It is a 30-year
                partnership with the communities who steward some of the most
                biodiverse landscapes on Earth.&rdquo;
              </blockquote>

              <p className="font-body text-stone-mid mb-8">
                By joining the Buyers Circle you signal a long-term commitment
                to Indigenous-led forest stewardship. Members receive priority
                access to verified Biocultural Jaguar Credits, invitations to
                annual territory visits, and direct connection with stewardship
                communities.
              </p>

              {/* Placeholder image */}
              <div className="aspect-video bg-forest-deep/10 rounded" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function JoinPage() {
  return (
    <Suspense
      fallback={
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <div className="animate-pulse space-y-4">
              <div className="h-12 bg-stone-light rounded w-2/3" />
              <div className="h-6 bg-stone-light rounded w-1/2" />
              <div className="h-96 bg-stone-light rounded" />
            </div>
          </div>
        </section>
      }
    >
      <JoinContent />
    </Suspense>
  );
}
