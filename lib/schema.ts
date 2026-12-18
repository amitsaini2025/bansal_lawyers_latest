import { ajayBansalFaqSchemaEntities } from "@/lib/ajay-bansal-faqs";
import {
  INDIAN_LAWYERS_TARNEIT_PAGE_DESCRIPTION,
  INDIAN_LAWYERS_TARNEIT_PAGE_TITLE,
} from "@/lib/indian-lawyers-tarneit-seo";
import { businessDetails, siteUrl, socialLinks } from "@/lib/site";
import type { BreadcrumbItem, FaqItem } from "@/types/content";

export {
  INDIAN_LAWYERS_TARNEIT_PAGE_DESCRIPTION,
  INDIAN_LAWYERS_TARNEIT_PAGE_TITLE,
} from "@/lib/indian-lawyers-tarneit-seo";

const homeUrl = `${siteUrl}/`;
const organizationId = `${siteUrl}/#organization`;
const websiteId = `${siteUrl}/#website`;
const homeWebPageId = `${siteUrl}/#webpage`;
const homeFaqId = `${siteUrl}/#homepage-faq`;

export const HOME_PAGE_SCHEMA_TITLE =
  "Lawyers in Melbourne | Immigration, Family, Criminal & Commercial Law";
export const HOME_PAGE_SCHEMA_DESCRIPTION =
  "Explore immigration, family, criminal, commercial, property and civil law services from Bansal Lawyers in Melbourne.";

/** Canonical organization LegalService used across page JSON-LD graphs. */
function createOrganizationLegalService() {
  return {
    "@type": "LegalService" as const,
    "@id": organizationId,
    name: businessDetails.name,
    alternateName: "Bansal Lawyers Melbourne",
    url: homeUrl,
    telephone: businessDetails.nationalLine,
    email: businessDetails.email,
    address: {
      "@type": "PostalAddress" as const,
      streetAddress: businessDetails.streetAddress,
      addressLocality: businessDetails.addressLocality,
      addressRegion: businessDetails.addressRegion,
      postalCode: businessDetails.postalCode,
      addressCountry: businessDetails.addressCountry,
    },
    areaServed: {
      "@type": "City" as const,
      name: "Melbourne",
    },
  };
}

/** Homepage JSON-LD @graph: LegalService, WebSite, WebPage, FAQPage (linked entities). */
export function createHomePageGraphSchema(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      createOrganizationLegalService(),
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: homeUrl,
        name: businessDetails.name,
        publisher: { "@id": organizationId },
        inLanguage: "en-AU",
      },
      {
        "@type": "WebPage",
        "@id": homeWebPageId,
        url: homeUrl,
        name: HOME_PAGE_SCHEMA_TITLE,
        description: HOME_PAGE_SCHEMA_DESCRIPTION,
        isPartOf: { "@id": websiteId },
        about: { "@id": organizationId },
        mainEntity: { "@id": organizationId },
        hasPart: { "@id": homeFaqId },
        inLanguage: "en-AU",
      },
      {
        "@type": "FAQPage",
        "@id": homeFaqId,
        url: homeUrl,
        isPartOf: { "@id": homeWebPageId },
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text:
              item.answerText ??
              (typeof item.answer === "string" ? item.answer : ""),
          },
        })),
      },
    ],
  };
}

export function createLegalServiceSchema() {
  return {
    "@context": "https://schema.org",
    ...createOrganizationLegalService(),
  };
}

export const IMMIGRATION_LAWYERS_PAGE_TITLE =
  "Immigration Lawyers Melbourne, VIC 3000 | Bansal Lawyers";
export const IMMIGRATION_LAWYERS_PAGE_DESCRIPTION =
  "Immigration lawyers in Melbourne for visa refusals, cancellations, ART appeals, judicial review, character decisions, and citizenship refusals. Call 1300 226 725.";

/** Immigration lawyers page JSON-LD @graph (LegalService, WebPage, WebSite, breadcrumbs, team, FAQ). */
export function createImmigrationLawyersPageSchema(faqs: FaqItem[]) {
  const pageUrl = `${siteUrl}/immigration-lawyers-melbourne`;
  const pageId = `${pageUrl}#webpage`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const faqId = `${pageUrl}#faq`;
  const ajayId = `${pageUrl}#ajay-bansal`;
  const michaelId = `${pageUrl}#michael-saleh`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        ...createOrganizationLegalService(),
        employee: [{ "@id": ajayId }, { "@id": michaelId }],
      },
      {
        "@type": "WebPage",
        "@id": pageId,
        url: pageUrl,
        name: IMMIGRATION_LAWYERS_PAGE_TITLE,
        description: IMMIGRATION_LAWYERS_PAGE_DESCRIPTION,
        inLanguage: "en-AU",
        isPartOf: { "@id": websiteId },
        about: { "@id": organizationId },
        mainEntity: { "@id": organizationId },
        breadcrumb: { "@id": breadcrumbId },
        hasPart: [{ "@id": faqId }],
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: homeUrl,
        name: businessDetails.name,
        publisher: { "@id": organizationId },
        inLanguage: "en-AU",
      },
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: homeUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Immigration Lawyers Melbourne",
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "Person",
        "@id": ajayId,
        name: "Ajay Bansal",
        jobTitle: "Director & Principal Lawyer",
        email: businessDetails.email,
        worksFor: { "@id": organizationId },
        url: ajayId,
      },
      {
        "@type": "Person",
        "@id": michaelId,
        name: "Michael Saleh",
        jobTitle: "Solicitor",
        email: businessDetails.email,
        worksFor: { "@id": organizationId },
        url: michaelId,
      },
      {
        "@type": "FAQPage",
        "@id": faqId,
        url: `${pageUrl}#faqs`,
        isPartOf: { "@id": pageId },
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text:
              item.answerText ??
              (typeof item.answer === "string" ? item.answer : ""),
          },
        })),
      },
    ],
  };
}

export const INDIAN_LAWYERS_MELBOURNE_PAGE_TITLE =
  "Indian Lawyers in Melbourne: Family, Criminal, Civil & Commercial Law";
export const INDIAN_LAWYERS_MELBOURNE_PAGE_DESCRIPTION =
  "Looking for Indian lawyers in Melbourne? Bansal Lawyers assists with family, divorce, criminal, civil, commercial and property law matters. Advice in English, Hindi and Punjabi.  Contact our team.";

const INDIAN_LAWYERS_MELBOURNE_SERVICE_DESCRIPTION =
  "Legal assistance for Indian families and individuals in Melbourne across family law, divorce, criminal law, civil and debt disputes, commercial law, property and conveyancing.";

const INDIAN_LAWYERS_MELBOURNE_OFFER_CATALOG = [
  { name: "Family Lawyers for Indian Families in Melbourne", serviceType: "Family Law" },
  { name: "Indian Divorce Lawyers in Melbourne", serviceType: "Divorce Law" },
  { name: "Indian Criminal Lawyers in Melbourne", serviceType: "Criminal Law" },
  {
    name: "Civil and Debt Dispute Lawyers in Melbourne",
    serviceType: "Civil Law and Debt Recovery",
  },
  { name: "Indian Commercial Lawyers in Melbourne", serviceType: "Commercial Law" },
  {
    name: "Property and Conveyancing Lawyers in Melbourne",
    serviceType: "Property Law and Conveyancing",
  },
] as const;

const legalServiceId = `${siteUrl}/#legalservice`;

export const INDIAN_LAWYERS_GEELONG_PAGE_TITLE =
  "Indian Lawyers in Geelong: Family, Criminal, Civil & Commercial Law";
export const INDIAN_LAWYERS_GEELONG_PAGE_DESCRIPTION =
  "Looking for Indian lawyers in Geelong? Bansal Lawyers assists with family, divorce, criminal, civil, commercial and property law matters. Contact our team.";

const INDIAN_LAWYERS_GEELONG_WEBPAGE_NAME = "Indian Lawyers in Geelong";
const INDIAN_LAWYERS_GEELONG_WEBPAGE_DESCRIPTION =
  "Looking for Indian lawyers in Geelong? Bansal Lawyers assists with family, criminal, civil, commercial and property legal matters for Geelong clients.";

function createGeelongLegalServiceReference() {
  return {
    "@type": "LegalService" as const,
    "@id": legalServiceId,
    name: businessDetails.name,
    url: `${siteUrl}/`,
    areaServed: {
      "@type": "City" as const,
      name: "Melbourne",
      containedInPlace: {
        "@type": "State" as const,
        name: "Victoria",
        containedInPlace: {
          "@type": "Country" as const,
          name: "Australia",
        },
      },
    },
  };
}

