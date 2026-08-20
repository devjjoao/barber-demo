import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Differentials from "@/components/Differentials";
import Services from "@/components/Services";
import About from "@/components/About";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import CTAFinal from "@/components/CTAFinal";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function Home() {
  return (
    <main className="bg-background text-neutral-100 min-h-screen relative selection:bg-gold/30 selection:text-gold-light">
      <Navbar />
      <Hero />
      <Differentials />
      <Services />
      <About />
      <Gallery />
      <Testimonials />
      <FAQ />
      <CTAFinal />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}

