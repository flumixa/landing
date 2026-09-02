import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { QuickStart } from "@/components/QuickStart";
import { Screenshots } from "@/components/Screenshots";
import { Beta } from "@/components/Beta";
import { Reqs } from "@/components/Reqs";
import { Download } from "@/components/Download";
import { Roadmap } from "@/components/Roadmap";
import { Faq } from "@/components/Faq";
import { FinalCta } from "@/components/FinalCta";
import { Footer } from "@/components/Footer";

/** One page, three URLs: `/` negotiates the language, `/en` and `/ru` pin it. */
export function Landing() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Features />
        <QuickStart />
        <Screenshots />
        <Beta />
        <Reqs />
        <Download />
        <Roadmap />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
