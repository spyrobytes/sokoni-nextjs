import { z } from 'zod';

// Regex patterns from original validation
const VALID_NAME_REGEX = /^[a-zA-Z]+$/;

// Newsletter form schema
export const newsletterFormSchema = z.object({
  firstName: z
    .string()
    .min(3, 'First name must be at least 3 characters')
    .max(25, 'First name must not exceed 25 characters')
    .regex(VALID_NAME_REGEX, 'First name must contain only alphabetic characters'),
  lastName: z
    .string()
    .min(3, 'Last name must be at least 3 characters')
    .max(25, 'Last name must not exceed 25 characters')
    .regex(VALID_NAME_REGEX, 'Last name must contain only alphabetic characters'),
  email: z
    .string()
    .email('Please enter a valid email address'),
});

export type NewsletterFormData = z.infer<typeof newsletterFormSchema>;
