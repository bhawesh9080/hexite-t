import { lazy, Suspense, useEffect, useState } from "react";
import HexiteComingSoonPage from "./pages/HexiteComingSoonPage";
import PremiumPreloader from "./components/PremiumPreloader";

const MouseTrail = lazy(() => import("./components/MouseTrail"));

export default function App() {
  const [trailEnabled, setTrailEnabled] = useState(false);

  useEffect(() => {
    const pointerMediaQuery = window.matchMedia(
      "(any-hover: hover) and (any-pointer: fine) and (min-width: 768px)"
    );

    const updateTrailState = () => {
      setTrailEnabled(pointerMediaQuery.matches);
    };

    updateTrailState();

    if (pointerMediaQuery.addEventListener) {
      pointerMediaQuery.addEventListener("change", updateTrailState);
      return () => {
        pointerMediaQuery.removeEventListener("change", updateTrailState);
      };
    }

    pointerMediaQuery.addListener(updateTrailState);
    return () => {
      pointerMediaQuery.removeListener(updateTrailState);
    };
  }, []);

  useEffect(() => {
    const className = "has-mouse-trail";
    document.documentElement.classList.toggle(className, trailEnabled);
    return () => {
      document.documentElement.classList.remove(className);
    };
  }, [trailEnabled]);

  useEffect(() => {
    if (trailEnabled) return undefined;

    const enableOnMouse = (event) => {
      if (window.innerWidth < 768) return;
      if ("pointerType" in event && event.pointerType && event.pointerType !== "mouse" && event.pointerType !== "pen") {
        return;
      }
      setTrailEnabled(true);
    };

    window.addEventListener("pointermove", enableOnMouse, {
      once: true,
      passive: true,
    });
    window.addEventListener("mousemove", enableOnMouse, {
      once: true,
      passive: true,
    });

    return () => {
      window.removeEventListener("pointermove", enableOnMouse);
      window.removeEventListener("mousemove", enableOnMouse);
    };
  }, [trailEnabled]);

  const config = {
    color: "#ffffff",
    idleAnimation: true,
    idleAnimationCount: 10,
    inverted: true,
    size: 20,
    trailCount: 18,
  };

  return (
    <>
      <PremiumPreloader brand="HEXITE" oncePerSession={!import.meta.env.DEV} />
      {trailEnabled && (
        <Suspense fallback={null}>
          <MouseTrail
            id="hexite-mouse-trail"
            style={{ position: "fixed", inset: 0, zIndex: 9998 }}
            {...config}
          />
        </Suspense>
      )}
      <HexiteComingSoonPage />
    </>
  );
}