/** Indian lawyers Geelong page JSON-LD @graph per service-page schema brief. */
export function createIndianLawyersGeelongPageGraphSchema(faqs: FaqItem[]) {
  const pageUrl = `${siteUrl}/indian-lawyers-geelong`;
  const pageId = `${pageUrl}#webpage`;
  const serviceId = `${pageUrl}#service`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const faqId = `${pageUrl}#faq`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      createGeelongLegalServiceReference(),
      {
        "@type": "WebPage",
        "@id": pageId,
        url: pageUrl,
        name: INDIAN_LAWYERS_GEELONG_WEBPAGE_NAME,
        description: INDIAN_LAWYERS_GEELONG_WEBPAGE_DESCRIPTION,
        isPartOf: { "@id": websiteId },
        about: { "@id": serviceId },
        breadcrumb: { "@id": breadcrumbId },
        mainEntity: { "@id": faqId },
      },
      {
        "@type": "Service",
        "@id": serviceId,
        name: "Legal Services for Indian Clients in Geelong",
        serviceType: ["Family Law", "Criminal Law", "Civil Law", "Commercial Law", "Property Law"],
        provider: { "@id": legalServiceId },
        areaServed: {
          "@type": "City",
          name: "Geelong",
          containedInPlace: {
            "@type": "State",
            name: "Victoria",
            containedInPlace: {
              "@type": "Country",
              name: "Australia",
            },
          },
        },
        url: pageUrl,
      },
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${siteUrl}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: INDIAN_LAWYERS_GEELONG_WEBPAGE_NAME,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": faqId,
        url: pageUrl,
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text:
              item.answerText ??
              (typeof item.answer === "string" ? item.answer : ""),
          },
        })),
      },
    ],
  };
}

export const INDIAN_LAWYERS_SHEPPARTON_PAGE_TITLE =
  "Indian Lawyers in Shepparton: Family, Criminal, Civil & Commercial Law";
export const INDIAN_LAWYERS_SHEPPARTON_PAGE_DESCRIPTION =
  "Looking for Indian lawyers in Shepparton? Bansal Lawyers assists with family, divorce, criminal, civil, commercial and property law matters. Contact our team.";

const INDIAN_LAWYERS_SHEPPARTON_SERVICE_DESCRIPTION =
  "Bansal Lawyers provides legal assistance to individuals, Indian families and business owners in Shepparton across family, divorce, criminal, civil, commercial, property and immigration law matters. Consultations are available by phone and video, with legal communication in English, Hindi and Punjabi, subject to availability.";

/** Indian lawyers Shepparton page JSON-LD @graph per content brief. */
export function createIndianLawyersSheppartonPageGraphSchema(faqs: FaqItem[]) {
  const pageUrl = `${siteUrl}/indian-lawyers-shepparton`;
  const pageId = `${pageUrl}#webpage`;
  const serviceId = `${pageUrl}#service`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const faqId = `${pageUrl}#faq`;
  const ajayProfileUrl = `${siteUrl}/about/ajay-bansal`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LegalService",
        "@id": legalServiceId,
        name: businessDetails.name,
        url: homeUrl,
        telephone: ["+61 1300 226 725", "+61 422 905 860"],
        email: businessDetails.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: businessDetails.streetAddress,
          addressLocality: businessDetails.addressLocality,
          addressRegion: businessDetails.addressRegion,
          postalCode: businessDetails.postalCode,
          addressCountry: businessDetails.addressCountry,
        },
        areaServed: {
          "@type": "City",
          name: "Shepparton",
          containedInPlace: {
            "@type": "State",
            name: "Victoria",
          },
        },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+61 1300 226 725",
          email: businessDetails.email,
          contactType: "Legal enquiries",
          availableLanguage: ["English", "Hindi", "Punjabi"],
        },
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "09:30",
          closes: "18:00",
        },
        employee: {
          "@type": "Person",
          name: "Ajay Bansal",
          jobTitle: "Director and Principal Lawyer",
          url: ajayProfileUrl,
        },
      },
      {
        "@type": "Service",
        "@id": serviceId,
        name: "Legal Services for Indian Clients in Shepparton",
        serviceType: [
          "Family Law",
          "Divorce Law",
          "Criminal Law",
          "Civil Law",
          "Commercial Law",
          "Property Law",
          "Immigration Law",
          "Wills and Estates",
        ],
        description: INDIAN_LAWYERS_SHEPPARTON_SERVICE_DESCRIPTION,
        provider: { "@id": legalServiceId },
        areaServed: {
          "@type": "City",
          name: "Shepparton",
          containedInPlace: {
            "@type": "State",
            name: "Victoria",
          },
        },
      },
      {
        "@type": "WebPage",
        "@id": pageId,
        url: pageUrl,
        name: INDIAN_LAWYERS_SHEPPARTON_PAGE_TITLE,
        description: INDIAN_LAWYERS_SHEPPARTON_PAGE_DESCRIPTION,
        inLanguage: "en-AU",
        about: { "@id": serviceId },
        mainEntity: { "@id": serviceId },
        publisher: { "@id": legalServiceId },
        breadcrumb: { "@id": breadcrumbId },
      },
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: homeUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Indian Lawyers in Shepparton",
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": faqId,
        url: pageUrl,
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text:
              item.answerText ??
              (typeof item.answer === "string" ? item.answer : ""),
          },
        })),
      },
    ],
  };
}

export const INDIAN_LAWYERS_BALLARAT_PAGE_TITLE =
  "Indian Lawyers in Ballarat: Family, Criminal, Civil & Commercial Law";
export const INDIAN_LAWYERS_BALLARAT_PAGE_DESCRIPTION =
  "Looking for Indian lawyers in Ballarat? Bansal Lawyers assists with family, divorce, criminal, civil, commercial and property law matters. Contact our team.";

function createBallaratLegalServiceReference() {
  return {
    "@type": "LegalService" as const,
    "@id": legalServiceId,
    name: businessDetails.name,
    url: homeUrl,
    areaServed: {
      "@type": "City" as const,
      name: "Ballarat",
      containedInPlace: {
        "@type": "State" as const,
        name: "Victoria",
      },
    },
  };
}

/** Indian lawyers Ballarat page JSON-LD @graph per service-page schema brief. */
export function createIndianLawyersBallaratPageGraphSchema(faqs: FaqItem[]) {
  const pageUrl = `${siteUrl}/indian-lawyers-ballarat`;
  const pageId = `${pageUrl}#webpage`;
  const serviceId = `${pageUrl}#service`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const faqId = `${pageUrl}#faq`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      createBallaratLegalServiceReference(),
      {
        "@type": "Service",
        "@id": serviceId,
        name: "Indian Legal Services in Ballarat",
        serviceType: [
          "Family Law",
          "Divorce Law",
          "Criminal Law",
          "Civil Law",
          "Commercial Law",
          "Property Law",
        ],
        provider: { "@id": legalServiceId },
        areaServed: {
          "@type": "City",
          name: "Ballarat",
          containedInPlace: {
            "@type": "State",
            name: "Victoria",
          },
        },
      },
      {
        "@type": "WebPage",
        "@id": pageId,
        url: pageUrl,
        name: INDIAN_LAWYERS_BALLARAT_PAGE_TITLE,
        description: INDIAN_LAWYERS_BALLARAT_PAGE_DESCRIPTION,
        isPartOf: { "@id": websiteId },
        about: { "@id": serviceId },
        breadcrumb: { "@id": breadcrumbId },
        mainEntity: { "@id": faqId },
      },
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: homeUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Indian Lawyers in Ballarat",
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": faqId,
        url: pageUrl,
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text:
              item.answerText ??
              (typeof item.answer === "string" ? item.answer : ""),
          },
        })),
      },
    ],
  };
}

export const INDIAN_LAWYERS_BENDIGO_PAGE_TITLE =
  "Indian Lawyers in Bendigo: Family, Criminal, Civil & Commercial Law";
export const INDIAN_LAWYERS_BENDIGO_PAGE_DESCRIPTION =
  "Looking for Indian lawyers in Bendigo? Bansal Lawyers assists with family, divorce, criminal, civil, commercial and property law matters. Contact our team.";

const INDIAN_LAWYERS_BENDIGO_SERVICE_DESCRIPTION =
  "Bansal Lawyers provides legal advice and assistance to clients in Bendigo through phone and secure video consultations, covering family, divorce, criminal, civil, commercial and property matters.";

