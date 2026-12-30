import type { AjayClientTestimonial } from "@/lib/ajay-client-testimonials";
import { indianLawyersMelbourneTestimonials } from "@/lib/indian-lawyers-melbourne-testimonials";

const homepageReviewAuthorOrder = ["Arshdeep Singh", "Kaur Harpreet", "Rishpal singh Gill"] as const;

export const homepageGoogleTestimonials: AjayClientTestimonial[] = homepageReviewAuthorOrder
  .map((author) => indianLawyersMelbourneTestimonials.find((item) => item.author === author))
  .filter((item): item is AjayClientTestimonial => Boolean(item));