import { Nav } from "@/components/sections/nav";
import { Hero } from "@/components/sections/hero";
import { Proof } from "@/components/sections/proof";
import { Why } from "@/components/sections/why";
import { Transformation } from "@/components/sections/transformation";
import { Projects } from "@/components/sections/projects";
import { ReviewDemo } from "@/components/sections/review-demo";
import { Process } from "@/components/sections/process";
import { Tech } from "@/components/sections/tech";
import { Faq } from "@/components/sections/faq";
import { Booking } from "@/components/sections/booking";
import { Footer } from "@/components/sections/footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Proof />
        <Why />
        <Transformation />
        <Projects />
        <ReviewDemo />
        <Process />
        <Tech />
        <Faq />
        <Booking />
      </main>
      <Footer />
    </>
  );
}
