import { useState } from "react";
import { Navbar } from "@/components/navbar";
import { 
   HeroSection, 
   FeaturesSection,
   ShowcaseSection,
   CtaSection, 
   Footer 
 } from "@/components/landing";
import { ReactLenis } from "lenis/react";
import { Onboarding } from "@/components/onboarding";
import { Dashboard } from "@/components/dashboard/Dashboard";

export default function App() {
  const [currentView, setCurrentView] = useState<'landing' | 'onboarding' | 'dashboard'>('landing');

  return (
    <ReactLenis root>
      <div className={`min-h-screen ${currentView === 'dashboard' ? 'bg-[#0F0F0F]' : 'bg-gradient-to-b from-[#207ae2] via-[#12519e] to-[#092c5c]'} text-white selection:bg-[#ffcc00]/35 font-sans`}>
        {currentView !== 'dashboard' && <Navbar />}
        <main>
          {currentView === 'landing' && (
            <>
              <HeroSection />
              <FeaturesSection />
              <ShowcaseSection />
              <CtaSection onGetStarted={() => setCurrentView('onboarding')} />
            </>
          )}
          {currentView === 'onboarding' && (
            <Onboarding onComplete={() => setCurrentView('dashboard')} />
          )}
          {currentView === 'dashboard' && (
            <Dashboard />
          )}
        </main>
        {currentView !== 'dashboard' && <Footer />}
      </div>
    </ReactLenis>
  );
}
