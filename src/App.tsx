import { Navbar } from "@/components/navbar";
import { 
   HeroSection, 
   FeaturesSection,
   ShowcaseSection,
   CtaSection, 
   Footer 
 } from "@/components/landing";
import { ReactLenis } from "lenis/react";

export default function App() {
  return (
    <ReactLenis root>
      <div className="min-h-screen bg-gradient-to-b from-[#207ae2] via-[#12519e] to-[#092c5c] text-white selection:bg-[#ffcc00]/35 font-sans">
        <Navbar />
        <main>
          <HeroSection />
          <FeaturesSection />
          <ShowcaseSection />
          <CtaSection />
        </main>
        <Footer />
      </div>
    </ReactLenis>
  );
}


