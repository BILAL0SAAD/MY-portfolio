import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const AppShowcase = () => {
  const sectionRef = useRef(null);
  const leadRef = useRef(null);
  const secondRef = useRef(null);
  const thirdRef = useRef(null);

  useGSAP(() => {
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.8, ease: "power2.out" }
    );

    [leadRef.current, secondRef.current, thirdRef.current].forEach(
      (card, index) => {
        if (!card) return;
        gsap.fromTo(
          card,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "power3.out",
            delay: 0.12 * index,
            scrollTrigger: { trigger: card, start: "top bottom-=100" },
          }
        );
      }
    );
  }, []);

  return (
    <div id="work" ref={sectionRef} className="app-showcase">
      <div className="w-full">
        <div className="showcaselayout">
          {/* Lead project */}
          <div ref={leadRef} className="first-project-wrapper">
            <div className="image-wrapper">
              <img
                src="/images/work-sportyzone.webp"
                alt="SportyZone mobile app — home feed, stadium detail and team lineup editor"
                width="1600"
                height="1000"
                loading="eager"
                decoding="async"
              />
            </div>
            <div className="text-content">
              <h2>
                SportyZone — book a pitch, build a team, run a tournament
              </h2>
              <p className="text-white-50 md:text-xl">
                A sports facility booking platform with a social layer: live
                availability and weather, Stripe payments, a drag-and-drop team
                lineup editor, and a Node API behind it with 28 route modules
                and 30 models. Built as my graduation project, since rewritten
                on Expo Router and TypeScript.
              </p>
              <div className="project-links">
                <a
                  href="https://github.com/BILAL0SAAD/sportyzone-mobile-app"
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  Mobile app
                </a>
                <a
                  href="https://github.com/BILAL0SAAD/sports-app-backend"
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  Backend API
                </a>
              </div>
            </div>
          </div>

          <div className="project-list-wrapper overflow-hidden">
            <div className="project" ref={secondRef}>
              <div className="image-wrapper bg-[#0b0e13]">
                <img
                  src="/images/work-movieexplorer.webp"
                  alt="Movie Explorer — search results view"
                  width="1600"
                  height="1000"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <h2>Movie Explorer</h2>
              <p className="text-white-50">
                Angular 20 with standalone components and lazy routes — the
                largest chunk stays at 47&nbsp;kB. Firebase auth with a guest
                mode, favourites, and a dark theme built on design tokens.
              </p>
              <div className="project-links">
                <a
                  href="https://github.com/BILAL0SAAD/movie-explorer"
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  Source
                </a>
              </div>
            </div>

            <div className="project" ref={thirdRef}>
              <div className="image-wrapper bg-[#120e0c]">
                <img
                  src="/images/work-weddinghalls.webp"
                  alt="Wedding Halls app — venue list, venue detail and booking screens"
                  width="1600"
                  height="1000"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <h2>Wedding Halls</h2>
              <p className="text-white-50">
                React Native and Expo with typed routes. Full Arabic and English
                with proper right-to-left layout, tiered packages, and state
                that survives a restart.
              </p>
              <div className="project-links">
                <a
                  href="https://github.com/BILAL0SAAD/wedding-halls-app"
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  Source
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppShowcase;