/** Indian lawyers Bendigo page JSON-LD @graph per content brief. */
export function createIndianLawyersBendigoPageGraphSchema(faqs: FaqItem[]) {
  const pageUrl = `${siteUrl}/indian-lawyers-bendigo`;
  const pageId = `${pageUrl}#webpage`;
  const serviceId = `${pageUrl}#service`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const faqId = `${pageUrl}#faq`;
  const melbourneOfficeAddress = {
    "@type": "PostalAddress" as const,
    streetAddress: businessDetails.streetAddress,
    addressLocality: businessDetails.addressLocality,
    addressRegion: businessDetails.addressRegion,
    postalCode: businessDetails.postalCode,
    addressCountry: businessDetails.addressCountry,
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LegalService",
        "@id": legalServiceId,
        name: businessDetails.name,
        url: homeUrl,
        telephone: ["1300 226 725", "+61 422 905 860"],
        email: businessDetails.email,
        address: melbourneOfficeAddress,
        areaServed: {
          "@type": "City",
          name: "Bendigo",
          containedInPlace: {
            "@type": "State",
            name: "Victoria",
          },
        },
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "09:30",
          closes: "18:00",
        },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+61 422 905 860",
          email: businessDetails.email,
          contactType: "Legal enquiries",
          availableLanguage: ["en", "hi", "pa"],
        },
      },
      {
        "@type": "WebPage",
        "@id": pageId,
        url: pageUrl,
        name: INDIAN_LAWYERS_BENDIGO_PAGE_TITLE,
        description: INDIAN_LAWYERS_BENDIGO_PAGE_DESCRIPTION,
        inLanguage: "en-AU",
        about: { "@id": legalServiceId },
        mainEntity: { "@id": serviceId },
        breadcrumb: { "@id": breadcrumbId },
      },
      {
        "@type": "Service",
        "@id": serviceId,
        name: "Legal Services for Clients in Bendigo",
        serviceType: [
          "Family Law",
          "Divorce Law",
          "Criminal Law",
          "Civil Law",
          "Debt Disputes",
          "Commercial Law",
          "Property Law",
          "Conveyancing-related Legal Advice",
        ],
        description: INDIAN_LAWYERS_BENDIGO_SERVICE_DESCRIPTION,
        provider: { "@id": legalServiceId },
        areaServed: {
          "@type": "City",
          name: "Bendigo",
          containedInPlace: {
            "@type": "State",
            name: "Victoria",
          },
        },
        availableChannel: [
          {
            "@type": "ServiceChannel",
            name: "Phone Consultation",
          },
          {
            "@type": "ServiceChannel",
            name: "Video Consultation",
          },
          {
            "@type": "ServiceChannel",
            name: "In-person Consultation at Melbourne Office",
            serviceLocation: {
              "@type": "Place",
              name: "Bansal Lawyers Melbourne Office",
              address: melbourneOfficeAddress,
            },
          },
        ],
      },
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: homeUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Indian Lawyers in Bendigo",
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": faqId,
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text:
              item.answerText ??
              (typeof item.answer === "string" ? item.answer : ""),
          },
        })),
      },
    ],
  };
}

const tarneitAreaServed = {
  "@type": "Place" as const,
  name: "Tarneit, Victoria, Australia",
};

const tarneitPracticeServices = [
  { id: "family-law", name: "Family Law Services in Tarneit", serviceType: "Family Law" },
  { id: "divorce-law", name: "Divorce Law Services in Tarneit", serviceType: "Divorce Law" },
  { id: "criminal-law", name: "Criminal Law Services in Tarneit", serviceType: "Criminal Law" },
  { id: "civil-law", name: "Civil Law Services in Tarneit", serviceType: "Civil Law" },
  { id: "commercial-law", name: "Commercial Law Services in Tarneit", serviceType: "Commercial Law" },
  { id: "property-law", name: "Property Law Services in Tarneit", serviceType: "Property Law" },
] as const;

/** Indian lawyers Tarneit page JSON-LD @graph per content brief. */
export function createIndianLawyersTarneitPageGraphSchema(faqs: FaqItem[]) {
  const pageUrl = `${siteUrl}/indian-lawyers-tarneit`;
  const pageId = `${pageUrl}#webpage`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const faqId = `${pageUrl}#faq`;
  const melbourneOfficeAddress = {
    "@type": "PostalAddress" as const,
    streetAddress: businessDetails.streetAddress,
    addressLocality: businessDetails.addressLocality,
    addressRegion: businessDetails.addressRegion,
    postalCode: businessDetails.postalCode,
    addressCountry: businessDetails.addressCountry,
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LegalService",
        "@id": legalServiceId,
        name: businessDetails.name,
        url: homeUrl,
        telephone: businessDetails.nationalLine,
        email: businessDetails.email,
        address: melbourneOfficeAddress,
        contactPoint: {
          "@type": "ContactPoint",
          telephone: businessDetails.nationalLine,
          email: businessDetails.email,
          contactType: "customer service",
          availableLanguage: ["English", "Hindi", "Punjabi"],
        },
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "09:30",
          closes: "18:00",
        },
      },
      ...tarneitPracticeServices.map((service) => ({
        "@type": "Service" as const,
        "@id": `${pageUrl}#${service.id}`,
        name: service.name,
        serviceType: service.serviceType,
        provider: { "@id": legalServiceId },
        areaServed: tarneitAreaServed,
      })),
      {
        "@type": "WebPage",
        "@id": pageId,
        url: pageUrl,
        name: INDIAN_LAWYERS_TARNEIT_PAGE_TITLE,
        description: INDIAN_LAWYERS_TARNEIT_PAGE_DESCRIPTION,
        inLanguage: "en-AU",
        about: { "@id": legalServiceId },
        breadcrumb: { "@id": breadcrumbId },
        mainEntity: { "@id": legalServiceId },
      },
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: homeUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Indian Lawyers in Tarneit",
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": faqId,
        url: pageUrl,
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text:
              item.answerText ??
              (typeof item.answer === "string" ? item.answer : ""),
          },
        })),
      },
    ],
  };
}

/** Indian lawyers Melbourne page JSON-LD @graph per service-page schema brief. */
export function createIndianLawyersMelbournePageGraphSchema(
  faqs: FaqItem[],
  pagePath = "/indian-lawyers-melbourne",
) {
  const normalizedPath = pagePath.startsWith("/") ? pagePath : `/${pagePath}`;
  const pageUrl = `${siteUrl}${normalizedPath}`;
  const pageId = `${pageUrl}#webpage`;
  const serviceId = `${pageUrl}#service`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const faqId = `${pageUrl}#faq`;

  const faqSchemaEntities = faqs
    .filter((item) =>
      [
        "Can I divorce in Australia if I married in India?",
        "Will Australia recognise a divorce I got in India?",
        "Is my property in India included in an Australian property settlement?",
        "How long do I have to apply for a property settlement after a divorce?",
      ].includes(item.question),
    )
    .map((item) => ({
      "@type": "Question" as const,
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer" as const,
        text:
          item.answerText ??
          (typeof item.answer === "string" ? item.answer : ""),
      },
    }));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": pageId,
        url: pageUrl,
        name: INDIAN_LAWYERS_MELBOURNE_PAGE_TITLE,
        description: INDIAN_LAWYERS_MELBOURNE_PAGE_DESCRIPTION,
        inLanguage: "en-AU",
        isPartOf: { "@id": websiteId },
        about: { "@id": legalServiceId },
        mainEntity: { "@id": serviceId },
        hasPart: { "@id": faqId },
        breadcrumb: { "@id": breadcrumbId },
      },
      {
        "@type": "LegalService",
        "@id": legalServiceId,
        name: businessDetails.name,
        url: homeUrl,
        telephone: [businessDetails.nationalLine, businessDetails.phone],
        email: businessDetails.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: businessDetails.streetAddress,
          addressLocality: businessDetails.addressLocality,
          addressRegion: businessDetails.addressRegion,
          postalCode: businessDetails.postalCode,
          addressCountry: businessDetails.addressCountry,
        },
        areaServed: {
          "@type": "City",
          name: "Melbourne",
          containedInPlace: {
            "@type": "State",
            name: "Victoria",
          },
        },
        parentOrganization: { "@id": organizationId },
      },
      {
        "@type": "Service",
        "@id": serviceId,
        name: "Indian Legal Services in Melbourne",
        serviceType: "Legal services for Indian families and individuals",
        description: INDIAN_LAWYERS_MELBOURNE_SERVICE_DESCRIPTION,
        provider: { "@id": legalServiceId },
        areaServed: {
          "@type": "City",
          name: "Melbourne",
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Legal Services for Indian Families and Individuals in Melbourne",
          itemListElement: INDIAN_LAWYERS_MELBOURNE_OFFER_CATALOG.map((offer) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: offer.name,
              serviceType: offer.serviceType,
            },
          })),
        },
      },
      {
        "@type": "FAQPage",
        "@id": faqId,
        url: pageUrl,
        name: "Frequently Asked Questions – Indian Lawyers in Melbourne",
        inLanguage: "en-AU",
        isPartOf: { "@id": pageId },
        mainEntity: faqSchemaEntities,
      },
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement:
          normalizedPath === "/indian-lawyers-melbourne/review"
            ? [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Home",
                  item: homeUrl,
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Indian Lawyers in Melbourne",
                  item: `${siteUrl}/indian-lawyers-melbourne`,
                },
                {
                  "@type": "ListItem",
                  position: 3,
                  name: "Content review",
                  item: pageUrl,
                },
              ]
            : [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Home",
                  item: homeUrl,
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Indian Lawyers in Melbourne",
                  item: pageUrl,
                },
              ],
      },
    ],
  };
}

