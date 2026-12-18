import { z } from "zod";

const addressSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(30, "Name must be at most 30 characters"),
  details: z
    .string()
    .trim()
    .min(5, "Details must be at least 5 characters")
    .max(150, "Details must be at most 150 characters"),
  phone: z
    .string()
    .trim()
    .regex(/^01[0125][0-9]{8}$/, "Enter a valid Egyptian phone number"),
  city: z
    .string()
    .trim()
    .min(2, "City must be at least 2 characters")
    .max(30, "City must be at most 30 characters"),
});

export default addressSchema;