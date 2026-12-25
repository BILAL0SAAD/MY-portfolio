import Navbar from "./components/NavBar";
import Hero from "./sections/Hero";
import ShowcaseSection from "./sections/ShowcaseSection";
import FeatureCards from "./sections/FeatureCards";
import Experience from "./sections/Experience";
import TechStack from "./sections/TechStack";
import Results from "./sections/Results";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";

/**
 * Removed from the template:
 *   LogoShowcase   — 11 anonymous "client" logos for clients that don't exist
 *   Testimonials   — six invented quotes attributed to real companies
 * Results takes their place: facts that can be checked against public repos.
 */
const App = () => (
  <>
    <a href="#work" className="skip-link">
      Skip to content
    </a>
    <Navbar />
    <main>
      <Hero />
      <ShowcaseSection />
      <FeatureCards />
      <Experience />
      <TechStack />
      <Results />
      <Contact />
    </main>
    <Footer />
  </>
);

export default App;