const INDIAN_LAWYERS_MELBOURNE_TAB2_SERVICE_NODES = [
  {
    fragment: "family-law",
    name: "Family Law Services in Melbourne",
    serviceType: "Family Law",
    urlPath: "/family-lawyers-melbourne",
  },
  {
    fragment: "divorce-law",
    name: "Divorce Law Services in Melbourne",
    serviceType: "Divorce Law",
    urlPath: "/family-lawyers-melbourne/divorce-lawyer-melbourne",
  },
  {
    fragment: "criminal-law",
    name: "Criminal Law Services in Melbourne",
    serviceType: "Criminal Law",
    urlPath: "/criminal-lawyers-melbourne",
  },
  {
    fragment: "civil-law",
    name: "Civil and Debt Dispute Services in Melbourne",
    serviceType: "Civil Law and Debt Recovery",
    urlPath: "/civil-lawyers-melbourne",
  },
  {
    fragment: "commercial-law",
    name: "Commercial Law Services in Melbourne",
    serviceType: "Commercial Law",
    urlPath: "/commercial-lawyers-melbourne",
  },
  {
    fragment: "property-law",
    name: "Property and Conveyancing Services in Melbourne",
    serviceType: "Property Law and Conveyancing",
    urlPath: "/property-lawyers-melbourne",
  },
  {
    fragment: "immigration-law",
    name: "Immigration Law Services in Melbourne",
    serviceType: "Immigration Law",
    urlPath: "/immigration-lawyers-melbourne",
  },
  {
    fragment: "wills-law",
    name: "Wills and Estate Planning Services in Melbourne",
    serviceType: "Wills and Estates",
    urlPath: "/wills-lawyers-melbourne",
  },
] as const;

const INDIAN_LAWYERS_MELBOURNE_CANONICAL_PATH = "/indian-lawyers-melbourne";

/** Tab 2 JSON-LD @graph for Indian lawyers Melbourne (review / publish brief). */
export function createIndianLawyersMelbourneTab2PageGraphSchema(
  faqs: FaqItem[],
  pagePath = "/indian-lawyers-melbourne",
) {
  const normalizedPath = pagePath.startsWith("/") ? pagePath : `/${pagePath}`;
  const canonicalHubUrl = `${siteUrl}${INDIAN_LAWYERS_MELBOURNE_CANONICAL_PATH}`;
  const pageUrl = canonicalHubUrl;
  const pageId = `${pageUrl}#webpage`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const faqId = `${pageUrl}#faq`;
  const reviewPageUrl =
    normalizedPath === "/indian-lawyers-melbourne/review"
      ? `${siteUrl}${normalizedPath}`
      : null;

  const faqSchemaEntities = faqs.map((item) => ({
    "@type": "Question" as const,
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer" as const,
      text:
        item.answerText ?? (typeof item.answer === "string" ? item.answer : ""),
    },
  }));

  const serviceNodes = INDIAN_LAWYERS_MELBOURNE_TAB2_SERVICE_NODES.map((service) => {
    const serviceAnchorId = `${canonicalHubUrl}#${service.fragment}`;
    return {
      "@type": "Service" as const,
      "@id": serviceAnchorId,
      name: service.name,
      serviceType: service.serviceType,
      url: `${siteUrl}${service.urlPath}`,
      provider: { "@id": legalServiceId },
      areaServed: { "@type": "City" as const, name: "Melbourne" },
    };
  });

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LegalService",
        "@id": legalServiceId,
        name: businessDetails.name,
        url: homeUrl,
        telephone: [businessDetails.nationalLine, businessDetails.phone],
        email: businessDetails.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: businessDetails.streetAddress,
          addressLocality: businessDetails.addressLocality,
          addressRegion: businessDetails.addressRegion,
          postalCode: businessDetails.postalCode,
          addressCountry: businessDetails.addressCountry,
        },
        areaServed: {
          "@type": "City",
          name: "Melbourne",
          containedInPlace: {
            "@type": "State",
            name: "Victoria",
          },
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: businessDetails.nationalLine,
            email: businessDetails.email,
            contactType: "customer service",
            availableLanguage: ["English", "Hindi", "Punjabi"],
          },
          {
            "@type": "ContactPoint",
            telephone: businessDetails.phone,
            email: businessDetails.email,
            contactType: "customer service",
            description: "Mobile",
            availableLanguage: ["English", "Hindi", "Punjabi"],
          },
        ],
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "09:30",
          closes: "18:00",
        },
        sameAs: [
          socialLinks.linkedin,
          socialLinks.facebook,
          socialLinks.instagram,
          socialLinks.twitter,
          socialLinks.youtube,
        ],
      },
      ...serviceNodes,
      {
        "@type": "WebPage",
        "@id": pageId,
        url: pageUrl,
        name: INDIAN_LAWYERS_MELBOURNE_PAGE_TITLE,
        description: INDIAN_LAWYERS_MELBOURNE_PAGE_DESCRIPTION,
        inLanguage: "en-AU",
        about: { "@id": legalServiceId },
        breadcrumb: { "@id": breadcrumbId },
        mainEntity: { "@id": legalServiceId },
      },
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: reviewPageUrl
          ? [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: homeUrl,
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Indian Lawyers in Melbourne",
                item: canonicalHubUrl,
              },
              {
                "@type": "ListItem",
                position: 3,
                name: "Content review",
                item: reviewPageUrl,
              },
            ]
          : [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: homeUrl,
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Indian Lawyers in Melbourne",
                item: canonicalHubUrl,
              },
            ],
      },
      {
        "@type": "FAQPage",
        "@id": faqId,
        url: pageUrl,
        mainEntity: faqSchemaEntities,
      },
    ],
  };
}

export const CRIMINAL_LAWYERS_MELBOURNE_PAGE_TITLE =
  "Indian Criminal Lawyers in Melbourne | Criminal Defence & Court Representation";
export const CRIMINAL_LAWYERS_MELBOURNE_PAGE_DESCRIPTION =
  "Need a criminal lawyer in Melbourne? Bansal Lawyers provides criminal defence advice and representation for summary offences, traffic matters, bail applications and court hearings. Legal assistance in English, Hindi and Punjabi. Contact our team today to discuss your legal needs.";

const CRIMINAL_SERVICE_DESCRIPTION =
  "Bansal Lawyers provides criminal defence legal advice and representation in Melbourne, assisting with Magistrates' Court matters, bail applications, police interviews, traffic offences, licence suspensions, assault and property offences, intervention order breaches and criminal appeals. Legal assistance is available in English, Hindi and Punjabi.";

/** Criminal lawyers Melbourne hub JSON-LD @graph: WebPage, Service, BreadcrumbList, FAQPage. */
export function createCriminalLawyersMelbournePageGraphSchema(faqs: FaqItem[]) {
  const pageUrl = `${siteUrl}/criminal-lawyers-melbourne`;
  const pageId = `${pageUrl}#webpage`;
  const serviceId = `${pageUrl}#service`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const faqId = `${pageUrl}#faq`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": pageId,
        url: pageUrl,
        name: CRIMINAL_LAWYERS_MELBOURNE_PAGE_TITLE,
        description: CRIMINAL_LAWYERS_MELBOURNE_PAGE_DESCRIPTION,
        inLanguage: "en-AU",
        isPartOf: { "@id": websiteId },
        about: { "@id": serviceId },
        mainEntity: { "@id": serviceId },
        breadcrumb: { "@id": breadcrumbId },
      },
      {
        "@type": "Service",
        "@id": serviceId,
        name: "Criminal Defence Legal Services in Melbourne",
        serviceType: [
          "Criminal Defence Legal Advice",
          "Criminal Court Representation",
          "Magistrates' Court Representation",
          "Bail Applications",
          "Police Interview Legal Advice",
          "Traffic Offence Legal Services",
          "Intervention Order Breach Defence",
          "Assault Charge Defence",
          "Criminal Appeals",
          "Plea in Mitigation Representation",
        ],
        url: pageUrl,
        description: CRIMINAL_SERVICE_DESCRIPTION,
        provider: { "@id": organizationId },
        areaServed: [
          { "@type": "City", name: "Melbourne" },
          { "@type": "AdministrativeArea", name: "Victoria" },
        ],
      },
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: homeUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Indian Criminal Lawyers in Melbourne",
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": faqId,
        url: pageUrl,
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text:
              item.answerText ??
              (typeof item.answer === "string" ? item.answer : ""),
          },
        })),
      },
    ],
  };
}

