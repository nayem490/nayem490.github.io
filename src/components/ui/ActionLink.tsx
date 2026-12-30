import type { ReactNode } from "react";
import type { IconSource } from "../../types";
import { cn } from "../../lib/cn";
import { Icon } from "./Icon";

interface Props {
  /** Empty or missing: rendered as a marked, non-clickable placeholder. */
  href?: string;
  /** Accessible name; also the visible text unless `iconOnly`. */
  label: string;
  variant?: "primary" | "secondary" | "icon";
  size?: "md" | "sm";
  icon?: IconSource;
  download?: boolean;
  className?: string;
  children?: ReactNode;
}

export function ActionLink({ href, label, variant = "secondary", size = "md", icon, download, className, children }: Props) {
  const iconOnly = variant === "icon";
  const classes = cn(
    iconOnly ? "icon-btn" : `btn btn-${variant}`,
    size === "sm" && "btn-sm",
    !href && "is-pending",
    className,
  );
  const content = (
    <>
      {icon && <Icon source={icon} />}
      {!iconOnly && (children ?? label)}
    </>
  );

  if (!href) {
    return (
      <span className={classes} title={`${label} link not added yet`}
        {...(iconOnly && { role: "img", "aria-label": `${label} (not added yet)` })}>
        {content}
        {!iconOnly && <span className="sr-only"> (not added yet)</span>}
      </span>
    );
  }

  const external = /^https?:/.test(href);
  return (
    <a className={classes} href={href} download={download || undefined}
      aria-label={iconOnly ? label : undefined}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}>
      {content}
    </a>
  );
}

export const mailto = (email: string) => (email ? `mailto:${email}` : "");
