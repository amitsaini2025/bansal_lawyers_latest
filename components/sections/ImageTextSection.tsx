import Image from "next/image";
import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/Button";

export type ImageTextProps = {
  eyebrow?: string;
  title: string;
  body: ReactNode;
  reverse?: boolean;
  action?: {
    label: string;
    href: string;
    variant?: "primary" | "secondary" | "text" | "light" | "white-outline";
  };
  imageSrc?: string;
  imageAlt?: string;
  priority?: boolean;
  /** Head-and-shoulders photos (e.g. team portraits) — top-aligned crop like team cards */
  portraitImage?: boolean;
};

export function ImageTextSection({
  eyebrow,
  title,
  body,
  reverse = false,
  action,
  imageSrc,
  imageAlt = "Bansal Lawyers Melbourne Legal Chambers",
  priority = false,
  portraitImage = false,
}: ImageTextProps) {
  const actionVariant = action?.variant || "primary";

  return (
    <div className={`image-text${reverse ? " image-text--reverse" : ""}`}>
      <div
        className={`image-text__media${portraitImage ? " image-text__media--portrait" : ""}`}
        aria-label={imageAlt}
      >
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            fetchPriority={priority ? "high" : undefined}
            loading={priority ? "eager" : "lazy"}
            sizes="(max-width: 960px) 100vw, 50vw"
            style={{
              objectFit: "cover",
              objectPosition: portraitImage ? "top center" : "center",
            }}
          />
        ) : (
          <span style={{ margin: "auto" }}>[Image]</span>
        )}
      </div>
      <div className="image-text__content">
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2>{title}</h2>
        <div className="prose">{body}</div>
        {action && (
          <div className="image-text__action">
            <ButtonLink href={action.href} variant={actionVariant}>
              <span>{action.label}</span>
              {actionVariant !== "text" && (
                <span aria-hidden="true" style={{ display: "inline-block", marginLeft: "0.5rem" }}>
                  →
                </span>
              )}
            </ButtonLink>
          </div>
        )}
      </div>
    </div>
  );
}