export const CRIMINAL_DEFENCE_LAWYER_MELBOURNE_PAGE_TITLE =
  "Criminal Defence Lawyer Melbourne CBD | Police & Court Help";
export const CRIMINAL_DEFENCE_LAWYER_MELBOURNE_PAGE_DESCRIPTION =
  "Facing criminal charges in Victoria? Get clear advice on police interviews, bail and court from Bansal Lawyers, Collins Street. Book a consultation.";

const CRIMINAL_DEFENCE_LAWYER_MELBOURNE_SERVICE_DESCRIPTION =
  "Bansal Lawyers provides criminal defence legal advice and representation in Melbourne CBD, assisting with police interviews, bail applications, charge sheets, Magistrates' Court representation, traffic and assault charges, and related criminal proceedings across Victoria.";

/** Criminal defence lawyer Melbourne service page JSON-LD @graph. */
export function createCriminalDefenceLawyerMelbournePageGraphSchema() {
  const pageUrl = `${siteUrl}/criminal-lawyers-melbourne/criminal-defence-lawyer-melbourne`;
  const pageId = `${pageUrl}#webpage`;
  const serviceId = `${pageUrl}#service`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": pageId,
        url: pageUrl,
        name: CRIMINAL_DEFENCE_LAWYER_MELBOURNE_PAGE_TITLE,
        description: CRIMINAL_DEFENCE_LAWYER_MELBOURNE_PAGE_DESCRIPTION,
        inLanguage: "en-AU",
        isPartOf: { "@id": websiteId },
        about: { "@id": serviceId },
        mainEntity: { "@id": serviceId },
        breadcrumb: { "@id": breadcrumbId },
      },
      {
        "@type": "Service",
        "@id": serviceId,
        name: "Criminal Defence Lawyer Melbourne",
        serviceType: [
          "Criminal Defence Legal Advice",
          "Police Interview Legal Advice",
          "Bail Applications",
          "Magistrates' Court Representation",
          "Criminal Charge Legal Advice",
          "Plea in Mitigation Representation",
        ],
        url: pageUrl,
        description: CRIMINAL_DEFENCE_LAWYER_MELBOURNE_SERVICE_DESCRIPTION,
        provider: { "@id": organizationId },
        areaServed: [
          { "@type": "City", name: "Melbourne" },
          { "@type": "AdministrativeArea", name: "Victoria" },
        ],
      },
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: homeUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Criminal Lawyers Melbourne",
            item: `${siteUrl}/criminal-lawyers-melbourne`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Criminal Defence Lawyer Melbourne",
            item: pageUrl,
          },
        ],
      },
    ],
  };
}

export const FAMILY_LAWYERS_MELBOURNE_PAGE_TITLE =
  "Indian Family Lawyers in Melbourne | Hindi & Punjabi Speaking Legal Help";
export const FAMILY_LAWYERS_MELBOURNE_PAGE_DESCRIPTION =
  "Need a family lawyer in Melbourne? Bansal Lawyers provides legal advice and representation for divorce, parenting arrangements, property settlements, consent orders and family violence matters. Legal assistance in English, Hindi and Punjabi. Contact our team today to discuss your family law needs.";

const FAMILY_LAWYERS_MELBOURNE_SERVICE_DESCRIPTION =
  "Bansal Lawyers provides family law advice and representation in Melbourne, assisting with divorce and separation, parenting arrangements, child custody, property settlements, spousal maintenance, consent orders, binding financial agreements and family violence intervention orders. The firm also assists with matters involving marriages registered in India and provides legal assistance in English, Hindi and Punjabi.";

/** Family lawyers Melbourne hub JSON-LD @graph. */
export function createFamilyLawyersMelbournePageGraphSchema(faqs: FaqItem[]) {
  const pageUrl = `${siteUrl}/family-lawyers-melbourne`;
  const pageId = `${pageUrl}#webpage`;
  const serviceId = `${pageUrl}#service`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const faqId = `${pageUrl}#faq`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      createOrganizationLegalService(),
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: homeUrl,
        name: businessDetails.name,
        publisher: { "@id": organizationId },
        inLanguage: "en-AU",
      },
      {
        "@type": "WebPage",
        "@id": pageId,
        url: pageUrl,
        name: FAMILY_LAWYERS_MELBOURNE_PAGE_TITLE,
        description: FAMILY_LAWYERS_MELBOURNE_PAGE_DESCRIPTION,
        inLanguage: "en-AU",
        isPartOf: { "@id": websiteId },
        about: { "@id": serviceId },
        mainEntity: { "@id": serviceId },
        publisher: { "@id": organizationId },
        breadcrumb: { "@id": breadcrumbId },
      },
      {
        "@type": "Service",
        "@id": serviceId,
        name: "Family Law Legal Services in Melbourne",
        serviceType: [
          "Divorce and Separation",
          "Indian Divorce Legal Services",
          "Parenting Arrangements",
          "Child Custody and Parenting Orders",
          "Property Settlement After Separation",
          "Property Division",
          "Spousal Maintenance",
          "Financial Support After Separation",
          "Family Law Consent Orders",
          "Parenting Consent Orders",
          "Property Consent Orders",
          "Binding Financial Agreements",
          "Prenuptial and Postnuptial Agreements",
          "Family Violence Legal Advice",
          "Family Violence Intervention Orders",
          "Intervention Order Applications and Responses",
        ],
        url: pageUrl,
        description: FAMILY_LAWYERS_MELBOURNE_SERVICE_DESCRIPTION,
        provider: { "@id": organizationId },
        areaServed: [
          { "@type": "City", name: "Melbourne" },
          { "@type": "AdministrativeArea", name: "Victoria" },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Family Law Services in Melbourne",
          itemListElement: [
            {
              "@type": "OfferCatalog",
              name: "Divorce and Separation",
              itemListElement: [
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Divorce and Separation Legal Services",
                    url: `${pageUrl}/divorce-lawyer-melbourne`,
                  },
                },
              ],
            },
            {
              "@type": "OfferCatalog",
              name: "Parenting Arrangements and Child Custody",
              itemListElement: [
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Parenting Arrangements and Child Custody Legal Services",
                    url: `${pageUrl}/child-custody-lawyer-melbourne`,
                  },
                },
              ],
            },
            {
              "@type": "OfferCatalog",
              name: "Property Settlement",
              itemListElement: [
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Property Settlement After Separation",
                    url: `${pageUrl}/property-settlement-lawyer-melbourne`,
                  },
                },
              ],
            },
            {
              "@type": "OfferCatalog",
              name: "Spousal Maintenance",
              itemListElement: [
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Spousal Maintenance Legal Services",
                    url: `${pageUrl}/spousal-maintenance-lawyer-melbourne`,
                  },
                },
              ],
            },
            {
              "@type": "OfferCatalog",
              name: "Consent Orders",
              itemListElement: [
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Family Law Consent Orders",
                    url: `${pageUrl}/consent-orders-lawyer-melbourne`,
                  },
                },
              ],
            },
            {
              "@type": "OfferCatalog",
              name: "Binding Financial Agreements",
              itemListElement: [
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Binding Financial Agreements",
                    url: `${pageUrl}/binding-financial-agreement-lawyer-melbourne`,
                  },
                },
              ],
            },
            {
              "@type": "OfferCatalog",
              name: "Family Violence and Intervention Orders",
              itemListElement: [
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Family Violence and Intervention Order Legal Services",
                    url: `${pageUrl}/family-violence-lawyer-melbourne`,
                  },
                },
              ],
            },
          ],
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: homeUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Indian Family Lawyers in Melbourne",
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": faqId,
        url: pageUrl,
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text:
              item.answerText ??
              (typeof item.answer === "string" ? item.answer : ""),
          },
        })),
      },
    ],
  };
}

export const COMMERCIAL_LAWYERS_MELBOURNE_PAGE_TITLE =
  "Indian Commercial Lawyers in Melbourne | Hindi & Punjabi Speaking Legal Help";
export const COMMERCIAL_LAWYERS_MELBOURNE_PAGE_DESCRIPTION =
  "Need Indian Commercial Lawyers in Melbourne? Get guidance on business agreements, contract reviews, commercial disputes and debt recovery. Book a consultation.";

