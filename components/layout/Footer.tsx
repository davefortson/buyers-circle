import Link from "next/link";

const FOOTER_LINKS = [
  { label: "Home", href: "/" },
  { label: "Credits", href: "/credits" },
  { label: "Community", href: "/community" },
  { label: "Partners", href: "/partners" },
  { label: "FAQ", href: "/faq" },
  { label: "Join", href: "/join" },
  { label: "Express Interest", href: "/join" },
] as const;

export default function Footer() {
  return (
    <footer className="bg-forest-deep text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 sm:grid-cols-2 md:grid-cols-3">
        {/* Column 1 -- Brand */}
        <div className="flex flex-col gap-4">
          <p className="font-heading text-[18px] font-bold leading-tight">
            Biocultural Stewardship
            <br />
            Buyers Circle
          </p>
          <p className="font-body text-[15px] leading-relaxed text-stone-light">
            A joint initiative of Indigenous communities of the Upper Amazon and
            their partner organizations.
          </p>
          <p className="font-body text-[13px] text-stone-light/60">
            &copy; 2026 Biocultural Stewardship Buyers Circle
          </p>
        </div>

        {/* Column 2 -- Navigation */}
        <div>
          <nav className="flex flex-col gap-3">
            {FOOTER_LINKS.map((link) => (
              <Link
                key={`${link.label}-${link.href}`}
                href={link.href}
                className="font-body text-[14px] text-stone-light transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Column 3 -- Contact & Attribution */}
        <div className="flex flex-col gap-4">
          <div>
            <p className="mb-1 font-heading text-[13px] font-bold uppercase tracking-[1px] text-stone-light/60">
              Contact
            </p>
            <a
              href="mailto:david@regen.network"
              className="font-body text-[14px] text-stone-light transition-colors hover:text-white"
            >
              david@regen.network
            </a>
          </div>

          <p className="font-body text-[13px] text-stone-light/60">
            Built on{" "}
            <a
              href="https://regen.network"
              target="_blank"
              rel="noopener noreferrer"
              className="text-stone-light transition-colors hover:text-white"
            >
              Regen Network&apos;s public ledger infrastructure
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
