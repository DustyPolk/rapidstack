import { NavBar } from "./components/marketing/NavBar";
import { Hero } from "./components/marketing/Hero";
import { Services } from "./components/marketing/Services";
import { WhyUs } from "./components/marketing/WhyUs";
import { CTA } from "./components/marketing/CTA";
import { Footer } from "./components/marketing/Footer";

export default function Home() {
  return (
    <>
      <NavBar />
      <main className="flex-1">
        <Hero />
        <Services />
        <WhyUs />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
