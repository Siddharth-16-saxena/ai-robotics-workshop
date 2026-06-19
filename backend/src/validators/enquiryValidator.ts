import { z } from 'zod';

export const enquiryValidatorSchema = z.object({
  name: z
    .string()
    .min(2, { message: 'Name must be at least 2 characters' })
    .max(100, { message: 'Name must not exceed 100 characters' })
    .trim(),
  email: z
    .string()
    .email({ message: 'Please enter a valid email address' })
    .trim()
    .toLowerCase(),
  phone: z
    .string()
    .regex(/^[6-9]\d{9}$/, {
      message: 'Please enter a valid 10-digit Indian phone number (starts with 6-9)',
    })
    .trim(),
});

export type EnquiryInput = z.infer<typeof enquiryValidatorSchema>;
