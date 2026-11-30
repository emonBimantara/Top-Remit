import { z } from 'zod';

export const transferPurposes = [
  'Family Support',
  'Education',
  'Medical Expenses',
  'Living Expenses',
  'Business Payment',
  'Travel Expenses',
  'Personal Transfer',
  'Other',
] as const;

export const recipientSchema = z.object({
  bank: z.string().min(1, 'Please select a bank'),
  accountNumber: z
    .string()
    .min(1, 'Account number is required')
    .regex(/^\d+$/, 'Account number must contain numbers only'),
  fullName: z.string().min(1, 'Full name is required'),
  purpose: z.enum(transferPurposes, {
    error: 'Please select a transfer purpose',
  }),
  email: z.email('Enter a valid email address').or(z.literal('')),
  note: z.string().max(255, 'Note must be 255 characters or fewer'),
});

export type RecipientFormValues = z.infer<typeof recipientSchema>;
