import { z } from 'zod';
import { validationMessages } from '@shared/ui/components/forms/constants/validationMessages';

export const loginSchema = z.object({
  email: z.email(validationMessages.invalidEmail),
  password: z.string().min(1, validationMessages.passwordRequired),
});

export type LoginValues = z.infer<typeof loginSchema>;
