import { useEffect, useMemo, useRef } from "react";

export default function MouseTrail({
  color = "#fff",
  id = "react-mouse-trail",
  idleAnimation = false,
  idleAnimationCount = 5,
  inverted = true,
  size = 20,
  trailCount = 10,
  style,
  ...props
}) {
  const trailRefs = useRef([]);
  const trailsRef = useRef([]);
  const mousePositionRef = useRef({ x: 0, y: 0 });
  const animationIdRef = useRef(0);
  const idleTimerRef = useRef(0);
  const isIdleRef = useRef(false);

  const trailIndexes = useMemo(
    () => Array.from({ length: Math.max(0, trailCount) }, (_, index) => index),
    [trailCount]
  );

  useEffect(() => {
    if (typeof window === "undefined" || trailCount <= 0) return undefined;

    trailRefs.current = trailRefs.current.slice(0, trailCount);
    trailsRef.current = Array.from({ length: trailCount }, (_, index) => {
      const scale = 1 - (1 / trailCount) * index;
      const range = size / 2 - (size / 2) * scale + 2;

      return {
        angleSpeed: 1 / trailCount,
        angleX: 0,
        angleY: 0,
        index,
        lockX: 0,
        lockY: 0,
        range,
        scale,
        x: 0,
        y: 0,
      };
    });

    trailsRef.current.forEach((trail) => {
      const dot = trailRefs.current[trail.index];
      if (!dot) return;
      dot.style.transform = `translate3d(0, 0, 0) scale(${trail.scale})`;
    });

    const lockTrail = (trail) => {
      trail.lockX = trail.x;
      trail.lockY = trail.y;
      trail.angleX = 2 * Math.PI * Math.random();
      trail.angleY = 2 * Math.PI * Math.random();
    };

    const drawTrail = (trail) => {
      if (
        idleAnimation &&
        isIdleRef.current &&
        trail.index >= trailCount - idleAnimationCount
      ) {
        trail.angleX += trail.angleSpeed;
        trail.angleY += trail.angleSpeed;
        trail.y = trail.lockY + Math.sin(trail.angleY) * trail.range;
        trail.x = trail.lockX + Math.sin(trail.angleX) * trail.range;
      }

      const dot = trailRefs.current[trail.index];
      if (!dot) return;
      
      dot.style.transform = `translate3d(${trail.x - size / 2}px, ${trail.y - size / 2}px, 0) scale(${trail.scale})`;
    };

    const draw = () => {
      let x = mousePositionRef.current.x;
      let y = mousePositionRef.current.y;

      trailsRef.current.forEach((trail, index, trails) => {
        const nextTrail = trails[index + 1] || trails[0];

        trail.x = x;
        trail.y = y;
        drawTrail(trail);

        if (!isIdleRef.current || index >= trailCount - idleAnimationCount) {
          x += (nextTrail.x - trail.x) * 0.35;
          y += (nextTrail.y - trail.y) * 0.35;
        }
      });
    };

    const animate = () => {
      draw();
      animationIdRef.current = window.requestAnimationFrame(animate);
    };

    const setIdleAnimations = () => {
      window.clearTimeout(idleTimerRef.current);

      idleTimerRef.current = window.setTimeout(() => {
        isIdleRef.current = true;
        trailsRef.current.forEach(lockTrail);
      }, trailCount * 7.5);

      isIdleRef.current = false;
    };

    const cursorListener = (event) => {
      const x = typeof event.clientX === "number" ? event.clientX : event.pageX;
      const y = typeof event.clientY === "number" ? event.clientY : event.pageY;
      mousePositionRef.current.x = x;
      mousePositionRef.current.y = y;
      setIdleAnimations();
    };

    const touchListener = (event) => {
      if (!event.touches?.length) return;
      mousePositionRef.current.x = event.touches[0].clientX;
      mousePositionRef.current.y = event.touches[0].clientY;
      setIdleAnimations();
    };

    window.addEventListener("pointermove", cursorListener, { passive: true });
    window.addEventListener("mousemove", cursorListener);
    window.addEventListener("touchmove", touchListener, { passive: true });
    animate();

    return () => {
      window.removeEventListener("pointermove", cursorListener);
      window.removeEventListener("mousemove", cursorListener);
      window.removeEventListener("touchmove", touchListener);
      window.clearTimeout(idleTimerRef.current);
      window.cancelAnimationFrame(animationIdRef.current);
    };
  }, [idleAnimation, idleAnimationCount, size, trailCount]);

  return (
    <div
      id={id}
      style={{
        position: "absolute",
        pointerEvents: "none",
        top: 0,
        left: 0,
        zIndex: 9999,
        borderRadius: 0,
        mixBlendMode: inverted ? "difference" : "unset",
        ...style,
      }}
      {...props}
    >
      {trailIndexes.map((index) => (
        <span
          key={index}
          ref={(el) => {
            trailRefs.current[index] = el;
          }}
          style={{
            position: "absolute",
            display: "block",
            borderRadius: "100%",
            transformOrigin: "center",
            transition: "transform 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
            width: `${size}px`,
            height: `${size}px`,
            backgroundColor: inverted ? "#fff" : color,
          }}
        />
      ))}
    </div>
  );
}
