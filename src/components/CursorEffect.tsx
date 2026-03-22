import { useEffect, useRef, useState } from "react";

const INTERACTIVE_SELECTOR =
  "a, button, input, textarea, select, [role='button'], [data-cursor='interactive']";

const CursorEffect = () => {
  const [enabled, setEnabled] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [interactive, setInteractive] = useState(false);

  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(pointer: fine)");
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setEnabled(mediaQuery.matches && !prefersReducedMotion);

    const onPointerTypeChange = () => setEnabled(mediaQuery.matches && !prefersReducedMotion);
    mediaQuery.addEventListener("change", onPointerTypeChange);

    return () => mediaQuery.removeEventListener("change", onPointerTypeChange);
  }, []);

  useEffect(() => {
    if (!enabled || !dotRef.current || !ringRef.current) return;

    const dotEl = dotRef.current;
    const ringEl = ringRef.current;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let animationFrameId = 0;

    const moveDot = () => {
      dotEl.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
    };

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.14;
      ringY += (mouseY - ringY) * 0.14;
      ringEl.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      animationFrameId = requestAnimationFrame(animateRing);
    };

    const onMouseMove = (event: MouseEvent) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      moveDot();

      const target = event.target as HTMLElement | null;
      setInteractive(Boolean(target?.closest(INTERACTIVE_SELECTOR)));
    };

    const onMouseDown = () => setPressed(true);
    const onMouseUp = () => setPressed(false);

    moveDot();
    animationFrameId = requestAnimationFrame(animateRing);

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ringRef}
        className={`cursor-ring${interactive ? " is-interactive" : ""}${pressed ? " is-pressed" : ""}`}
      />
      <div
        ref={dotRef}
        className={`cursor-dot${interactive ? " is-interactive" : ""}${pressed ? " is-pressed" : ""}`}
      />
    </>
  );
};

export default CursorEffect;
