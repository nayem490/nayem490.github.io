import { m, useReducedMotion } from "framer-motion";
import { site } from "../data/site";
import { fadeUp, stagger } from "../lib/motion";
import { RagTrace } from "./hero/RagTrace";
import { SocialLinks } from "./hero/SocialLinks";

export function Hero() {
  const reduced = useReducedMotion();
  return (
    <section id="home" aria-labelledby="hero-title"
      className="on-dark relative overflow-hidden bg-[linear-gradient(rgb(255_255_255/0.035)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.035)_1px,transparent_1px)] bg-[size:3rem_3rem]">
      <m.div className="container-page section grid items-center gap-14 lg:grid-cols-12"
        variants={stagger} initial={reduced ? false : "hidden"} animate="visible">
        <m.div className="lg:col-span-7" variants={stagger}>
          <m.p variants={fadeUp} className="inline-flex items-center gap-2.5 rounded-full border border-line-dark bg-ink-2 px-4 py-2 text-sm font-medium text-white">
            <span className="size-2 rounded-full bg-signal" aria-hidden="true" />
            {site.availability}
          </m.p>
          <m.h1 variants={fadeUp} id="hero-title" className="mt-7 text-[2.125rem] font-semibold leading-[1.04] tracking-tight text-white! sm:text-6xl lg:text-[4.25rem]">
            {site.headline}
          </m.h1>
          <m.p variants={fadeUp} className="mt-6 max-w-xl text-lg leading-relaxed">
            I’m <span className="text-white">{site.name}</span>, a software developer focused on LLM integration,
            retrieval-augmented applications and the backend architecture that keeps them dependable.
          </m.p>
          <m.div variants={fadeUp} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#projects" className="btn btn-primary">View Projects</a>
            <a href="#contact" className="btn btn-secondary">Let’s Connect</a>
          </m.div>
          <m.div variants={fadeUp} className="mt-9"><SocialLinks /></m.div>
        </m.div>
        <m.div className="min-w-0 lg:col-span-5" variants={fadeUp}><RagTrace /></m.div>
      </m.div>
    </section>
  );
}
