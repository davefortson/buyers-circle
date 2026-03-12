"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Link from "next/link";

const interestSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  organization: z.string().optional(),
  tier: z.enum(["individual", "institutional", "unsure"], {
    required_error: "Please select a membership tier",
  }),
  referral: z.string().optional(),
  message: z.string().optional(),
  visitInterest: z.boolean().optional(),
});

export type InterestFormData = z.infer<typeof interestSchema>;

interface InterestFormProps {
  defaultTier?: string;
  defaultVisit?: boolean;
}

const inputClasses =
  "w-full border border-stone-light rounded px-4 py-3 focus:outline-none focus:ring-2 focus:ring-forest-light font-body text-stone-dark placeholder:text-stone-mid";

const labelClasses = "block font-body font-bold text-stone-dark mb-1.5";

const errorClasses = "text-red-600 text-sm mt-1 font-body";

const primaryGradient = {
  backgroundImage: "linear-gradient(204.4deg, #527984, #1D9E75, #C4DAB5)",
};

export default function InterestForm({
  defaultTier,
  defaultVisit,
}: InterestFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const validTier =
    defaultTier === "individual" ||
    defaultTier === "institutional" ||
    defaultTier === "unsure"
      ? defaultTier
      : undefined;

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<InterestFormData>({
    resolver: zodResolver(interestSchema),
    defaultValues: {
      tier: validTier,
      visitInterest: defaultVisit ?? false,
    },
  });

  const onSubmit = async (data: InterestFormData) => {
    setApiError(null);
    try {
      const res = await fetch("/api/interest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Something went wrong. Please try again.");
      }

      setSubmitted(true);
    } catch (err) {
      setApiError(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    }
  };

  if (submitted) {
    return (
      <div className="py-8">
        <h2 className="font-heading font-black text-3xl text-forest-deep mb-4">
          Thank you. We&rsquo;ll be in touch.
        </h2>
        <p className="font-body text-stone-mid text-lg mb-4">
          Your expression of interest has been received by the Biocultural
          Strategy Working Group. Someone will reach out within 5&ndash;7
          business days to begin the conversation.
        </p>
        <p className="font-body text-stone-mid text-lg mb-8">
          In the meantime, you&rsquo;re welcome to explore the Credits or
          Community pages to go deeper on the work.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row sm:gap-6">
          <Link
            href="/credits"
            className="font-heading font-bold text-forest-mid hover:text-forest-deep transition-colors"
          >
            Read about the credits &rarr;
          </Link>
          <Link
            href="/community"
            className="font-heading font-bold text-forest-mid hover:text-forest-deep transition-colors"
          >
            Meet the community &rarr;
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      {/* Name */}
      <div>
        <label htmlFor="name" className={labelClasses}>
          Your name <span className="text-red-600">*</span>
        </label>
        <input
          id="name"
          type="text"
          autoComplete="name"
          placeholder="First and last name"
          className={inputClasses}
          {...register("name")}
        />
        {errors.name && (
          <p className={errorClasses}>{errors.name.message}</p>
        )}
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className={labelClasses}>
          Email address <span className="text-red-600">*</span>
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          className={inputClasses}
          {...register("email")}
        />
        <p className="text-stone-mid text-sm mt-1 font-body">
          We&rsquo;ll use this to follow up with you directly
        </p>
        {errors.email && (
          <p className={errorClasses}>{errors.email.message}</p>
        )}
      </div>

      {/* Organization */}
      <div>
        <label htmlFor="organization" className={labelClasses}>
          Organization or affiliation
        </label>
        <input
          id="organization"
          type="text"
          autoComplete="organization"
          placeholder="Optional &mdash; leave blank if applying as an individual"
          className={inputClasses}
          {...register("organization")}
        />
      </div>

      {/* Tier */}
      <div>
        <label htmlFor="tier" className={labelClasses}>
          I am interested in joining as&hellip; <span className="text-red-600">*</span>
        </label>
        <select
          id="tier"
          className={inputClasses}
          defaultValue=""
          {...register("tier")}
        >
          <option value="" disabled>
            Select an option
          </option>
          <option value="individual">Individual member</option>
          <option value="institutional">Institutional member</option>
          <option value="unsure">
            Not sure yet &mdash; I&rsquo;d like to discuss
          </option>
        </select>
        {errors.tier && (
          <p className={errorClasses}>{errors.tier.message}</p>
        )}
      </div>

      {/* Referral */}
      <div>
        <label htmlFor="referral" className={labelClasses}>
          How did you hear about the Buyers Circle?
        </label>
        <select
          id="referral"
          className={inputClasses}
          defaultValue=""
          {...register("referral")}
        >
          <option value="" disabled>
            Select an option
          </option>
          <option value="Regen Network">Regen Network</option>
          <option value="Fundación Pachamama">Fundaci&oacute;n Pachamama</option>
          <option value="Amazon Sacred Headwaters Alliance">
            Amazon Sacred Headwaters Alliance
          </option>
          <option value="Pachamama Alliance">Pachamama Alliance</option>
          <option value="Stoknes Futures">Stoknes Futures</option>
          <option value="Rhea">Rhea</option>
          <option value="A colleague or peer">A colleague or peer</option>
          <option value="Event or conference">Event or conference</option>
          <option value="Online">Online</option>
          <option value="Other">Other</option>
        </select>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className={labelClasses}>
          What draws you to this work? (optional)
        </label>
        <textarea
          id="message"
          rows={5}
          className={inputClasses}
          {...register("message")}
        />
        <p className="text-stone-mid text-sm mt-1 font-body">
          A few sentences about your connection to Indigenous-led conservation,
          biodiversity finance, or the Amazon &mdash; whatever feels relevant.
          This helps us personalize our follow-up conversation. (3&ndash;5
          sentences is plenty)
        </p>
      </div>

      {/* Visit Interest */}
      <div>
        <p className={labelClasses}>
          Are you interested in attending an annual territory visit?
        </p>
        <div className="flex items-start gap-3 mt-2">
          <input
            id="visitInterest"
            type="checkbox"
            className="mt-1 h-5 w-5 rounded border-stone-light text-forest-light focus:ring-forest-light"
            {...register("visitInterest")}
          />
          <label htmlFor="visitInterest" className="font-body text-stone-dark">
            Yes, I&rsquo;d love to learn more about this
          </label>
        </div>
      </div>

      {/* API error */}
      {apiError && (
        <div className="rounded bg-red-50 border border-red-200 px-4 py-3 text-red-700 font-body text-sm">
          {apiError}
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-[2px] font-heading font-extrabold uppercase tracking-wider text-sm text-white py-3.5 px-8 transition-all hover:opacity-90 focus:outline-2 focus:outline-offset-2 focus:outline-forest-light disabled:opacity-60 disabled:cursor-not-allowed"
        style={primaryGradient}
      >
        {isSubmitting ? (
          <span className="inline-flex items-center gap-2">
            <svg
              className="animate-spin h-4 w-4"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
              />
            </svg>
            Submitting&hellip;
          </span>
        ) : (
          "Send My Expression of Interest"
        )}
      </button>
    </form>
  );
}
