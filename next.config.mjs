import fs from "node:fs";
import path from "node:path";

/** Top-level app routes that must not be overridden by a legacy blog URL. */
function reservedRootPaths() {
  const appDir = path.join(process.cwd(), "app");
  const reserved = new Set(["/api"]);
  for (const entry of fs.readdirSync(appDir, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name.startsWith("(") || entry.name.startsWith("_")) continue;
    const dir = path.join(appDir, entry.name);
    if (fs.existsSync(path.join(dir, "page.tsx")) || fs.existsSync(path.join(dir, "page.ts"))) {
      reserved.add(`/${entry.name}`);
    }
  }
  return reserved;
}

/** Old site served posts at /slug. A new app/blog/<slug> page picks this up on the next build. */
function legacyBlogRedirects(taken) {
  const blogDir = path.join(process.cwd(), "app", "blog");
  if (!fs.existsSync(blogDir)) return [];
  const redirects = [];
  for (const entry of fs.readdirSync(blogDir, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name.startsWith("(") || entry.name.startsWith("_")) continue;
    const slug = entry.name;
    if (!slug || slug.includes("/")) continue;
    const dir = path.join(blogDir, slug);
    if (!fs.existsSync(path.join(dir, "page.tsx")) && !fs.existsSync(path.join(dir, "page.ts"))) continue;
    const source = `/${slug}`;
    if (taken.has(source)) continue;
    redirects.push({ source, destination: `/blog/${slug}`, permanent: true });
  }
  return redirects;
}

const isDev = process.env.NODE_ENV === "development";

/** Allow only the scripts this site loads. Inline Next.js/GTM snippets stay allowed. */
const scriptSrc = [
  "'self'",
  "'unsafe-inline'",
  ...(isDev ? ["'unsafe-eval'"] : []),
  "https://www.googletagmanager.com",
  "https://www.googleadservices.com",
  "https://www.google.com",
  "https://googleads.g.doubleclick.net",
  "https://www.google-analytics.com",
  "https://www.clarity.ms",
  "https://scripts.clarity.ms",
  "https://challenges.cloudflare.com",
].join(" ");

