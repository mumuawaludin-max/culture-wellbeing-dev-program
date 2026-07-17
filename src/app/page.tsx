import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Benefits } from "@/components/sections/Benefits";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { Packages } from "@/components/sections/Packages";
import { Partnership } from "@/components/sections/Partnership";
import { Pillars } from "@/components/sections/Pillars";
import { Problem } from "@/components/sections/Problem";
import { Stats } from "@/components/sections/Stats";
import { Stories } from "@/components/sections/Stories";
import { Thinking } from "@/components/sections/Thinking";
import { TrustStrip } from "@/components/sections/TrustStrip";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        {/* Order runs problem, proof, partner, program, offer, then ask:
            name the cost, show the track record, introduce who delivers it,
            explain how it works, name the scope, make the closing ask, and
            leave FAQ last for readers who want the remaining detail. */}
        <Hero />
        <Problem />
        <TrustStrip />
        <Partnership />
        <Pillars />
        <Benefits />
        <Stats />
        <Stories />
        <Thinking />
        <Packages />
        <ClosingCta />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
