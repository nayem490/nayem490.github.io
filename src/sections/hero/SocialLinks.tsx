import { Mail } from "lucide-react";
import { ActionLink, mailto } from "../../components/ui/ActionLink";
import { site } from "../../data/site";

export function SocialLinks() {
  const { github, linkedin, email } = site.links;
  return (
    <div className="flex gap-3">
      <ActionLink variant="icon" label="GitHub" icon="github" href={github} />
      <ActionLink variant="icon" label="LinkedIn" icon="linkedin" href={linkedin} />
      <ActionLink variant="icon" label="Email" icon={Mail} href={mailto(email)} />
    </div>
  );
}
