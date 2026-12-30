import { Download, Mail } from "lucide-react";
import { ActionLink, mailto } from "../components/ui/ActionLink";
import { Reveal } from "../components/ui/Reveal";
import { site } from "../data/site";

export function Contact() {
  const { email, github, linkedin, resume } = site.links;
  return (
    <section id="contact" aria-labelledby="contact-title" className="section on-dark">
      <Reveal className="container-page grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <h2 id="contact-title" className="text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl">
            Have a system worth building? Let’s talk.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed">
            I’m glad to hear about AI features, backend work and product engineering where I could contribute.
          </p>
        </div>
        <div className="grid content-end gap-3 sm:grid-cols-2 lg:col-span-5">
          <ActionLink label="Email me" variant="primary" icon={Mail} href={mailto(email)} className="sm:col-span-2" />
          <ActionLink label="GitHub" icon="github" href={github} />
          <ActionLink label="LinkedIn" icon="linkedin" href={linkedin} />
          <ActionLink label="Download resume" icon={Download} href={resume} download className="sm:col-span-2" />
        </div>
      </Reveal>
    </section>
  );
}
