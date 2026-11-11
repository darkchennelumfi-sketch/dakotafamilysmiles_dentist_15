import { z } from "zod";

export const practiceSchema = z.object({
  name: z.string(),
  shortName: z.string(),
  phone: z.string(),
  phoneHref: z.string(),
  email: z.string(),
  address: z.object({
    street: z.string(),
    city: z.string(),
    state: z.string(),
    zip: z.string(),
    full: z.string(),
  }),
  mapsUrl: z.string().url(),
  socials: z.object({
    facebook: z.string().url(),
    instagram: z.string().url(),
  }),
  serviceArea: z.array(z.string()),
  hours: z.array(
    z.object({
      day: z.string(),
      short: z.string(),
      opens: z.string().nullable(),
      closes: z.string().nullable(),
      display: z.string(),
    }),
  ),
  dentists: z.array(z.string()),
  copyright: z.string(),
});

export type Practice = z.infer<typeof practiceSchema>;

export const practice: Practice = practiceSchema.parse({
  name: "Dakota Family Smiles",
  shortName: "Dakota Family Smiles",
  phone: "701-751-7300",
  phoneHref: "tel:701-751-7300",
  email: "info@dakotafamilysmiles.com",
  address: {
    street: "4204 Boulder Ridge Rd., #140",
    city: "Bismarck",
    state: "ND",
    zip: "58503",
    full: "4204 Boulder Ridge Rd., #140, Bismarck, ND 58503",
  },
  mapsUrl: "https://goo.gl/maps/kgi7rAV7KDz2TJQa7",
  socials: {
    facebook: "https://www.facebook.com/dakotafamilysmilesnd",
    instagram: "https://www.instagram.com/dakotafamilysmiles/",
  },
  serviceArea: ["Bismarck", "Mandan", "Washburn", "Beulah", "Wilton"],
  hours: [
    {
      day: "Monday",
      short: "Mon",
      opens: "8:00 a.m.",
      closes: "5:00 p.m.",
      display: "8:00 a.m. – 5:00 p.m.",
    },
    {
      day: "Tuesday",
      short: "Tue",
      opens: "8:00 a.m.",
      closes: "5:00 p.m.",
      display: "8:00 a.m. – 5:00 p.m.",
    },
    {
      day: "Wednesday",
      short: "Wed",
      opens: "8:00 a.m.",
      closes: "5:00 p.m.",
      display: "8:00 a.m. – 5:00 p.m.",
    },
    {
      day: "Thursday",
      short: "Thu",
      opens: "8:00 a.m.",
      closes: "5:00 p.m.",
      display: "8:00 a.m. – 5:00 p.m.",
    },
    {
      day: "Friday",
      short: "Fri",
      opens: "8:00 a.m.",
      closes: "1:00 p.m.",
      display: "8:00 a.m. – 1:00 p.m.",
    },
    { day: "Saturday", short: "Sat", opens: null, closes: null, display: "Closed" },
    { day: "Sunday", short: "Sun", opens: null, closes: null, display: "Closed" },
  ],
  dentists: ["Dr. Brock Oukrop", "Dr. Alison Just", "Dr. Jordan Brummond"],
  copyright: "© Copyright 2026 Dakota Family Smiles",
});

export const introduction =
  "We offer high-quality, personalized dental care in Bismarck, North Dakota, for every member of your family. We also welcome patients from Mandan, Washburn, Beulah, Wilton and the surrounding areas.";

export const navigation = [
  { label: "Home", href: "/" },
  { label: "Meet Us", href: "/meet-us" },
  { label: "Services", href: "/services" },
  { label: "Patient Resources", href: "/patient-resources" },
  { label: "Contact", href: "/contact" },
] as const;

export const meetUsLinks = [
  { label: "Meet Our Dentists", href: "/meet-us/meet-our-dentists", description: "Three dentists, one coordinated team." },
  { label: "Meet Our Team", href: "/meet-us/meet-our-team", description: "The people who make the visit feel easy." },
  { label: "Office Tour", href: "/office-tour", description: "What to expect when you arrive." },
] as const;

export const patientResourceLinks = [
  { label: "Financial Options", href: "/patient-resources/financial-options", description: "Clear answers about cost." },
  { label: "Patient Forms", href: "/patient-resources/patient-forms", description: "Share your details before you arrive." },
  { label: "Reviews", href: "/patient-resources/reviews", description: "In the words of our patients." },
  { label: "Smile Gallery", href: "/patient-resources/smile-gallery", description: "An illustrated look at treatment ideas." },
  { label: "Your First Visit", href: "/patient-resources/first-visit", description: "Step by step, start to finish." },
  { label: "FAQ", href: "/faq", description: "Good questions, straight answers." },
] as const;

export type Review = {
  name: string;
  quote: string;
};

export const reviews: Review[] = [
  {
    name: "Kimi C.",
    quote:
      "Jordan has been my dentist. I've been in for routine cleaning, pics and x-rays, and most recently a tooth extraction. The team here has been nothing but awesome. Highly recommend!",
  },
  {
    name: "Neal B.",
    quote:
      "Kristen was very thorough in her cleaning and gave very good insights into my overall dental health. Best Hygienist experience I have had! Dr. Just was also wonderful as always.",
  },
  {
    name: "Melissa F.",
    quote:
      "This clinic goes above & beyond for their patients! We are new patients and needed an urgent appointment. Dakota Family Smiles got us right in the same day due to a cancellation. I came in with my toddler who is autistic and the entire staff was so helpful and welcoming to us. They were patient and helped me when I needed it most. Thank you all so much!!! You truly have the best service!",
  },
];
