import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Situation from "@/components/Situation";
import Engine from "@/components/Engine";
import Compliant from "@/components/Compliant";
import Doors from "@/components/Doors";
import Testimonials from "@/components/Testimonials";
import About from "@/components/About";
import Contact from "@/components/Contact";
import StickyCta from "@/components/StickyCta";
import SectionViews from "@/components/SectionViews";
import Footer from "@/components/Footer";

// The homepage is six sections: hero and proof, the situation, how it works
// (with the one dark compliance band), the two ways in, about, and the form.
// Package detail, fit, essays and the long compliance notes live on their own
// pages and in the footer.
export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Situation />
        <Engine />
        <Compliant />
        <Doors />
        <Testimonials />
        <About />
        <Contact />
      </main>
      <StickyCta />
      <SectionViews ids={["situation", "engine", "compliant", "packages", "about", "start"]} />
      <Footer />
    </>
  );
}
