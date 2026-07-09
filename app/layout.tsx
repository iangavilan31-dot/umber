import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Instrument_Sans } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/motion";

// Display — high-contrast editorial serif (single weight + italic), used huge and sparingly.
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

// Text/UI — clean neutral grotesk that pairs with Instrument Serif.
const sans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Umber Studio — Websites that earn trust before you speak",
  description:
    "Custom websites for dentists, contractors, law firms and restaurants — designed and built by hand, fast, and entirely yours. Start with a free homepage concept, no obligation.",
};

export const viewport: Viewport = {
  themeColor: "#f4f0e7",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} h-full antialiased`}>
      <body className="min-h-full bg-canvas text-ink">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
