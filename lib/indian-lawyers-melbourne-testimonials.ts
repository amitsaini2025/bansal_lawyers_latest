import type { AjayClientTestimonial } from "@/lib/ajay-client-testimonials";

const isBansalImmigrationReview = (text: string) => /bansal immigration/i.test(text);

/** Client reviews shown on the Indian lawyers Melbourne and Geelong landing pages. */
const indianLawyersMelbourneTestimonialsAll: AjayClientTestimonial[] = [
  {
    author: "Arshdeep Singh",
    relativeTime: "Google review",
    text: "Thank you for your great support and guidance throughout my ART case. The team was professional, helpful, and always answered my questions. I'm very happy with the successful outcome. I highly recommend your services.",
  },
  {
    author: "Kaur Harpreet",
    relativeTime: "Google review",
    text: "I highly recommend Bansal Lawyers. They helped me successfully win my ART case and supported me throughout the entire process. A special thank you to Ajay Sir, Khushi Mam, and Kabir Sir for their dedication, and guidance. They were always available to answer my questions and kept me informed every step of the way. Their hard work and expertise made a stressful situation much easier to manage. I am truly grateful for their support and would highly recommend their services to anyone needing immigration assistance. ❤️ 🫶",
  },
  {
    author: "Rishpal singh Gill",
    relativeTime: "Google review",
    text: "thankyou . bansal team , for your outstanding consultation. your guidance was clear, patient and incredibly helpful truly appreciate for your support highly recommended!",
  },
  {
    author: "Amit Puri",
    relativeTime: "Google review",
    text: "Bansal Lawyers provided exceptional legal support with professionalism and expertise. Their team was attentive, responsive, and highly knowledgeable, ensuring every case handled with precision. They communicated clearly, keeping informed throughout the process. I highly recommend Bansal Lawyers for their client-focused approach and dedication to achieving the best outcomes.",
  },
  {
    author: "Dhiman Guru",
    relativeTime: "Google review",
    text: "Thanks to Bansal Lawyers, my visa was approved quickly and without any issues. They provided clear guidance and ensured all paperwork was flawless. I'm grateful for their dedication and expertise.",
  },
  {
    author: "Babanpreet Kaur",
    relativeTime: "Google review",
    text: "Professional and supportive team. Bansal Lawyers provided clear guidance and excellent service. Highly recommended for anyone needing reliable legal help.",
  },
  {
    author: "Manjeet Singh",
    relativeTime: "Google review",
    text: "I can't thank Bansal Lawyers enough for their help with my visa application. They were meticulous, responsive, and always approachable. Their expertise made all the difference in achieving a positive outcome.",
  },
  {
    author: "Prabhjot Kaur",
    relativeTime: "Google review",
    text: "Bansal Lawyers exceeded my expectations in every way. Their team was attentive, thorough, and always approachable. They took the time to understand my situation and worked hard to deliver the best outcome possible.",
  },
  {
    author: "Shalu Benipal",
    relativeTime: "Google review",
    text: "I felt confident with Bansal Lawyers from the start. They handled my case efficiently and kept me informed at every stage. Their commitment to achieving the best results is evident in their work.",
  },
];

export const indianLawyersMelbourneTestimonials = indianLawyersMelbourneTestimonialsAll.filter(
  (review) => !isBansalImmigrationReview(review.text),
);
