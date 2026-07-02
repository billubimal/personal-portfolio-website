"use server";

import { contactSchema, type ContactInput } from "@/lib/validations";

export async function submitContactAction(input: ContactInput) {
  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, errors: parsed.error.flatten() };
  }

  // Future server-side email, CRM, or CMS integration belongs here.
  return { success: true };
}