const COMMERCIAL_LAWYERS_MELBOURNE_SERVICE_DESCRIPTION =
  "Commercial legal assistance for businesses, business owners, entrepreneurs, professionals and investors in Melbourne. Services include business contracts, commercial agreements, loan agreements, shareholder agreements, partnership agreements, business sales and purchases, commercial disputes and debt recovery.";

/** Commercial lawyers Melbourne hub JSON-LD @graph. */
export function createCommercialLawyersMelbournePageGraphSchema(faqs: FaqItem[]) {
  const pageUrl = `${siteUrl}/commercial-lawyers-melbourne`;
  const pageId = `${pageUrl}#webpage`;
  const serviceId = `${pageUrl}#service`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const faqId = `${pageUrl}#faq`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      createOrganizationLegalService(),
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: homeUrl,
        name: businessDetails.name,
        publisher: { "@id": organizationId },
        inLanguage: "en-AU",
      },
      {
        "@type": "WebPage",
        "@id": pageId,
        url: pageUrl,
        name: COMMERCIAL_LAWYERS_MELBOURNE_PAGE_TITLE,
        description: COMMERCIAL_LAWYERS_MELBOURNE_PAGE_DESCRIPTION,
        isPartOf: { "@id": websiteId },
        about: { "@id": serviceId },
        publisher: { "@id": organizationId },
        breadcrumb: { "@id": breadcrumbId },
        inLanguage: "en-AU",
      },
      {
        "@type": "Service",
        "@id": serviceId,
        name: "Indian Commercial Lawyers in Melbourne",
        serviceType: "Commercial Legal Services",
        description: COMMERCIAL_LAWYERS_MELBOURNE_SERVICE_DESCRIPTION,
        provider: { "@id": organizationId },
        areaServed: { "@type": "City", name: "Melbourne" },
        url: pageUrl,
      },
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: homeUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Indian Commercial Lawyers in Melbourne",
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": faqId,
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text:
              item.answerText ??
              (typeof item.answer === "string" ? item.answer : ""),
          },
        })),
      },
    ],
  };
}

export const PROPERTY_LAWYERS_MELBOURNE_PAGE_TITLE =
  "Indian Property Lawyers in Melbourne | Hindi & Punjabi Speaking Legal Help";
export const PROPERTY_LAWYERS_MELBOURNE_PAGE_DESCRIPTION =
  "Need property lawyers in Melbourne? Bansal Lawyers assists with property purchases, sales, contract reviews, leases, settlements and property disputes. Book a consultation today.";

const PROPERTY_LAWYERS_MELBOURNE_CREATIVEWORK_DESCRIPTION =
  "Information about property legal services offered by Bansal Lawyers, including property purchases, sales, contract reviews, leases, settlements and property-related disputes in Melbourne.";

const PROPERTY_LAWYERS_MELBOURNE_SERVICE_DESCRIPTION =
  "Property legal assistance in Melbourne, including property contract reviews, buying and selling property, conveyancing-related legal support, commercial and residential leases, settlement issues, property disputes and property-related legal notices.";

/** Property lawyers Melbourne hub JSON-LD @graph. */
export function createPropertyLawyersMelbournePageGraphSchema(faqs: FaqItem[]) {
  const pageUrl = `${siteUrl}/property-lawyers-melbourne`;
  const pageId = `${pageUrl}#webpage`;
  const serviceId = `${pageUrl}#service`;
  const creativeWorkId = `${pageUrl}#creativework`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const faqId = `${pageUrl}#faq`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      createOrganizationLegalService(),
      {
        "@type": "WebPage",
        "@id": pageId,
        url: pageUrl,
        name: PROPERTY_LAWYERS_MELBOURNE_PAGE_TITLE,
        description: PROPERTY_LAWYERS_MELBOURNE_PAGE_DESCRIPTION,
        inLanguage: "en-AU",
        isPartOf: { "@id": websiteId },
        publisher: { "@id": organizationId },
        about: { "@id": serviceId },
        breadcrumb: { "@id": breadcrumbId },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: homeUrl,
        name: businessDetails.name,
        publisher: { "@id": organizationId },
        inLanguage: "en-AU",
      },
      {
        "@type": "CreativeWork",
        "@id": creativeWorkId,
        name: "Property Lawyers Melbourne",
        url: pageUrl,
        description: PROPERTY_LAWYERS_MELBOURNE_CREATIVEWORK_DESCRIPTION,
        inLanguage: "en-AU",
        publisher: { "@id": organizationId },
      },
      {
        "@type": "Service",
        "@id": serviceId,
        name: "Property Legal Services in Melbourne",
        serviceType: "Property-Related Legal Services",
        url: pageUrl,
        description: PROPERTY_LAWYERS_MELBOURNE_SERVICE_DESCRIPTION,
        provider: { "@id": organizationId },
        areaServed: { "@type": "City", name: "Melbourne" },
      },
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: homeUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Property Lawyers Melbourne",
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": faqId,
        url: pageUrl,
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text:
              item.answerText ??
              (typeof item.answer === "string" ? item.answer : ""),
          },
        })),
      },
    ],
  };
}

export const CIVIL_LAWYERS_MELBOURNE_PAGE_TITLE =
  "Civil Dispute Lawyers in Melbourne | Bansal Lawyers";
export const CIVIL_LAWYERS_MELBOURNE_PAGE_DESCRIPTION =
  "Need civil lawyers in Melbourne? Bansal Lawyers assists with contract disputes, debt recovery, legal notices and civil litigation. Contact our team today.";

const CIVIL_SERVICE_DESCRIPTION =
  "Bansal Lawyers assists individuals and businesses with civil disputes, contract disagreements, debt recovery, legal notices, negotiation and court-related matters in Melbourne.";

/** Civil lawyers Melbourne hub JSON-LD @graph. */
export function createCivilLawyersMelbournePageGraphSchema(faqs: FaqItem[]) {
  const pageUrl = `${siteUrl}/civil-lawyers-melbourne`;
  const pageId = `${pageUrl}#webpage`;
  const serviceId = `${pageUrl}#service`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const faqId = `${pageUrl}#faq`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      createOrganizationLegalService(),
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: homeUrl,
        name: businessDetails.name,
        publisher: { "@id": organizationId },
        inLanguage: "en-AU",
      },
      {
        "@type": "WebPage",
        "@id": pageId,
        url: pageUrl,
        name: CIVIL_LAWYERS_MELBOURNE_PAGE_TITLE,
        description: CIVIL_LAWYERS_MELBOURNE_PAGE_DESCRIPTION,
        isPartOf: { "@id": websiteId },
        publisher: { "@id": organizationId },
        about: { "@id": serviceId },
        mainEntity: { "@id": serviceId },
        breadcrumb: { "@id": breadcrumbId },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${siteUrl}/images/collins-street-office.webp`,
        },
        inLanguage: "en-AU",
      },
      {
        "@type": "Service",
        "@id": serviceId,
        name: "Civil Dispute Lawyers in Melbourne",
        serviceType: [
          "Civil Dispute Resolution",
          "Civil Litigation",
          "Contract Disputes",
          "Debt Recovery",
          "Debt Disputes",
          "Legal Notices",
          "Breach of Contract Disputes",
          "Dispute Resolution",
        ],
        description: CIVIL_SERVICE_DESCRIPTION,
        provider: { "@id": organizationId },
        areaServed: [
          { "@type": "City", name: "Melbourne" },
          { "@type": "AdministrativeArea", name: "Victoria" },
        ],
        audience: [
          { "@type": "Audience", audienceType: "Individuals" },
          { "@type": "Audience", audienceType: "Businesses" },
        ],
      },
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: homeUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Civil Lawyers Melbourne",
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": faqId,
        url: pageUrl,
        isPartOf: { "@id": pageId },
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text:
              item.answerText ??
              (typeof item.answer === "string" ? item.answer : ""),
          },
        })),
      },
    ],
  };
}

const CONTACT_PAGE_SCHEMA_NAME = "Contact Bansal Lawyers | Melbourne Lawyers";
const CONTACT_PAGE_SCHEMA_DESCRIPTION =
  "Contact Bansal Lawyers in Melbourne CBD for enquiries about immigration, family, criminal, commercial, property and civil law. Call 1300 226 725 or request a consultation.";

/** Contact page JSON-LD @graph: ContactPage, WebSite, LegalService, BreadcrumbList. */
export function createContactPageGraphSchema() {
  const contactUrl = `${siteUrl}/contact`;
  const contactWebPageId = `${contactUrl}#webpage`;
  const contactBreadcrumbId = `${contactUrl}#breadcrumb`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": contactWebPageId,
        url: contactUrl,
        name: CONTACT_PAGE_SCHEMA_NAME,
        description: CONTACT_PAGE_SCHEMA_DESCRIPTION,
        inLanguage: "en-AU",
        isPartOf: { "@id": websiteId },
        about: { "@id": organizationId },
        mainEntity: { "@id": organizationId },
        breadcrumb: { "@id": contactBreadcrumbId },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: homeUrl,
        name: businessDetails.name,
        inLanguage: "en-AU",
        publisher: { "@id": organizationId },
      },
      createOrganizationLegalService(),
      {
        "@type": "BreadcrumbList",
        "@id": contactBreadcrumbId,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: homeUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Contact Bansal Lawyers",
            item: contactUrl,
          },
        ],
      },
    ],
  };
}

