import { Nav } from "@/components/sections/nav";
import { Hero } from "@/components/sections/hero";
import { Proof } from "@/components/sections/proof";
import { Why } from "@/components/sections/why";
import { Transformation } from "@/components/sections/transformation";
import { Projects } from "@/components/sections/projects";
import { Work } from "@/components/sections/work";
import { ReviewDemo } from "@/components/sections/review-demo";
import { Process } from "@/components/sections/process";
import { Tech } from "@/components/sections/tech";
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
        {/* Spectacle + promise */}
        <Hero />
        <Proof />
        {/* The problem */}
        <Why />
        {/* The fix — hands-on, across industries, then real live proof */}
        <Transformation />
        <Projects />
        <Work />
        {/* Try it yourself */}
        <ReviewDemo />
        {/* How it works, what's under the hood */}
        <Process />
        <Tech />
        {/* Objections handled, then convert */}
        <Faq />
        <Booking />
      </main>
      <Footer />
    </>
  );
}
