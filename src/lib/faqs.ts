import { z } from "zod";
import { faqSchema } from "@/lib/services";

export const faqGroupSchema = z.object({
  title: z.string(),
  items: z.array(faqSchema),
});

export type FaqGroup = z.infer<typeof faqGroupSchema>;

export const faqGroups: FaqGroup[] = faqGroupSchema.array().parse([
  {
    title: "Appointments",
    items: [
      {
        q: "How do I book an appointment?",
        a: "Call the practice at 701-751-7300 or send a request through the appointment form. Let the team know whether you are a new or returning patient so they can prepare for your visit.",
      },
      {
        q: "What if I need to reschedule?",
        a: "Call the team as soon as you know. They will help you find another time that works.",
      },
      {
        q: "Do you see children?",
        a: "Yes. The practice offers family dental care, including children's dentistry, and welcomes every member of the family.",
      },
      {
        q: "What should I do if I am in pain?",
        a: "Call 701-751-7300 and describe what is happening. The team will advise you on the next step and the earliest appropriate opening.",
      },
    ],
  },
  {
    title: "Location & hours",
    items: [
      {
        q: "Where are you located?",
        a: "4204 Boulder Ridge Rd., #140, Bismarck, ND 58503. Use the directions link on the contact page for the map.",
      },
      {
        q: "What are your hours?",
        a: "Monday through Thursday, 8:00 a.m. to 5:00 p.m. Friday, 8:00 a.m. to 1:00 p.m. Saturday and Sunday are closed.",
      },
      {
        q: "Which communities do you serve?",
        a: "The practice welcomes patients from Bismarck, Mandan, Washburn, Beulah, Wilton and the surrounding areas.",
      },
    ],
  },
  {
    title: "New patients",
    items: [
      {
        q: "Are you accepting new patients?",
        a: "Yes. Dakota Family Smiles welcomes new patients and families. Call the team or send an appointment request to get started.",
      },
      {
        q: "What should I bring to my first visit?",
        a: "A photo ID, your insurance card if you have one, a list of medications, and any questions you want to ask. If you are unsure, call the team and they will help.",
      },
      {
        q: "Do you take my insurance?",
        a: "Coverage varies. Call the team at 701-751-7300 to talk through your insurance benefits and the options available to you.",
      },
      {
        q: "How long will my first visit take?",
        a: "It depends on what is needed. The team can give you a better idea when you book.",
      },
    ],
  },
  {
    title: "Services",
    items: [
      {
        q: "What services do you offer?",
        a: "Cosmetic dentistry, dental technology, general and family dentistry, and restorative dentistry. The full treatment list is on the services page.",
      },
      {
        q: "Do you offer same-day crowns?",
        a: "Yes. CEREC same-day crowns are part of the practice's dental technology services. The team will confirm whether it is suitable for your tooth.",
      },
      {
        q: "Do you offer emergency dentistry?",
        a: "Yes. Call 701-751-7300 so the team can advise you and find the earliest appropriate opening.",
      },
      {
        q: "Can I have cosmetic and general care in one place?",
        a: "Yes. Cosmetic, general and family, restorative, and technology-supported care are all offered by the practice.",
      },
    ],
  },
]);

export const homeFaqs = [
  faqGroups[3].items[0],
  faqGroups[1].items[0],
  faqGroups[1].items[1],
  faqGroups[2].items[0],
];
