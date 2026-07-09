import { Nav } from "@/components/sections/nav";
import { Hero } from "@/components/sections/hero";
import { Showcase } from "@/components/sections/showcase";
import { Inspect } from "@/components/sections/inspect";
import { Statement } from "@/components/sections/statement";
import { Transformation } from "@/components/sections/transformation";
import { Projects } from "@/components/sections/projects";
import { Timeline } from "@/components/sections/timeline";
import { Faq } from "@/components/sections/faq";
import { Booking } from "@/components/sections/booking";
import { Footer } from "@/components/sections/footer";
import { StickyCta } from "@/components/sticky-cta";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-2.5 focus:text-[0.875rem] focus:font-medium focus:text-canvas focus:shadow-lg"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main">
        {/* ACT I — THE CRAFT: can they design? */}
        <Hero />
        {/* The portfolio is the hero: live projects as premium launches */}
        <Showcase />
        {/* Immersive dark scene: how we build, taken apart */}
        <Inspect />

        {/* ACT II — YOUR BUSINESS: can they improve mine? */}
        <Statement />
        {/* Interactive before/after on a dated local-business site */}
        <Transformation />
        {/* Your industry, done properly — the concept rail */}
        <Projects />

        {/* ACT III — THE DECISION: what happens next? */}
        <Timeline />
        <Faq />
        <Booking />
      </main>
      <Footer />
      <StickyCta />
    </>
  );
}
