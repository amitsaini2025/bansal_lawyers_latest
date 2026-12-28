import Image from "next/image";
import Link from "next/link";
import { businessDetails, firmMotto, officeHoursFooter } from "@/lib/site";

const footerPracticeAreas = [
  { label: "Immigration Lawyers Melbourne", href: "/immigration-lawyers-melbourne/" },
  { label: "Family Lawyers Melbourne", href: "/family-lawyers-melbourne/" },
  { label: "Criminal Lawyers Melbourne", href: "/criminal-lawyers-melbourne/" },
  { label: "Commercial Lawyers Melbourne", href: "/commercial-lawyers-melbourne/" },
  { label: "Property Lawyers Melbourne", href: "/property-lawyers-melbourne/" },
  { label: "Civil Lawyers Melbourne", href: "/civil-lawyers-melbourne/" },
  { label: "Wills Lawyers Melbourne", href: "/wills-lawyers-melbourne/" },
];

const footerIndianLawyersLinks = [
  { label: "Indian Lawyers Melbourne", href: "/indian-lawyers-melbourne/" },
  { label: "Indian Lawyers Geelong", href: "/indian-lawyers-geelong/" },
  { label: "Indian Lawyers Shepparton", href: "/indian-lawyers-shepparton/" },
  { label: "Indian Lawyers Ballarat", href: "/indian-lawyers-ballarat/" },
  { label: "Indian Lawyers Bendigo", href: "/indian-lawyers-bendigo/" },
  { label: "Indian Lawyers Tarneit", href: "/indian-lawyers-tarneit/" },
  { label: "Indian Lawyers Truganina", href: "/indian-lawyers-truganina/review/" },
  { label: "Indian Lawyers Point Cook", href: "/indian-lawyers-point-cook/" },
] as const;

