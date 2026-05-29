import { useState } from "react";
import { Navbar } from "@/components/navbar";
import { 
   HeroSection, 
   FeaturesSection,
   ShowcaseSection,
   CtaSection, 
   Footer 
 } from "@/components/landing";
import { OnboardingFlow } from "@/components/onboarding";
import { ReactLenis } from "lenis/react";

export default function App() {
  const [currentView, setCurrentView] = useState<'landing' | 'onboarding'>('landing');

  return (
    <ReactLenis root>
      <div className="min-h-screen bg-gradient-to-b from-[#207ae2] via-[#12519e] to-[#092c5c] text-white selection:bg-[#ffcc00]/35 font-sans">
        <Navbar />
        {currentView === 'landing' ? (
          <>
            <main>
              <HeroSection />
              <FeaturesSection />
              <ShowcaseSection />
              <CtaSection onGetStarted={() => setCurrentView('onboarding')} />
            </main>
            <Footer />
          </>
        ) : (
          <OnboardingFlow onComplete={() => setCurrentView('landing')} />
        )}
      </div>
    </ReactLenis>
  );
}


