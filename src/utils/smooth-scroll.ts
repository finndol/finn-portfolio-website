import Lenis from "lenis";

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (!reducedMotion.matches) {
  const lenis = new Lenis({ autoRaf: true, anchors: true });
  reducedMotion.addEventListener("change", (event) => {
    if (event.matches) lenis.destroy();
  });
}
