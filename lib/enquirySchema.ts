import { z } from "zod";

export const enquirySchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
  partnerName: z.string().optional(),
  weddingDate: z.string().optional(),
  package: z.enum(["Essential", "Classic", "Premium", "Not sure yet"]),
  message: z.string().max(600).optional(),
  source: z.string().optional(),
});

export type EnquirySchema = z.infer<typeof enquirySchema>;
