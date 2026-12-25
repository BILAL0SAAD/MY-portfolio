import { Suspense, lazy, useEffect, useRef, useState } from "react";

/**
 * Defers a 3D scene out of the initial bundle and off low-end devices.
 *
 * Why this exists: mounting a <Canvas> eagerly pulls three.js, @react-three/fiber,
 * drei and postprocessing into the first chunk the browser has to parse before
 * anything paints. Wrapping the import in React.lazy lets Vite split it into its
 * own chunk, and the IntersectionObserver below means that chunk is only ever
 * requested once the scene is about to be seen.
 *
 * It is skipped entirely when:
 *   - the viewport is phone-sized (the scene is decorative and costs the most there)
 *   - the user has asked for reduced motion
 *   - the browser reports a slow connection or Save-Data
 */

// Both scenes are code-split at these two call sites.
const HeroExperience = lazy(() =>
  import("./models/hero_models/HeroExperience")
);
const ContactExperience = lazy(() =>
  import("./models/contact/ContactExperience")
);

const SCENES = {
  hero: HeroExperience,
  contact: ContactExperience,
};

function shouldSkip3D() {
  if (typeof window === "undefined") return true;

  // Phone-sized viewports: the scene is decoration, and it is the single
  // most expensive thing on the page for the device least able to afford it.
  if (window.matchMedia("(max-width: 768px)").matches) return true;

  // Respect an explicit reduced-motion preference.
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return true;

  // Respect Save-Data and slow connections where the browser reports them.
  const conn =
    navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  if (conn) {
    if (conn.saveData) return true;
    if (/(^|-)(slow-)?2g$/.test(conn.effectiveType || "")) return true;
  }

  return false;
}

const Defer3D = ({ scene = "hero", fallback = null, rootMargin = "200px" }) => {
  const holderRef = useRef(null);
  const [show, setShow] = useState(false);
  // Decided during the first render, not in an effect. If this started `true`
  // and flipped later, the early return below would mean the holder div never
  // rendered on the first pass, holderRef would still be null when the effect
  // ran, and the observer would never attach — the scene would never load.
  const [skip] = useState(() => shouldSkip3D());

  useEffect(() => {
    if (skip) return;

    const el = holderRef.current;
    if (!el) return;

    // Older Safari and anything without IntersectionObserver: just show it.
    if (typeof IntersectionObserver === "undefined") {
      setShow(true);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShow(true);
          io.disconnect();
        }
      },
      { rootMargin }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [skip, rootMargin]);

  if (skip) return fallback;

  const Scene = SCENES[scene];

  return (
    <div ref={holderRef} className="h-full w-full">
      {show ? (
        <Suspense fallback={fallback}>
          <Scene />
        </Suspense>
      ) : (
        fallback
      )}
    </div>
  );
};

export default Defer3D;
