import { lazy, Suspense, useEffect, useState } from "react";
import { HeroSection } from "../components/HeroSection";
import { FeaturesSection } from "../components/FeaturesSection";
import { VisionSection } from "../components/VisionSection";
import HexiteFooter from "../components/HexiteFooter";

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

      {/* ReactBits animated background placeholder */}
      <div className="pointer-events-none absolute inset-0 z-0 opacity-40">
        <div className="h-full w-full bg-[radial-gradient(circle_at_20%_20%,rgba(37,199,239,0.22),transparent_35%),radial-gradient(circle_at_80%_10%,rgba(56,189,248,0.16),transparent_35%),radial-gradient(circle_at_50%_80%,rgba(59,130,246,0.14),transparent_45%)]" />
      </div>

      {/* Aceternity effects placeholder */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden />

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
