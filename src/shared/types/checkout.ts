export type PaymentMethod = 'credit_card' | 'paypal' | 'apple_pay' | 'bank_transfer';

export interface CheckoutFormData {
  customerName: string;
  phone: string;
  email: string;
  shippingAddress: string;
  projectNotes: string;
  paymentMethod: PaymentMethod;
  cardNumber: string;
  expiration: string;
  cvv: string;
}
