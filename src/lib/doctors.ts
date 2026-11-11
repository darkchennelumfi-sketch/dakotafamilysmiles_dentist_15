import { z } from "zod";

export const doctorSchema = z.object({
  slug: z.string(),
  name: z.string(),
  initials: z.string(),
  role: z.string(),
  summary: z.string(),
  tone: z.enum(["sage", "clay", "gold"]),
});

export type Doctor = z.infer<typeof doctorSchema>;

export const doctors: Doctor[] = [
  {
    slug: "dr-brock-oukrop",
    name: "Dr. Brock Oukrop",
    initials: "BO",
    role: "Dentist",
    summary:
      "One of the three dentists welcoming patients at Dakota Family Smiles in Bismarck, North Dakota.",
    tone: "sage",
  },
  {
    slug: "dr-alison-just",
    name: "Dr. Alison Just",
    initials: "AJ",
    role: "Dentist",
    summary:
      "One of the three dentists welcoming patients at Dakota Family Smiles in Bismarck, North Dakota.",
    tone: "clay",
  },
  {
    slug: "dr-jordan-brummond",
    name: "Dr. Jordan Brummond",
    initials: "JB",
    role: "Dentist",
    summary:
      "One of the three dentists welcoming patients at Dakota Family Smiles in Bismarck, North Dakota.",
    tone: "gold",
  },
];

export function getDoctor(slug: string) {
  return doctors.find((doctor) => doctor.slug === slug);
}

export const teamValues = [
  {
    title: "A proper welcome",
    body: "Every visit starts with a greeting, a name, and enough time to ask questions before anything begins.",
  },
  {
    title: "Plain explanations",
    body: "We walk you through what we see and what we recommend, in language that makes sense outside the treatment room.",
  },
  {
    title: "Comfort as standard",
    body: "Let us know what helps you feel at ease. Small adjustments make a real difference to a dental visit.",
  },
  {
    title: "Follow-through",
    body: "From scheduling to the next step in your plan, the team stays with you rather than handing you off.",
  },
] as const;

export const officeSpaces = [
  {
    index: "01",
    title: "Arrival",
    body: "Check in, settle, and take a breath. The first few minutes set the tone for the rest of the visit.",
  },
  {
    index: "02",
    title: "Your treatment room",
    body: "A private space for your exam, cleaning, or procedure, with room for your questions.",
  },
  {
    index: "03",
    title: "Imaging",
    body: "Digital X-rays and imaging help the team see what is happening beneath the surface before planning care.",
  },
  {
    index: "04",
    title: "The conversation",
    body: "Before you leave, we talk through findings, options, and the next step that makes sense for you.",
  },
] as const;

export const firstVisitSteps = [
  {
    title: "Book your visit",
    body: "Call the practice at 701-751-7300 or send an appointment request online. Tell us whether you are a new or returning patient.",
  },
  {
    title: "Arrive and check in",
    body: "Come to 4204 Boulder Ridge Rd., #140 in Bismarck. The team will confirm your details and get you settled.",
  },
  {
    title: "Meet your care team",
    body: "You will meet the dentist and hygienist looking after you. This is a good time to mention any concerns or sensitivities.",
  },
  {
    title: "Exam and plan",
    body: "Your visit includes an examination and a conversation about what the team sees. Imaging may be used when it is helpful.",
  },
  {
    title: "Next steps",
    body: "If treatment is recommended, the team explains the options and helps you schedule what comes next.",
  },
] as const;
