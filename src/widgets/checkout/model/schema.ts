import { z } from 'zod';

export const checkoutSchema = z.object({
  customerName: z.string().min(2, 'Name is required'),
  phone: z.string().min(7, 'Enter a valid phone number'),
  email: z.string().email('Enter a valid email'),
  shippingAddress: z.string().min(5, 'Address is required'),
  projectNotes: z.string(),
  paymentMethod: z.enum(['credit_card', 'paypal', 'apple_pay', 'bank_transfer']),
  cardNumber: z.string(),
  expiration: z.string(),
  cvv: z.string(),
}).refine(data => {
  if (data.paymentMethod === 'credit_card') {
    return (
      data.cardNumber.replace(/\s/g, '').length === 16 &&
      data.expiration.length >= 4 &&
      data.cvv.length >= 3
    );
  }
  return true;
}, {
  message: 'Please fill in all card details',
  path: ['cardNumber'],
});

export type CheckoutSchema = z.infer<typeof checkoutSchema>;
