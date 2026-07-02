import { z } from "zod";

export const contactSchema = z.object({
  fullName: z.string().min(2, "Please enter your full name."),
  email: z.string().email("Please enter a valid email address."),
  phone: z.string().min(7, "Please enter a valid phone number."),
  company: z.string().optional(),
  service: z.string().min(2, "Please select a service."),
  message: z.string().min(15, "Please share a little more about your goals.")
});

export const newsletterSchema = z.object({
  email: z.string().email("Please enter a valid email address.")
});

export type ContactInput = z.infer<typeof contactSchema>;
export type NewsletterInput = z.infer<typeof newsletterSchema>;
