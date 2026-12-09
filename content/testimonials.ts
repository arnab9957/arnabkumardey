import type { Testimonial } from "./types";

/**
 * Real testimonials only, with the person's permission. Never add invented reviews.
 * The section renders only when this list is non-empty AND siteConfig.features.testimonials is true.
 */
export const testimonials: Testimonial[] = [];