/** @deprecated Use createContactPageGraphSchema on the contact page. */
export function createContactPageSchema() {
  return createContactPageGraphSchema();
}

export function createBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: item.href ? new URL(item.href, siteUrl).toString() : undefined,
    })),
  };
}

export function createFaqSchema(items: FaqItem[], path?: string) {
  const pageUrl = path ? new URL(path, `${siteUrl}/`).toString().replace(/\/$/, "") : undefined;
  const mainEntity = items.map((item) => ({
    "@type": "Question" as const,
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer" as const,
      text:
        item.answerText ??
        (typeof item.answer === "string" ? item.answer : "[Answer text goes here]"),
    },
  }));

  if (pageUrl) {
    return {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      url: pageUrl,
      inLanguage: "en-AU",
      mainEntity,
    };
  }

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity,
  };
}

export function createArticleSchema({
  title,
  description,
  path,
  datePublished = "2026-01-01",
  dateModified = "2026-01-01",
  authorName = "Ajay Bansal",
  image,
}: {
  title: string;
  description: string;
  path: string;
  datePublished?: string;
  dateModified?: string;
  authorName?: string;
  image?: string;
}) {
  const url = new URL(path, siteUrl).toString();

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description: description,
    image: image ? new URL(image, siteUrl).toString() : `${siteUrl}/images/logo.webp`,
    inLanguage: "en-AU",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    url: url,
    datePublished: datePublished,
    dateModified: dateModified,
    author: {
      "@type": "Person",
      name: authorName,
      url: `${siteUrl}/about/ajay-bansal`,
    },
    publisher: {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Bansal Lawyers",
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/images/logo.webp`,
      },
    },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "h2"],
    },
  };
}

export function createCollectionPageSchema({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}) {
  const url = new URL(path, siteUrl).toString();

  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${url}#webpage`,
    url: url,
    name: title,
    description: description,
    inLanguage: "en-AU",
    publisher: {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: businessDetails.name,
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/images/logo.webp`,
      },
    },
  };
}

export function createCaseUpdateSchema({
  headline,
  description,
  path,
  datePublished = "2025-08-23",
  dateModified = "2025-08-23",
  articleSection = "Immigration Law",
}: {
  headline: string;
  description: string;
  path: string;
  datePublished?: string;
  dateModified?: string;
  articleSection?: string;
}) {
  const url = new URL(path, siteUrl).toString();

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: headline,
    description: description,
    image: `${siteUrl}/images/logo.webp`,
    inLanguage: "en-AU",
    datePublished: datePublished,
    dateModified: dateModified,
    articleSection: articleSection,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    url: url,
    author: {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Bansal Lawyers",
      url: siteUrl,
    },
    publisher: {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Bansal Lawyers",
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/images/logo.webp`,
      },
    },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "h2"],
    },
  };
}

const ABOUT_PAGE_SCHEMA_NAME = "About Bansal Lawyers | Trusted Law Firm in Melbourne";
const ABOUT_PAGE_SCHEMA_DESCRIPTION =
  "Learn about Bansal Lawyers, a Melbourne law firm led by Ajay Bansal, providing legal services in immigration, family, criminal, commercial and property law.";

/** About page JSON-LD @graph: LegalService, AboutPage, WebSite, Person, BreadcrumbList. */
export function createAboutPageGraphSchema() {
  const aboutUrl = `${siteUrl}/about`;
  const aboutWebPageId = `${aboutUrl}#webpage`;
  const aboutBreadcrumbId = `${aboutUrl}#breadcrumb`;
  const ajayId = `${siteUrl}/about/ajay-bansal#person`;
  const michaelId = `${siteUrl}/about/michael-saleh#person`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        ...createOrganizationLegalService(),
        founder: { "@id": ajayId },
        employee: [{ "@id": ajayId }, { "@id": michaelId }],
      },
      {
        "@type": "AboutPage",
        "@id": aboutWebPageId,
        url: aboutUrl,
        name: ABOUT_PAGE_SCHEMA_NAME,
        description: ABOUT_PAGE_SCHEMA_DESCRIPTION,
        inLanguage: "en-AU",
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": organizationId },
        breadcrumb: { "@id": aboutBreadcrumbId },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: homeUrl,
        name: businessDetails.name,
        inLanguage: "en-AU",
        publisher: { "@id": organizationId },
      },
      {
        "@type": "Person",
        "@id": ajayId,
        name: "Ajay Bansal",
        jobTitle: "Director & Principal Lawyer",
        url: `${siteUrl}/about/ajay-bansal`,
        worksFor: { "@id": organizationId },
      },
      {
        "@type": "Person",
        "@id": michaelId,
        name: "Michael Saleh",
        jobTitle: "Solicitor",
        url: `${siteUrl}/about/michael-saleh`,
        worksFor: { "@id": organizationId },
      },
      {
        "@type": "BreadcrumbList",
        "@id": aboutBreadcrumbId,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: homeUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "About Bansal Lawyers",
            item: aboutUrl,
          },
        ],
      },
    ],
  };
}

/** @deprecated Use createAboutPageGraphSchema on the about page. */
export function createAboutPageSchema() {
  return createAboutPageGraphSchema();
}

const AJAY_BANSAL_PERSON_DESCRIPTION =
  "Looking for an Indian lawyer in Melbourne? Ajay Bansal founding Director & Principal Lawyer at Bansal Lawyers offers legal guidance in English, Hindi and Punjabi across family, criminal, civil and commercial law. Contact our team today to book a consultation!";

/** Ajay Bansal profile JSON-LD @graph: Person, BreadcrumbList, FAQPage. */
export function createAjayBansalPageGraphSchema() {
  const profileUrl = `${siteUrl}/about/ajay-bansal`;
  const personId = `${profileUrl}#person`;
  const breadcrumbId = `${profileUrl}#breadcrumb`;
  const faqId = `${profileUrl}#faqs`;
  const aboutUrl = `${siteUrl}/about`;
  const mobileTel = businessDetails.phone;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: "Ajay Bansal",
        url: profileUrl,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": profileUrl,
        },
        image: `${siteUrl}/images/team/ajay-bansal-director.webp`,
        jobTitle: "Director & Principal Lawyer",
        worksFor: createOrganizationLegalService(),
        telephone: mobileTel,
        email: businessDetails.email,
        knowsLanguage: ["English", "Hindi", "Punjabi"],
        description: AJAY_BANSAL_PERSON_DESCRIPTION,
      },
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: homeUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "About Us",
            item: aboutUrl,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Ajay Bansal",
            item: profileUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": faqId,
        url: `${profileUrl}#faqs`,
        mainEntity: ajayBansalFaqSchemaEntities(),
      },
    ],
  };
}

const PROPERTY_CONTRACT_REVIEW_VICTORIA_BLOG_PATH =
  "/blog/property-contract-review-victoria";

/** Property Contract Review Victoria blog JSON-LD @graph: Organization, WebSite, WebPage, BlogPosting, BreadcrumbList, FAQPage. */
export function createPropertyContractReviewVictoriaBlogGraphSchema(
  faqs: FaqItem[]
) {
  const pageUrl = `${siteUrl}${PROPERTY_CONTRACT_REVIEW_VICTORIA_BLOG_PATH}`;
  const webpageId = `${pageUrl}#webpage`;
  const articleId = `${pageUrl}#article`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const faqId = `${pageUrl}#faq`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: businessDetails.name,
        url: homeUrl,
        telephone: businessDetails.nationalLine,
        email: businessDetails.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: businessDetails.streetAddress,
          addressLocality: businessDetails.addressLocality,
          addressRegion: businessDetails.addressRegion,
          postalCode: businessDetails.postalCode,
          addressCountry: businessDetails.addressCountry,
        },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: homeUrl,
        name: businessDetails.name,
        publisher: { "@id": organizationId },
        inLanguage: "en-AU",
      },
      {
        "@type": "WebPage",
        "@id": webpageId,
        url: pageUrl,
        name: "Property Contract Review Victoria: What to Check Before Signing",
        description:
          "Buying property in Victoria? Learn what to check in your contract of sale, Section 32, special conditions, title, cooling-off rights and settlement terms.",
        inLanguage: "en-AU",
        isPartOf: { "@id": websiteId },
        publisher: { "@id": organizationId },
        breadcrumb: { "@id": breadcrumbId },
        mainEntity: { "@id": articleId },
      },
      {
        "@type": "BlogPosting",
        "@id": articleId,
        mainEntityOfPage: { "@id": webpageId },
        headline: "What to Check Before Signing a Property Contract in Victoria",
        description:
          "A practical guide to reviewing a property contract in Victoria, including Section 32 vendor statements, title checks, special conditions, cooling-off rights and settlement terms.",
        inLanguage: "en-AU",
        articleSection: "Property Law",
        keywords: [
          "Property Contract Review Victoria",
          "Property Contract Review Melbourne",
          "Section 32 Vendor Statement",
          "Contract of Sale Victoria",
          "Special Conditions in Property Contracts",
          "Cooling-Off Period Victoria",
          "Property Lawyers Melbourne",
        ],
        author: {
          "@type": "Organization",
          "@id": organizationId,
          name: businessDetails.name,
        },
        publisher: { "@id": organizationId },
        about: {
          "@type": "Thing",
          name: "Property Contract Review in Victoria",
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: homeUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blog",
            item: `${siteUrl}/blog/`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Property Contract Review Victoria",
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": faqId,
        url: pageUrl,
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: typeof item.answer === "string" ? item.answer : "",
          },
        })),
      },
    ],
  };
}

