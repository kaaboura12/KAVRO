import { z } from "zod";
import { isValidTunisianPhone } from "@/data/tunisia";

export const checkoutSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name."),
  phone: z
    .string()
    .trim()
    .min(8, "Please enter a valid Tunisian phone number.")
    .refine(isValidTunisianPhone, {
      message: "Enter a valid Tunisian number (e.g. +216 20 000 000 or 8 digits).",
    }),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  governorate: z
    .string()
    .trim()
    .min(1, "Please select your governorate."),
  city: z
    .string()
    .trim()
    .min(2, "Please enter your city or delegation."),
  streetAddress: z
    .string()
    .trim()
    .min(5, "Please enter your full street address."),
  deliveryInstructions: z.string().trim().optional(),
  paymentMethod: z.enum(["cod", "card"]),
});

export const contactSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name."),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .optional()
    .or(z.literal(""))
    .refine((val) => !val || isValidTunisianPhone(val), {
      message: "Enter a valid Tunisian phone number or leave blank.",
    }),
  subject: z.string().trim().min(1, "Please choose a subject."),
  message: z
    .string()
    .trim()
    .min(10, "Please share a bit more detail (at least 10 characters)."),
});

export type CheckoutValidationInput = z.infer<typeof checkoutSchema>;
export type ContactValidationInput = z.infer<typeof contactSchema>;

