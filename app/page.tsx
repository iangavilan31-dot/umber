import { Nav } from "@/components/sections/nav";
import { Hero } from "@/components/sections/hero";
import { Inspect } from "@/components/sections/inspect";
import { Statement } from "@/components/sections/statement";
import { Transformation } from "@/components/sections/transformation";
import { Timeline } from "@/components/sections/timeline";
import { Projects } from "@/components/sections/projects";
import { Work } from "@/components/sections/work";
import { Faq } from "@/components/sections/faq";
import { Booking } from "@/components/sections/booking";
import { Footer } from "@/components/sections/footer";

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
        {/* Cover — air */}
        <Hero />
        {/* Immersive: take the work apart (the signature) */}
        <Inspect />
        {/* Quiet thesis */}
        <Statement />
        {/* Interactive before/after */}
        <Transformation />
        {/* The redesign, watched */}
        <Timeline />
        {/* Concepts, then real shipped work */}
        <Projects />
        <Work />
        {/* Straight answers, then convert */}
        <Faq />
        <Booking />
      </main>
      <Footer />
    </>
  );
}