const footerNavLinks = [
  { label: "Home", href: "/" },
  { label: "About Bansal Lawyers", href: "/about/" },
  { label: "Success Stories", href: "/success-stories/" },
  { label: "Blog & Legal Updates", href: "/blog/" },
  { label: "Book an Appointment", href: "/book-an-appointment/" },
  { label: "Contact Our Legal Team", href: "/contact/" },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        {/* 1. Brand & Firm Info */}
        <div className="footer-brand">
          <Link className="brand brand--light" href="/" aria-label="Bansal Lawyers home">
            <Image
              src="/images/logo-white.webp"
              alt="Bansal Lawyers"
              width={212}
              height={56}
              className="brand__img brand__img--footer"
            />
          </Link>
          <h3 className="footer-brand__motto">{firmMotto}</h3>
          <p>
            Lawyers in Melbourne giving practical legal advice on immigration, family, criminal,
            commercial, property and civil law.
          </p>

          <div className="footer-socials" style={{ display: "flex", gap: "0.75rem", marginTop: "1.25rem", flexWrap: "wrap" }} aria-label="Footer social media links">
            <a
              href="https://www.linkedin.com/company/bansallawyers"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              style={{
                width: "2.25rem",
                height: "2.25rem",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "4px",
                background: "rgba(255, 255, 255, 0.08)",
                color: "#ffffff",
                transition: "all 0.15s ease",
              }}
            >
              <svg style={{ width: "1.1rem", height: "1.1rem" }} viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
            </a>

            <a
              href="https://www.facebook.com/profile.php?id=61562008576642"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              style={{
                width: "2.25rem",
                height: "2.25rem",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "4px",
                background: "rgba(255, 255, 255, 0.08)",
                color: "#ffffff",
                transition: "all 0.15s ease",
              }}
            >
              <svg style={{ width: "1.1rem", height: "1.1rem" }} viewBox="0 0 24 24" fill="currentColor">
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />
              </svg>
            </a>

            <a
              href="https://www.instagram.com/bansallawyers?igsh=N21ubnVkeDhibjVw"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              style={{
                width: "2.25rem",
                height: "2.25rem",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "4px",
                background: "rgba(255, 255, 255, 0.08)",
                color: "#ffffff",
                transition: "all 0.15s ease",
              }}
            >
              <svg style={{ width: "1.1rem", height: "1.1rem" }} viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>

            <a
              href="https://twitter.com/BansalLawyers"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter / X"
              style={{
                width: "2.25rem",
                height: "2.25rem",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "4px",
                background: "rgba(255, 255, 255, 0.08)",
                color: "#ffffff",
                transition: "all 0.15s ease",
              }}
            >
              <svg style={{ width: "1.1rem", height: "1.1rem" }} viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.261 5.634 5.902-5.634Zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>

            <a
              href="https://www.youtube.com/@BansalLawyers"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              style={{
                width: "2.25rem",
                height: "2.25rem",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "4px",
                background: "rgba(255, 255, 255, 0.08)",
                color: "#ffffff",
                transition: "all 0.15s ease",
              }}
            >
              <svg style={{ width: "1.1rem", height: "1.1rem" }} viewBox="0 0 24 24" fill="currentColor">
                <path d="M21.543 6.498C22 8.28 22 12 22 12s0 3.72-.457 5.502c-.254.985-.997 1.76-1.938 2.022C17.896 20 12 20 12 20s-5.893 0-7.605-.476c-.945-.266-1.687-1.04-1.938-2.022C2 15.72 2 12 2 12s0-3.72.457-5.502c.254-.985.997-1.76 1.938-2.022C6.107 4 12 4 12 4s5.896 0 7.605.476c.945.266 1.687 1.04 1.938 2.022zM10 15.5l6-3.5-6-3.5v7z" />
              </svg>
            </a>

            <a
              href="https://wa.me/61422905860"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              style={{
                width: "2.25rem",
                height: "2.25rem",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "4px",
                background: "rgba(255, 255, 255, 0.08)",
                color: "#ffffff",
                transition: "all 0.15s ease",
              }}
            >
              <svg style={{ width: "1.1rem", height: "1.1rem" }} viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.196 8.196 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24M8.53 7.33c-.16 0-.35.06-.53.25-.19.19-.71.7-.71 1.7 0 1 .73 1.97.83 2.11.1.13 1.4 2.2 3.44 3.05 1.71.71 2.06.57 2.43.53.37-.03 1.2-.49 1.37-.96.17-.48.17-.89.12-.97-.05-.08-.19-.13-.41-.24-.22-.11-1.29-.64-1.49-.71-.2-.07-.35-.11-.5.11-.15.22-.59.71-.72.86-.13.15-.26.17-.48.06-.22-.11-.94-.35-1.79-1.11-.66-.59-1.11-1.32-1.24-1.54-.13-.22-.01-.34.1-.45.1-.1.22-.26.33-.39.11-.13.15-.22.22-.37.07-.15.04-.28-.02-.39-.06-.11-.5-1.21-.69-1.66-.18-.43-.37-.37-.5-.38l-.43-.01z" />
              </svg>
            </a>
          </div>
        </div>

        {/* 2. Navigation Column */}
        <div>
          <h2 className="footer-heading">Navigation</h2>
          <ul className="footer-links">
            {footerNavLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* 3. Indian Lawyers Column */}
        <div>
          <h2 className="footer-heading">Indian Lawyers</h2>
          <ul className="footer-links">
            {footerIndianLawyersLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* 4. Practice Areas Column */}
        <div>
          <h2 className="footer-heading">Practice Areas</h2>
          <ul className="footer-links">
            {footerPracticeAreas.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* 5. Melbourne Office Contact */}
        <div>
          <h2 className="footer-heading">Melbourne Office</h2>
          <address className="footer-contact">
            <span className="footer-contact__row">
              <svg className="footer-contact__icon" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              <span>{businessDetails.address}</span>
            </span>
            <a href={businessDetails.nationalLineTel} className="footer-contact__row">
              <svg className="footer-contact__icon" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 4V3z" />
              </svg>
              <span>
                <strong>Call:</strong> {businessDetails.nationalLineDisplay}
              </span>
            </a>
            <a href={businessDetails.phoneTel} className="footer-contact__row">
              <svg className="footer-contact__icon" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path d="M7 2a2 2 0 00-2 2v12a2 2 0 002 2h6a2 2 0 002-2V4a2 2 0 00-2-2H7zm3 14a1 1 0 100-2 1 1 0 000 2z" />
              </svg>
              <span>
                <strong>Mobile:</strong> {businessDetails.phone}
              </span>
            </a>
            <a href={businessDetails.emailMailto} className="footer-contact__row">
              <svg className="footer-contact__icon" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
              </svg>
              <span>
                <strong>Email:</strong> {businessDetails.email}
              </span>
            </a>
            <span className="footer-contact__row footer-contact__row--hours">
              <svg className="footer-contact__icon" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm.75-13a.75.75 0 00-1.5 0v5c0 .414.336.75.75.75h4a.75.75 0 000-1.5h-3.25V5z" clipRule="evenodd" />
              </svg>
              <span>{officeHoursFooter}</span>
            </span>
          </address>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="container footer-bottom">
        <span>© 2026 Bansal Lawyers. All rights reserved.</span>
        <div>
          <Link href="/legal/privacy">Privacy Policy</Link>
          <Link href="/legal/terms">Terms of Service</Link>
          <Link href="/legal/disclaimer">Legal Disclaimer</Link>
        </div>
      </div>
    </footer>
  );
}
