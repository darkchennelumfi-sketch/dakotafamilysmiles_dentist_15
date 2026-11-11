import { z } from "zod";

export const galleryItemSchema = z.object({
  id: z.string(),
  title: z.string(),
  category: z.string(),
  treatment: z.string(),
  href: z.string(),
  caption: z.string(),
  variant: z.number().int().min(1).max(6),
});

export type GalleryItem = z.infer<typeof galleryItemSchema>;

export const galleryItems: GalleryItem[] = galleryItemSchema.array().parse([
  {
    id: "quiet-refresh",
    title: "The quiet refresh",
    category: "Cosmetic",
    treatment: "Teeth Whitening Treatments",
    href: "/services/cosmetic-dentistry/teeth-whitening-treatments",
    caption:
      "An illustrated study in tone: a brighter overall shade while keeping the natural variation that makes a smile read as real.",
    variant: 1,
  },
  {
    id: "softly-defined",
    title: "Softly defined",
    category: "Cosmetic",
    treatment: "Dental Veneers",
    href: "/services/cosmetic-dentistry/dental-veneers",
    caption:
      "A study in proportion — front teeth refined in shape and edge without losing the character of the face around them.",
    variant: 2,
  },
  {
    id: "balanced-arch",
    title: "A balanced arch",
    category: "Cosmetic",
    treatment: "Smile Makeovers",
    href: "/services/cosmetic-dentistry/smile-makeovers",
    caption:
      "An illustrated makeover concept: colour, shape and spacing considered together rather than one tooth at a time.",
    variant: 3,
  },
  {
    id: "same-day-strength",
    title: "Same-day strength",
    category: "Technology",
    treatment: "CEREC Same-Day Crowns",
    href: "/services/dental-technology/cerec-same-day-crowns",
    caption:
      "A study of a digitally designed ceramic crown — one visit, one considered restoration.",
    variant: 4,
  },
  {
    id: "confident-repair",
    title: "A confident repair",
    category: "Restorative",
    treatment: "Dental Fillings",
    href: "/services/restorative-dentistry/dental-fillings",
    caption:
      "Composite resin rebuilt at the edge of a tooth — small, conservative, and shaped to disappear into the smile.",
    variant: 5,
  },
  {
    id: "rooted-function",
    title: "Rooted in function",
    category: "Restorative",
    treatment: "Dental Implants",
    href: "/services/restorative-dentistry/dental-implants",
    caption:
      "An abstract study of a missing tooth restored from the root up, returning a stable surface for everyday eating and speaking.",
    variant: 6,
  },
]);