const BAIL_IN_VICTORIA_BLOG_PATH = "/blog/bail-in-victoria-bail-application-guide";

export const HOW_TO_RESOLVE_A_CIVIL_DISPUTE_IN_VICTORIA_BLOG_PATH =
  "/blog/how-to-resolve-a-civil-dispute-in-victoria";

export const HOW_TO_RESOLVE_A_CIVIL_DISPUTE_IN_VICTORIA_BLOG_TITLE =
  "How to Resolve a Civil Dispute in Victoria: Steps & Options";

export const HOW_TO_RESOLVE_A_CIVIL_DISPUTE_IN_VICTORIA_BLOG_DESCRIPTION =
  "Learn how to resolve a civil dispute in Victoria: assess your claim, send a letter of demand, negotiate, mediate, then go to VCAT or court if needed.";

/** Bail in Victoria blog JSON-LD @graph: BlogPosting, BreadcrumbList, FAQPage. */
export function createBailInVictoriaBlogGraphSchema(faqs: FaqItem[]) {
  const pageUrl = `${siteUrl}${BAIL_IN_VICTORIA_BLOG_PATH}`;
  const blogIndexUrl = `${siteUrl}/blog/`;
  const imageUrl = `${siteUrl}/images/blog/bail-in-victoria-bail-application-guide.jpg`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${pageUrl}#blogposting`,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": pageUrl,
        },
        headline: "Bail in Victoria: How a Bail Application Works After the Recent Reforms",
        description:
          "Bail application Victoria explained: how the tests work, what the second-strike rule means and what to prepare before your hearing. Correct as of Nov 2026.",
        inLanguage: "en-AU",
        articleSection: "Criminal Law",
        keywords: [
          "Bail Application Victoria",
          "Bail in Victoria",
          "Bail Laws Victoria",
          "Bail Act 1977",
          "Second-Strike Rule Victoria",
          "Bail Hearing Melbourne",
          "Criminal Lawyers Melbourne",
          "Bail Conditions Victoria",
        ],
        image: {
          "@type": "ImageObject",
          url: imageUrl,
        },
        publisher: {
          "@type": "Organization",
          "@id": organizationId,
          name: businessDetails.name,
          url: homeUrl,
        },
        datePublished: "2026-11-19",
        dateModified: "2026-11-19",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: homeUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blog",
            item: blogIndexUrl,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Bail in Victoria: How a Bail Application Works After the Recent Reforms",
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: typeof item.answer === "string" ? item.answer : "",
          },
        })),
      },
    ],
  };
}

/** How to resolve a civil dispute in Victoria blog JSON-LD @graph: BlogPosting, BreadcrumbList, FAQPage. */
export function createHowToResolveACivilDisputeInVictoriaBlogGraphSchema(faqs: FaqItem[]) {
  const pageUrl = `${siteUrl}${HOW_TO_RESOLVE_A_CIVIL_DISPUTE_IN_VICTORIA_BLOG_PATH}`;
  const blogIndexUrl = `${siteUrl}/blog/`;
  const imageUrl = `${siteUrl}/images/blog/how-to-resolve-a-civil-dispute-in-victoria.jpg`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${pageUrl}#blogposting`,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": pageUrl,
        },
        headline: "How to Resolve a Civil Dispute in Victoria: Legal Options and Steps",
        description: HOW_TO_RESOLVE_A_CIVIL_DISPUTE_IN_VICTORIA_BLOG_DESCRIPTION,
        inLanguage: "en-AU",
        articleSection: "Civil Law",
        keywords: [
          "civil dispute Victoria",
          "resolve a civil dispute",
          "civil dispute lawyer Melbourne",
          "letter of demand Victoria",
          "civil mediation Victoria",
          "civil litigation Victoria",
          "VCAT civil dispute",
        ],
        image: {
          "@type": "ImageObject",
          url: imageUrl,
        },
        author: {
          "@type": "Organization",
          name: businessDetails.name,
          url: homeUrl,
        },
        publisher: {
          "@type": "Organization",
          "@id": organizationId,
          name: businessDetails.name,
          url: homeUrl,
        },
        datePublished: "2026-12-02",
        dateModified: "2026-12-02",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: homeUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blog",
            item: blogIndexUrl,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "How to Resolve a Civil Dispute in Victoria: Legal Options and Steps",
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: typeof item.answer === "string" ? item.answer : "",
          },
        })),
      },
    ],
  };
}

export const HOW_TO_APPEAL_VISA_REFUSAL_ART_BLOG_PATH =
  "/blog/how-to-appeal-visa-refusal-administrative-review-tribunal";

export const HOW_TO_APPEAL_VISA_REFUSAL_ART_BLOG_TITLE =
  "How to Appeal a Visa Refusal at the ART in Australia";

/** Short label for hero breadcrumbs (current page); full title stays on H1. */
export const HOW_TO_APPEAL_VISA_REFUSAL_ART_BLOG_BREADCRUMB_LABEL = "ART Visa Appeal";

export const HOW_TO_APPEAL_VISA_REFUSAL_ART_BLOG_DESCRIPTION =
  "Received an Australian visa refusal? Learn how to apply for ART review, check deadlines and fees, prepare evidence and understand the appeal process.";

/** ART visa refusal appeal blog JSON-LD @graph: LegalService, WebPage, BlogPosting, BreadcrumbList, FAQPage. */
export function createHowToAppealVisaRefusalArtBlogGraphSchema(faqs: FaqItem[]) {
  const pageUrl = `${siteUrl}${HOW_TO_APPEAL_VISA_REFUSAL_ART_BLOG_PATH}`;
  const webpageId = `${pageUrl}#webpage`;
  const articleId = `${pageUrl}#article`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const faqId = `${pageUrl}#faq`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LegalService",
        "@id": legalServiceId,
        name: businessDetails.name,
        url: homeUrl,
      },
      {
        "@type": "WebPage",
        "@id": webpageId,
        url: pageUrl,
        name: HOW_TO_APPEAL_VISA_REFUSAL_ART_BLOG_TITLE,
        description: HOW_TO_APPEAL_VISA_REFUSAL_ART_BLOG_DESCRIPTION,
        inLanguage: "en-AU",
        about: { "@id": legalServiceId },
        breadcrumb: { "@id": breadcrumbId },
        mainEntity: { "@id": articleId },
      },
      {
        "@type": "BlogPosting",
        "@id": articleId,
        mainEntityOfPage: { "@id": webpageId },
        headline: HOW_TO_APPEAL_VISA_REFUSAL_ART_BLOG_TITLE,
        description: HOW_TO_APPEAL_VISA_REFUSAL_ART_BLOG_DESCRIPTION,
        publisher: { "@id": legalServiceId },
        inLanguage: "en-AU",
        articleSection: "Immigration Law",
        keywords: [
          "How to Appeal a Visa Refusal at the ART",
          "ART Visa Refusal Appeal",
          "Administrative Review Tribunal Visa Appeal",
          "Australian Visa Refusal Review",
          "ART Migration Review Process",
          "ART Appeal Time Limit",
          "ART Application Fee",
          "Visa Refusal Lawyer Melbourne",
        ],
      },
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: homeUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: HOW_TO_APPEAL_VISA_REFUSAL_ART_BLOG_TITLE,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": faqId,
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: typeof item.answer === "string" ? item.answer : "",
          },
        })),
      },
    ],
  };
}

