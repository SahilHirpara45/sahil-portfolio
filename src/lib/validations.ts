import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(80, "Keep the name under 80 characters."),
  email: z.email("Please enter a valid email address.").trim().max(120),
  organization: z.string().trim().max(120, "Keep this under 120 characters.").optional().default(""),
  reason: z.enum(["hiring", "freelance", "other"]).default("hiring"),
  message: z
    .string()
    .trim()
    .min(20, "Please write at least 20 characters so I know how to help.")
    .max(4000, "Keep the message under 4,000 characters."),
  website: z.string().max(0).optional().default(""),
  startedAt: z.coerce.number().int().positive(),
});

export type ContactInput = z.input<typeof contactSchema>;
export type ContactData = z.output<typeof contactSchema>;

export const reasonLabels: Record<ContactData["reason"], string> = {
  hiring: "A full-time role",
  freelance: "A contract or freelance project",
  other: "Something else",
};

export function fieldErrors(error: z.ZodError) {
  const out: Partial<Record<string, string>> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}

export function stripHtml(value: string) {
  return value.replace(/<[^>]*>/g, "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "");
}
