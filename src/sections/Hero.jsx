import { useGSAP } from "@gsap/react";
import gsap from "gsap";

import AnimatedCounter from "../components/AnimatedCounter";
import Button from "../components/Button";
import Defer3D from "../components/Defer3D";
import { words } from "../constants";

/**
 * Static stand-in shown wherever the 3D scene is skipped (phones, reduced
 * motion, slow connections) and while its chunk is in flight. It is plain
 * markup, so it costs nothing and the space never sits empty.
 */
const StackCard = () => (
  <div className="stack-card" aria-hidden="true">
    <div className="stack-card-bar">
      <span />
      <span />
      <span />
    </div>
    <dl className="stack-card-body">
      <div>
        <dt>Backend</dt>
        <dd>ASP.NET Core · Node · SQL Server · PostgreSQL</dd>
      </div>
      <div>
        <dt>Web</dt>
        <dd>Angular · React · TypeScript</dd>
      </div>
      <div>
        <dt>Mobile</dt>
        <dd>React Native · Expo</dd>
      </div>
      <div>
        <dt>Also</dt>
        <dd>EF Core · SignalR · Stripe · Firebase · Supabase</dd>
      </div>
    </dl>
  </div>
);

const Hero = () => {
  useGSAP(() => {
    gsap.fromTo(
      ".hero-text h1",
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.12,
        duration: 0.8,
        ease: "power3.out",
      }
    );
  });

  return (
    <section id="hero" className="relative overflow-hidden">
      <div className="absolute top-0 left-0 z-10 pointer-events-none">
        <img src="/images/bg.png" alt="" width="1200" height="800" />
      </div>

      <div className="hero-layout">
        {/* LEFT: copy */}
        <header className="flex flex-col justify-center md:w-full w-screen md:px-20 px-5">
          <div className="flex flex-col gap-7">
            <div className="hero-text">
              <h1>Full-stack engineer</h1>
              <h1>
                building
                <span className="slide">
                  <span className="wrapper">
                    {words.map((word, index) => (
                      <span key={index} className="slide-word">
                        {word.text}
                      </span>
                    ))}
                  </span>
                </span>
              </h1>
              <h1>end to end.</h1>
            </div>

            <p className="hero-sub text-white-50 md:text-xl relative z-10">
              I&rsquo;m Bilal Saad. I build web and mobile products with
              ASP.NET&nbsp;Core, Angular and React&nbsp;Native &mdash; currently
              on enterprise systems at PAL4IT for clients in Saudi Arabia and
              Turkey. <strong>Open to relocation or remote.</strong>
            </p>

            <Button
              text="See my work"
              className="md:w-80 md:h-16 w-60 h-12"
              id="counter"
            />
          </div>
        </header>

        {/* RIGHT: 3D scene, deferred — static stack card wherever it is skipped */}
        <figure>
          <div className="hero-3d-layout">
            <Defer3D scene="hero" fallback={<StackCard />} />
          </div>
        </figure>
      </div>

      <AnimatedCounter />
    </section>
  );
};

export default Hero;
