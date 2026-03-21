import { lazy, Suspense, useEffect, useState } from "react";
import { HeroSection } from "../components/HeroSection";
import { FeaturesSection } from "../components/FeaturesSection";
import { VisionSection } from "../components/VisionSection";
import HexiteFooter from "../components/HexiteFooter";
import MobileGlowBackground from "../components/MobileGlowBackground";


const FaultyTerminal = lazy(() => import("../components/FaultyTerminal"));

export function HexiteComingSoonPage() {
  const [showFaultyTerminal, setShowFaultyTerminal] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");

    const updateVisibility = () => {
      setShowFaultyTerminal(mediaQuery.matches);
    };

    updateVisibility();

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", updateVisibility);
      return () => mediaQuery.removeEventListener("change", updateVisibility);
    }

    mediaQuery.addListener(updateVisibility);
    return () => mediaQuery.removeListener(updateVisibility);
  }, []);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#0b0b0f] text-white">
      {showFaultyTerminal && (
        <>
          <div className="pointer-events-none fixed inset-0 z-0 opacity-100">
            <Suspense fallback={null}>
              <FaultyTerminal
                backgroundColor="#0b0b0f"
                brightness={1}
                className="h-full w-full"
                dither={0.35}
                dpr={1}
                digitSize={1}
                flickerAmount={1}
                glitchAmount={0}
                gridMul={[2.1, 2.1]}
                mouseReact
                mouseStrength={0.35}
                noiseAmp={0.5}
                pageLoadAnimation={true}
                scanlineIntensity={0}
                scale={2}
                tint="#ffffff"
                timeScale={0.4}
              />
            </Suspense>
          </div>
          <div className="pointer-events-none fixed inset-0 z-0 bg-black/0" />
        </>
      )}

      {/* Mobile background */}
      {!showFaultyTerminal && <MobileGlowBackground />}

      {/* Aceternity effects placeholder */}


      <div className="relative z-10">
        {/* Shadcn wrapper slot placeholder (Container/Card/etc.) */}
        <HeroSection />
        <FeaturesSection />
        <VisionSection />
        <HexiteFooter />
      </div>
    </main>
  );
}

export default HexiteComingSoonPage;
