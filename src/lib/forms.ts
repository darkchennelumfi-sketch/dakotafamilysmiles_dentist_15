import { z } from "zod";

const consentSchema = z
  .boolean()
  .refine((value) => value, { message: "Please confirm the team may contact you." });

export const appointmentSchema = z.object({
  service: z.string().min(1, "Choose a service, or select “Not sure yet”."),
  day: z.string().min(1, "Choose a preferred day."),
  time: z.string().min(1, "Choose a preferred time."),
  status: z.enum(["new", "returning"], { message: "Let us know if you are new or returning." }),
  name: z.string().min(2, "Please share your full name."),
  email: z.string().email("Enter a valid email address."),
  phone: z.string().min(7, "Enter a phone number the team can reach you on."),
  message: z.string().max(1200, "Please keep this under 1,200 characters.").optional(),
  consent: consentSchema,
});

export type AppointmentInput = z.infer<typeof appointmentSchema>;

export const messageSchema = z.object({
  name: z.string().min(2, "Please share your full name."),
  email: z.string().email("Enter a valid email address."),
  phone: z.string().min(7, "Enter a phone number the team can reach you on."),
  status: z.enum(["new", "returning"], { message: "Let us know if you are new or returning." }),
  message: z.string().min(5, "Tell us a little about what you need.").max(1200, "Please keep this under 1,200 characters."),
  consent: consentSchema,
});

export type MessageInput = z.infer<typeof messageSchema>;
