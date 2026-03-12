"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Credits", href: "/credits" },
  { label: "Community", href: "/community" },
  { label: "Partners", href: "/partners" },
  { label: "FAQ", href: "/faq" },
] as const;

const BRAND_GRADIENT =
  "linear-gradient(204.4deg, #527984 0%, #1D9E75 51%, #C4DAB5 100%)";

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/90 backdrop-blur-md shadow-sm"
            : "bg-white"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          {/* Logo / Text Lockup */}
          <Link href="/" className="flex-shrink-0">
            <div className="font-heading font-bold leading-tight text-forest-deep">
              <span className="block text-[15px] md:text-[17px]">
                Biocultural Stewardship
              </span>
              <span className="block text-[15px] md:text-[17px]">
                Buyers Circle
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group relative font-heading text-[13px] font-bold uppercase tracking-[1px] text-stone-mid transition-colors hover:text-forest-deep"
              >
                {link.label}

                {/* Active gradient underline */}
                {isActive(link.href) && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full"
                    style={{ background: BRAND_GRADIENT }}
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 30,
                    }}
                  />
                )}
              </Link>
            ))}

            {/* CTA Button */}
            <Link
              href="/join"
              className="font-heading text-[13px] font-extrabold uppercase tracking-[1px] text-white rounded-[2px] px-6 py-3 transition-opacity hover:opacity-90"
              style={{ background: BRAND_GRADIENT }}
            >
              Join the Circle
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="relative z-50 md:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? (
              <X className="h-6 w-6 text-white" />
            ) : (
              <Menu className="h-6 w-6 text-forest-deep" />
            )}
          </button>
        </nav>
      </header>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-forest-deep md:hidden"
          >
            <nav className="flex flex-col items-center gap-8">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.3 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`font-heading text-[18px] font-bold uppercase tracking-[2px] transition-colors ${
                      isActive(link.href)
                        ? "text-forest-light"
                        : "text-white/70 hover:text-white"
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              {/* Mobile CTA */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.05 * NAV_LINKS.length,
                  duration: 0.3,
                }}
              >
                <Link
                  href="/join"
                  onClick={() => setMobileOpen(false)}
                  className="mt-4 inline-block font-heading text-[14px] font-extrabold uppercase tracking-[1px] text-white rounded-[2px] px-8 py-4 transition-opacity hover:opacity-90"
                  style={{ background: BRAND_GRADIENT }}
                >
                  Join the Circle
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Spacer so page content isn't hidden behind the fixed header */}
      <div className="h-[72px] md:h-[80px]" />
    </>
  );
}
