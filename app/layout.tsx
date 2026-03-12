import type { Metadata } from "next";
import { Mulish, Lato } from "next/font/google";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const mulish = Mulish({
  subsets: ["latin"],
  weight: ["700", "900"],
  variable: "--font-mulish",
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-lato",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Biocultural Stewardship Buyers Circle",
  description:
    "A 30-year commitment to Indigenous-led forest stewardship in the Amazon. Join the circle that finances and protects 30 million hectares through verified Biocultural Jaguar Credits.",
  openGraph: {
    title: "Biocultural Stewardship Buyers Circle",
    description:
      "A 30-year commitment to Indigenous-led forest stewardship in the Amazon. Join the circle that finances and protects 30 million hectares through verified Biocultural Jaguar Credits.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${mulish.variable} ${lato.variable}`}>
      <body className="antialiased">
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
