import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

import TitleHeader from "../components/TitleHeader";
import { techStackIcons, stackGroups } from "../constants";

// Code-split: this import is what used to drag three.js into the entry chunk.
const TechIconCardExperience = lazy(() =>
  import("../components/models/tech_logos/TechIconCardExperience")
);

function heavy3dIsWorthIt() {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(max-width: 768px)").matches) return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const conn =
    navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  if (conn && (conn.saveData || /(^|-)(slow-)?2g$/.test(conn.effectiveType || "")))
    return false;
  return true;
}

/**
 * Renders the flat logo first, and only swaps in the spinning 3D model once
 * the card is near the viewport on a device that can afford it. The logo is
 * never a blank box, so nothing pops in from nothing.
 */
const TechIcon = ({ icon }) => {
  const ref = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!heavy3dIsWorthIt()) return;
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShow(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const flat = (
    <img
      src={icon.imgPath}
      alt=""
      width="96"
      height="96"
      loading="lazy"
      decoding="async"
      className="tech-flat-logo"
    />
  );

  return (
    <div ref={ref} className="tech-icon-wrapper">
      {show ? <Suspense fallback={flat}>
        <TechIconCardExperience model={icon} />
      </Suspense> : flat}
    </div>
  );
};

const TechStack = () => {
  useGSAP(() => {
    gsap.fromTo(
      ".tech-card",
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: "#skills", start: "top center" },
      }
    );
  });

  return (
    <div id="skills" className="flex-center section-padding">
      <div className="w-full h-full md:px-10 px-5">
        <TitleHeader
          title="The stack I build with"
          sub="Day to day, these are the tools"
        />
        <div className="tech-grid">
          {techStackIcons.map((icon) => (
            <div
              key={icon.name}
              className="card-border tech-card overflow-hidden group xl:rounded-full rounded-lg"
            >
              <div className="tech-card-animated-bg" />
              <div className="tech-card-content">
                <TechIcon icon={icon} />
                <div className="padding-x w-full">
                  <p>{icon.name}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="stack-groups">
          {stackGroups.map(({ group, items }) => (
            <div key={group} className="stack-group">
              <h3>{group}</h3>
              <ul>
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TechStack;