const nextConfig = {
  poweredByHeader: false,
  compress: true,
  experimental: {
    serverActions: {
      bodySizeLimit: "10mb",
    },
  },
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 31536000, // 1 year
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Content-Security-Policy",
            value: `base-uri 'self'; object-src 'none'; form-action 'self' https://checkout.stripe.com; frame-ancestors 'self'; script-src ${scriptSrc}; script-src-attr 'none'`,
          },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
        ],
      },
      {
        source: "/images/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },
  async redirects() {
    // 308 keeps the method and body. A 301 would turn an admin POST into a GET.
    const apexHost = {
      source: "/:path*",
      has: [{ type: "host", value: "bansallawyers.com.au" }],
      destination: "https://www.bansallawyers.com.au/:path*",
      permanent: true,
    };
    const manual = [
      {
        source: "/review-blog",
        destination: "/blog/how-to-appeal-visa-refusal-administrative-review-tribunal",
        permanent: true,
      },
      {
        source: "/indian-lawyers-tarneit/review",
        destination: "/indian-lawyers-tarneit",
        permanent: true,
      },
      {
        source: "/indian-lawyers-truganina/review",
        destination: "/indian-lawyers-truganina",
        permanent: true,
      },
      {
        source: "/indian-lawyers-point-cook/review",
        destination: "/indian-lawyers-point-cook",
        permanent: true,
      },
      {
        source: "/criminal-lawyers-melbourne/assault-lawyer-melbourne/review",
        destination: "/criminal-lawyers-melbourne/assault-lawyer-melbourne",
        permanent: true,
      },
      {
        source: "/criminal-lawyers-melbourne/drug-offence-lawyer-melbourne/review",
        destination: "/criminal-lawyers-melbourne/drug-offence-lawyer-melbourne",
        permanent: true,
      },
      {
        source: "/recent-cases",
        destination: "/success-stories",
        permanent: true,
      },
      {
        source: "/recent-cases/:slug",
        destination: "/success-stories/:slug",
        permanent: true,
      },
      {
        source: "/admin/cases",
        destination: "/admin/success-stories",
        permanent: true,
      },
      {
        source: "/admin/cases/:path*",
        destination: "/admin/success-stories/:path*",
        permanent: true,
      },
      {
        source: "/practice-areas",
        destination: "/immigration-lawyers-melbourne",
        permanent: true,
      },
      {
        source: "/practice-areas/immigration-law",
        destination: "/immigration-lawyers-melbourne",
        permanent: true,
      },
      {
        source: "/practice-areas/family-law",
        destination: "/family-lawyers-melbourne",
        permanent: true,
      },
      {
        source: "/practice-areas/commercial-law",
        destination: "/commercial-lawyers-melbourne",
        permanent: true,
      },
      {
        source: "/practice-areas/property-law",
        destination: "/property-lawyers-melbourne",
        permanent: true,
      },
      {
        source: "/practice-areas/civil-law",
        destination: "/civil-lawyers-melbourne",
        permanent: true,
      },
      {
        source: "/practice-areas/criminal-law",
        destination: "/criminal-lawyers-melbourne",
        permanent: true,
      },
      {
        source: "/visa-refusal-lawyer-melbourne",
        destination: "/immigration-lawyers-melbourne/visa-refusal-lawyer-melbourne",
        permanent: true,
      },
      {
        source: "/immigration-lawyers-melbourne/visa-application-lawyer-melbourne",
        destination: "/immigration-lawyers-melbourne",
        permanent: true,
      },
      {
        source: "/immigration-lawyers-melbourne/partner-visa-lawyer-melbourne",
        destination: "/immigration-lawyers-melbourne",
        permanent: true,
      },
      {
        source: "/immigration-lawyers-melbourne/student-visa-lawyer-melbourne",
        destination: "/immigration-lawyers-melbourne",
        permanent: true,
      },
      {
        source: "/immigration-lawyers-melbourne/skilled-migration-lawyer-melbourne",
        destination: "/immigration-lawyers-melbourne",
        permanent: true,
      },
      {
        source: "/immigration-lawyers-melbourne/employer-sponsored-visa-lawyer-melbourne",
        destination: "/immigration-lawyers-melbourne",
        permanent: true,
      },
      {
        source: "/immigration-lawyers-melbourne/permanent-residency-lawyer-melbourne",
        destination: "/immigration-lawyers-melbourne",
        permanent: true,
      },
      {
        source: "/immigration-lawyers-melbourne/request-for-further-information-lawyer-melbourne",
        destination: "/immigration-lawyers-melbourne",
        permanent: true,
      },
      {
        source: "/immigration-lawyers-melbourne/immigration-document-review-lawyer-melbourne",
        destination: "/immigration-lawyers-melbourne",
        permanent: true,
      },
      {
        source: "/thakur-v-minister-for-immigration-2025-student-visa",
        destination:
          "/success-stories/thakur-v-minister-for-immigration-2025-student-visa",
        permanent: true,
      },
      {
        source: "/student-visa-refusal-bias-jaggi-v-minister-2024",
        destination:
          "/success-stories/student-visa-refusal-bias-jaggi-v-minister-2024",
        permanent: true,
      },
      {
        source: "/chikweu-v-minister-2024-federal-court-visa-refusal-overturn",
        destination:
          "/success-stories/chikweu-v-minister-2024-federal-court-visa-refusal-overturn",
        permanent: true,
      },
      {
        source: "/khanal-migration-english-language-requirements-covid-19-case-study",
        destination:
          "/success-stories/khanal-migration-english-language-requirements-covid-19-case-study",
        permanent: true,
      },
      {
        source: "/alsheri-v-minister-2025-importance-of-framing-legal-question",
        destination:
          "/success-stories/alsheri-v-minister-2025-importance-of-framing-legal-question",
        permanent: true,
      },
      {
        source: "/maazuddin-v-minister-2024-tribunal-decision-overturned",
        destination:
          "/success-stories/maazuddin-v-minister-2024-tribunal-decision-overturned",
        permanent: true,
      },
      {
        source: "/blog/judicial-review-of-migration-decisions-in-australia",
        destination: "/blog/understanding-judicial-review-of-migration-decisions-in-australia",
        permanent: true,
      },
      {
        source: "/blog/judicial-review-of-migration-decisions-in-australia-a-guide-by-bansal-lawyers",
        destination: "/blog/understanding-judicial-review-of-migration-decisions-in-australia",
        permanent: true,
      },
      {
        source: "/case",
        destination: "/success-stories",
        permanent: true,
      },
      {
        source: "/privacy-policy",
        destination: "/legal/privacy",
        permanent: true,
      },
      {
        source: "/disclaimer",
        destination: "/legal/disclaimer",
        permanent: true,
      },
      {
        source: "/terms",
        destination: "/legal/terms",
        permanent: true,
      },
      {
        source: "/migration-law",
        destination: "/immigration-lawyers-melbourne",
        permanent: true,
      },
      {
        source: "/family-law",
        destination: "/family-lawyers-melbourne",
        permanent: true,
      },
      {
        source: "/commercial-law",
        destination: "/commercial-lawyers-melbourne",
        permanent: true,
      },
      {
        source: "/property-law",
        destination: "/property-lawyers-melbourne",
        permanent: true,
      },
      {
        source: "/civil-law",
        destination: "/civil-lawyers-melbourne",
        permanent: true,
      },
      {
        source: "/criminal-law",
        destination: "/criminal-lawyers-melbourne",
        permanent: true,
      },
      {
        source: "/corporate-law",
        destination: "/commercial-lawyers-melbourne",
        permanent: true,
      },
      {
        source: "/personal-law",
        destination: "/civil-lawyers-melbourne",
        permanent: true,
      },
      {
        source: "/divorce",
        destination: "/family-lawyers-melbourne/divorce-lawyer-melbourne",
        permanent: true,
      },
      {
        source: "/divorce-lawyers-melbourne",
        destination: "/family-lawyers-melbourne/divorce-lawyer-melbourne",
        permanent: true,
      },
      {
        source: "/child-custody",
        destination: "/family-lawyers-melbourne/child-custody-lawyer-melbourne",
        permanent: true,
      },
      {
        source: "/family-violence",
        destination: "/family-lawyers-melbourne/family-violence-lawyer-melbourne",
        permanent: true,
      },
      {
        source: "/property-settlement",
        destination: "/family-lawyers-melbourne/property-settlement-lawyer-melbourne",
        permanent: true,
      },
      {
        source: "/family-violence-orders",
        destination: "/family-lawyers-melbourne/intervention-order-lawyer-melbourne",
        permanent: true,
      },
      {
        source: "/intervention-orders",
        destination: "/family-lawyers-melbourne/intervention-order-lawyer-melbourne",
        permanent: true,
      },
      {
        source: "/intervenition-orders",
        destination: "/family-lawyers-melbourne/intervention-order-lawyer-melbourne",
        permanent: true,
      },
      {
        source: "/art-application",
        destination: "/immigration-lawyers-melbourne/art-appeal-lawyer-melbourne",
        permanent: true,
      },
      {
        source: "/visa-refusals-visa-cancellation",
        destination: "/immigration-lawyers-melbourne/visa-refusal-lawyer-melbourne",
        permanent: true,
      },
      {
        source: "/jurisdictional-error-federal-circuit-court-application",
        destination: "/immigration-lawyers-melbourne/art-appeal-lawyer-melbourne",
        permanent: true,
      },
      {
        source: "/juridicational-error-federal-circuit-court-application",
        destination: "/immigration-lawyers-melbourne/art-appeal-lawyer-melbourne",
        permanent: true,
      },
      {
        source: "/federal-court-application",
        destination: "/immigration-lawyers-melbourne/art-appeal-lawyer-melbourne",
        permanent: true,
      },
      {
        source: "/traffic-offences",
        destination: "/criminal-lawyers-melbourne/traffic-offence-lawyer-melbourne",
        permanent: true,
      },
      {
        source: "/trafic-offences",
        destination: "/criminal-lawyers-melbourne/traffic-offence-lawyer-melbourne",
        permanent: true,
      },
      {
        source: "/drink-driving-offences",
        destination: "/criminal-lawyers-melbourne/drink-driving-lawyer-melbourne",
        permanent: true,
      },
      {
        source: "/assault-charges",
        destination: "/criminal-lawyers-melbourne/assault-lawyer-melbourne",
        permanent: true,
      },
      {
        source: "/assualt-charges",
        destination: "/criminal-lawyers-melbourne/assault-lawyer-melbourne",
        permanent: true,
      },
      {
        source: "/business-law",
        destination: "/commercial-lawyers-melbourne/business-legal-advice-lawyer-melbourne",
        permanent: true,
      },
      {
        source: "/leasing-or-selling-a-business",
        destination: "/commercial-lawyers-melbourne/business-sale-purchase-lawyer-melbourne",
        permanent: true,
      },
      {
        source: "/contracts-or-business-agreements",
        destination: "/commercial-lawyers-melbourne/business-contract-lawyer-melbourne",
        permanent: true,
      },
      {
        source: "/loan-agreement",
        destination: "/commercial-lawyers-melbourne/loan-agreement-lawyer-melbourne",
        permanent: true,
      },
      {
        source: "/conveyancing",
        destination: "/property-lawyers-melbourne/conveyancing-lawyer-melbourne",
        permanent: true,
      },
      {
        source: "/building-and-construction-disputes",
        destination: "/civil-lawyers-melbourne/property-related-dispute-lawyer-melbourne",
        permanent: true,
      },
      {
        source: "/caveats-disputes-and-removal",
        destination: "/property-lawyers-melbourne/property-dispute-lawyer-melbourne",
        permanent: true,
      },
      {
        source: "/caveats-disputs-and-removal",
        destination: "/property-lawyers-melbourne/property-dispute-lawyer-melbourne",
        permanent: true,
      },
      {
        source: "/index.html",
        destination: "/",
        permanent: true,
      },
      {
        source: "/practice-areas-bkk",
        destination: "/immigration-lawyers-melbourne",
        permanent: true,
      },
      {
        source: "/blog/what-should-you-do-if-the-police-want-to-question-you-in-victoria",
        destination: "/blog/police-questioning-rights-victoria",
        permanent: true,
      },
      {
        source: "/what-should-you-do-if-the-police-want-to-question-you-in-victoria",
        destination: "/blog/police-questioning-rights-victoria",
        permanent: true,
      },
      {
        source: "/judicial-review-of-migration-decisions-in-australia-a-guide-by-bansal-lawyers",
        destination: "/blog/understanding-judicial-review-of-migration-decisions-in-australia",
        permanent: true,
      },
      {
        source: "/contact/submit",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/images/team/michael-saleh-solicitor.png",
        destination: "/images/team/michael-saleh-solicitor.webp",
        permanent: true,
      },
      {
        source: "/images/blog/bail-in-victoria-bail-application-guide.jpg",
        destination: "/images/blog/bail-in-victoria-bail-application-guide.webp",
        permanent: true,
      },
      {
        source: "/images/blog/how-to-resolve-a-civil-dispute-in-victoria.jpg",
        destination: "/images/blog/how-to-resolve-a-civil-dispute-in-victoria.webp",
        permanent: true,
      },
      {
        source: "/images/blog/property-contract-review-victoria.jpg",
        destination: "/images/blog/property-contract-review-victoria.webp",
        permanent: true,
      },
      {
        source: "/images/blog/parenting-orders-vs-parenting-plans-australia.jpg",
        destination: "/images/blog/parenting-orders-vs-parenting-plans-australia.webp",
        permanent: true,
      },
    ];
    const taken = new Set([...reservedRootPaths(), ...manual.map((rule) => rule.source)]);
    return [apexHost, ...manual, ...legacyBlogRedirects(taken)];
  },
};

export default nextConfig;
