import { useGSAP } from "@gsap/react";
import gsap from "gsap";

import TitleHeader from "../components/TitleHeader";
import { results } from "../constants";

/**
 * Replaces the template's six fabricated testimonials.
 * Every line here is a checkable fact about code in a public repository,
 * and each card links to that repository so it can be checked.
 */
const Results = () => {
  useGSAP(() => {
    gsap.fromTo(
      ".result-card",
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: "#results", start: "top center" },
      }
    );
  });

  return (
    <section id="results" className="flex-center section-padding">
      <div className="w-full h-full md:px-10 px-5">
        <TitleHeader
          title="What's actually in the code"
          sub="Every line below is checkable in a public repository"
        />

        <div className="result-grid">
          {results.map((item) => (
            <article key={item.project} className="card-border result-card">
              <div className="result-card-content">
                <h3>{item.project}</h3>
                <ul>
                  {item.facts.map((fact) => (
                    <li key={fact}>{fact}</li>
                  ))}
                </ul>
                <a
                  className="result-link"
                  href={item.repo}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  View the repository
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Results;
