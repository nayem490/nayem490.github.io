import { domAnimation, LazyMotion, MotionConfig } from "framer-motion";
import { Footer } from "./components/layout/Footer";
import { Header } from "./components/layout/Header";
import { About } from "./sections/About";
import { AiEngineering } from "./sections/AiEngineering";
import { Approach } from "./sections/Approach";
import { Contact } from "./sections/Contact";
import { Expertise } from "./sections/Expertise";
import { Hero } from "./sections/Hero";
import { Projects } from "./sections/Projects";

export default function App() {
  return (
    // LazyMotion keeps the bundle small; "user" honours the OS reduced-motion setting.
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <a href="#main" className="sr-only z-50 rounded-control bg-ink px-4 py-3 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-3">
          Skip to content
        </a>
        <Header />
        <main id="main">
          <Hero />
          <About />
          <Expertise />
          <AiEngineering />
          <Projects />
          <Approach />
          <Contact />
        </main>
        <Footer />
      </MotionConfig>
    </LazyMotion>
  );
}
