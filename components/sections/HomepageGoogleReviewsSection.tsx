import { HomepageGoogleReviewsCarousel } from "@/components/sections/HomepageGoogleReviewsCarousel";
import { Container } from "@/components/ui";
import type { AjayClientTestimonial } from "@/lib/ajay-client-testimonials";
import { googleBusinessReviewsUrl } from "@/lib/site";

type HomepageGoogleReviewsSectionProps = {
  items: AjayClientTestimonial[];
};

export function HomepageGoogleReviewsSection({ items }: HomepageGoogleReviewsSectionProps) {
  return (
    <section
      className="homepage-google-reviews-section"
      id="client-reviews"
      aria-labelledby="homepage-google-reviews-heading"
    >
      <Container>
        <header className="homepage-google-reviews-section__header">
          <h2 id="homepage-google-reviews-heading">What Our Clients Say About Us</h2>
        </header>

        <HomepageGoogleReviewsCarousel items={items} />

        <p className="homepage-google-reviews-section__cta-wrap">
          <a
            className="homepage-google-reviews-section__cta"
            href={googleBusinessReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Read all Google reviews
            <span aria-hidden="true">→</span>
          </a>
        </p>
      </Container>
    </section>
  );
}