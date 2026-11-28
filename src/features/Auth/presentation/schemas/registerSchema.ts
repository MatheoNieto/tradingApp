import { z } from 'zod';
import { validationMessages } from '@shared/ui/components/forms/constants/validationMessages';

export const registerUserSchema = z.object({
  name: z.string().trim().min(1, validationMessages.required),
  email: z.email(validationMessages.invalidEmail),
  password: z.string().min(3, validationMessages.passwordRequired),
});

export type RegisterUserValues = z.infer<typeof registerUserSchema>;
