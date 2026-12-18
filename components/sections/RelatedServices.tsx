import Link from "next/link";
import { Section } from "@/components/sections/Section";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { megaMenuModules, type SubPageItem } from "@/lib/megaMenuData";

function RelatedServiceIcon() {
  return (
    <span className="related-service-card__icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12h6m0 0l-2.5-2.5M15 12l-2.5 2.5M5 7.5h14a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2z"
        />
      </svg>
    </span>
  );
}

export type RelatedServiceLink = {
  title: string;
  href: string;
  description: string;
};

function normalise(path: string) {
  let value = path.trim();
  if (!value.startsWith("/")) value = `/${value}`;
  if (value.length > 1 && value.endsWith("/")) value = value.slice(0, -1);
  return value.toLowerCase();
}

function labelFromHref(href: string) {
  const slug = href.split("/").filter(Boolean).pop() ?? "";
  return slug
    .split("-")
    .map((word) => {
      if (word === "art") return "ART";
      if (word === "ivo") return "IVO";
      if (word === "ndas") return "NDAs";
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(" ");
}

/** One cross-practice page where the subject matter genuinely overlaps. */
const crossPractice: Record<string, RelatedServiceLink> = {
  "/family-lawyers-melbourne/intervention-order-lawyer-melbourne": {
    title: "Intervention Order Breach Lawyer Melbourne",
    href: "/criminal-lawyers-melbourne/intervention-order-breach-lawyer-melbourne/",
    description: "A breach of an intervention order is a criminal charge, dealt with separately from the order itself.",
  },
  "/family-lawyers-melbourne/family-violence-lawyer-melbourne": {
    title: "Family Violence Criminal Lawyer Melbourne",
    href: "/criminal-lawyers-melbourne/family-violence-criminal-lawyer-melbourne/",
    description: "Criminal charges that arise alongside family violence and parenting issues.",
  },
  "/criminal-lawyers-melbourne/family-violence-criminal-lawyer-melbourne": {
    title: "Family Violence Lawyer Melbourne",
    href: "/family-lawyers-melbourne/family-violence-lawyer-melbourne/",
    description: "Parenting, safety and family law issues that sit beside a criminal charge.",
  },
  "/criminal-lawyers-melbourne/intervention-order-breach-lawyer-melbourne": {
    title: "Intervention Order Lawyer Melbourne",
    href: "/family-lawyers-melbourne/intervention-order-lawyer-melbourne/",
    description: "Applying for, responding to, or varying an intervention order.",
  },
  "/civil-lawyers-melbourne/property-related-dispute-lawyer-melbourne": {
    title: "Property Dispute Lawyer Melbourne",
    href: "/property-lawyers-melbourne/property-dispute-lawyer-melbourne/",
    description: "Lease, contract and settlement disagreements handled with the property team.",
  },
  "/civil-lawyers-melbourne/contract-dispute-lawyer-melbourne": {
    title: "Commercial Dispute Lawyer Melbourne",
    href: "/commercial-lawyers-melbourne/commercial-dispute-lawyer-melbourne/",
    description: "Business contract disputes, partner disagreements and commercial claims.",
  },
  "/civil-lawyers-melbourne/debt-dispute-lawyer-melbourne": {
    title: "Debt Recovery Lawyer Melbourne",
    href: "/commercial-lawyers-melbourne/debt-recovery-lawyer-melbourne/",
    description: "Unpaid invoices, letters of demand and commercial debt recovery.",
  },
  "/civil-lawyers-melbourne/business-related-dispute-lawyer-melbourne": {
    title: "Commercial Dispute Lawyer Melbourne",
    href: "/commercial-lawyers-melbourne/commercial-dispute-lawyer-melbourne/",
    description: "Supplier, partner and payment disputes on the commercial side of the practice.",
  },
  "/commercial-lawyers-melbourne/commercial-dispute-lawyer-melbourne": {
    title: "Civil Dispute Lawyer Melbourne",
    href: "/civil-lawyers-melbourne/civil-dispute-lawyer-melbourne/",
    description: "Notices, negotiation and civil claims when a business disagreement needs a formal step.",
  },
  "/commercial-lawyers-melbourne/debt-recovery-lawyer-melbourne": {
    title: "Debt Dispute Lawyer Melbourne",
    href: "/civil-lawyers-melbourne/debt-dispute-lawyer-melbourne/",
    description: "Disputed debts, demand letters and civil recovery steps.",
  },
  "/commercial-lawyers-melbourne/legal-notice-lawyer-melbourne": {
    title: "Legal Notice Lawyer Melbourne",
    href: "/civil-lawyers-melbourne/legal-notice-lawyer-melbourne/",
    description: "Letters of demand and breach notices prepared on the civil side of the practice.",
  },
  "/commercial-lawyers-melbourne/business-sale-purchase-lawyer-melbourne": {
    title: "Commercial Lease Lawyer Melbourne",
    href: "/property-lawyers-melbourne/commercial-lease-lawyer-melbourne/",
    description: "Lease assignments and landlord consent that often travel with a business sale.",
  },
  "/property-lawyers-melbourne/commercial-lease-lawyer-melbourne": {
    title: "Business Sale and Purchase Lawyer Melbourne",
    href: "/commercial-lawyers-melbourne/business-sale-purchase-lawyer-melbourne/",
    description: "Sale contracts and lease transfers when a business changes hands with the premises.",
  },
  "/property-lawyers-melbourne/property-dispute-lawyer-melbourne": {
    title: "Property-Related Dispute Lawyer Melbourne",
    href: "/civil-lawyers-melbourne/property-related-dispute-lawyer-melbourne/",
    description: "When a property disagreement needs formal notices, negotiation or court documents.",
  },
  "/immigration-lawyers-melbourne/character-section-501-lawyer-melbourne": {
    title: "Criminal Defence Lawyer Melbourne",
    href: "/criminal-lawyers-melbourne/criminal-defence-lawyer-melbourne/",
    description: "Criminal charges that can also affect a visa or a character decision.",
  },
  "/family-lawyers-melbourne/property-settlement-lawyer-melbourne": {
    title: "Binding Financial Agreement Lawyer Melbourne",
    href: "/family-lawyers-melbourne/binding-financial-agreement-lawyer-melbourne/",
    description: "A private financial agreement is one way to record a property settlement.",
  },
};

function toCard(item: SubPageItem): RelatedServiceLink {
  return {
    title: labelFromHref(item.href),
    href: item.href,
    description: item.description ?? "",
  };
}

export function RelatedServices({
  currentPath,
  links,
  heading = "Related services",
  intro,
  moreHeading,
  showPracticeEyebrow = true,
  wide = false,
  tone = "white",
}: {
  currentPath?: string;
  links?: RelatedServiceLink[];
  heading?: string;
  intro?: string;
  moreHeading?: string;
  showPracticeEyebrow?: boolean;
  wide?: boolean;
  tone?: "white" | "warm";
}) {
  const path = currentPath ? normalise(currentPath) : "";
  const practice = megaMenuModules.find(
    (module) =>
      normalise(module.href) === path ||
      module.subPages.some((page) => normalise(page.href) === path),
  );

  let featured: RelatedServiceLink[] = links ?? [];
  let more: RelatedServiceLink[] = [];
  let practiceName = "";
  let practiceHref = "";

  if (!links && practice && path && normalise(practice.href) !== path) {
    practiceName = labelFromHref(practice.href);
    practiceHref = practice.href.endsWith("/") ? practice.href : `${practice.href}/`;
    const index = practice.subPages.findIndex((page) => normalise(page.href) === path);
    const ordered = [
      ...practice.subPages.slice(index + 1),
      ...practice.subPages.slice(0, Math.max(index, 0)),
    ];
    const cross = crossPractice[path];
    const siblingCards = ordered.slice(0, cross ? 2 : 3).map(toCard);
    const siblingHrefs = new Set(siblingCards.map((item) => normalise(item.href)));
    featured = [
      {
        title: practiceName,
        href: practiceHref,
        description: practice.description,
      },
      ...siblingCards,
      ...(cross && !siblingHrefs.has(normalise(cross.href)) ? [cross] : []),
    ];
    const used = new Set(featured.map((item) => normalise(item.href)));
    more = practice.subPages
      .filter((page) => !used.has(normalise(page.href)) && normalise(page.href) !== path)
      .map(toCard);
  }

  if (featured.length === 0) return null;

  const introContent =
    intro ??
    (practiceName ? (
      <>
        These pages sit with our <Link href={practiceHref}>{practiceName}</Link> practice. Open a related matter
        below, or go back to the main practice page.
      </>
    ) : (
      "Related matters our Melbourne team also advises on."
    ));

  const wrapClass = wide ? "related-services-wrap related-services-wrap--wide" : "related-services-wrap";

  return (
    <Section tone={tone} id="related-services" className="related-services-section">
      <div className={wrapClass}>
        <div className="related-services-panel">
          {showPracticeEyebrow ? <span className="eyebrow">Practice network</span> : null}
          <SectionHeader title={heading} intro={introContent} />
          <div className="practice-areas-grid practice-areas-grid--related">
            {featured.map((item) => (
              <Link key={item.href} href={item.href} className="practice-card related-service-card">
                <RelatedServiceIcon />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className="related-service-card__cta">View service details</span>
              </Link>
            ))}
          </div>
          {more.length > 0 && (
            <div className={`related-more related-more--grid${moreHeading ? " related-more--section" : ""}`}>
              {moreHeading ? (
                <h3 className="related-more__title">{moreHeading}</h3>
              ) : (
                <p className="related-more__label">More in {practiceName}</p>
              )}
              <ul className="related-more__link-grid">
                {more.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href}>
                      <span>{item.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}
