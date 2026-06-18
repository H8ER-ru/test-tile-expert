import { describe, it, expect } from 'vitest';
import { checkoutSchema } from './schema';

const validBase = {
  customerName: 'Alice Smith',
  phone: '1234567',
  email: 'alice@example.com',
  shippingAddress: '123 Main St',
  paymentMethod: 'paypal' as const,
  projectNotes: '',
  cardNumber: '',
  expiration: '',
  cvv: '',
};

describe('checkoutSchema validation', () => {
  it('accepts valid data with paypal', async () => {
    const result = await checkoutSchema.safeParseAsync(validBase);
    expect(result.success).toBe(true);
  });

  it('accepts valid data with apple_pay', async () => {
    const result = await checkoutSchema.safeParseAsync({ ...validBase, paymentMethod: 'apple_pay' as const });
    expect(result.success).toBe(true);
  });

  it('accepts valid data with bank_transfer', async () => {
    const result = await checkoutSchema.safeParseAsync({ ...validBase, paymentMethod: 'bank_transfer' as const });
    expect(result.success).toBe(true);
  });

  it('rejects name shorter than 2 chars', async () => {
    const result = await checkoutSchema.safeParseAsync({ ...validBase, customerName: 'A' });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues.some(e => e.path.includes('customerName'))).toBe(true);
    }
  });

  it('rejects empty name', async () => {
    const result = await checkoutSchema.safeParseAsync({ ...validBase, customerName: '' });
    expect(result.success).toBe(false);
  });

  it('rejects invalid email', async () => {
    const result = await checkoutSchema.safeParseAsync({ ...validBase, email: 'not-an-email' });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues.some(e => e.path.includes('email'))).toBe(true);
    }
  });

  it('rejects email without domain', async () => {
    const result = await checkoutSchema.safeParseAsync({ ...validBase, email: 'user@' });
    expect(result.success).toBe(false);
  });

  it('rejects phone shorter than 7 chars', async () => {
    const result = await checkoutSchema.safeParseAsync({ ...validBase, phone: '123456' });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues.some(e => e.path.includes('phone'))).toBe(true);
    }
  });

  it('accepts phone with exactly 7 chars', async () => {
    const result = await checkoutSchema.safeParseAsync({ ...validBase, phone: '1234567' });
    expect(result.success).toBe(true);
  });

  it('rejects address shorter than 5 chars', async () => {
    const result = await checkoutSchema.safeParseAsync({ ...validBase, shippingAddress: '1 St' });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues.some(e => e.path.includes('shippingAddress'))).toBe(true);
    }
  });

  it('projectNotes accepts empty string', async () => {
    const result = await checkoutSchema.safeParseAsync({ ...validBase, projectNotes: '' });
    expect(result.success).toBe(true);
  });

  it('rejects credit_card with missing card number', async () => {
    const result = await checkoutSchema.safeParseAsync({
      ...validBase,
      paymentMethod: 'credit_card' as const,
      cardNumber: '',
      expiration: '12/26',
      cvv: '123',
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues.some(e => e.path.includes('cardNumber'))).toBe(true);
    }
  });

  it('rejects credit_card with incomplete card number (< 16 digits)', async () => {
    const result = await checkoutSchema.safeParseAsync({
      ...validBase,
      paymentMethod: 'credit_card' as const,
      cardNumber: '1234 5678',
      expiration: '12/26',
      cvv: '123',
    });
    expect(result.success).toBe(false);
  });

  it('rejects credit_card with short expiration', async () => {
    const result = await checkoutSchema.safeParseAsync({
      ...validBase,
      paymentMethod: 'credit_card' as const,
      cardNumber: '1234 5678 9012 3456',
      expiration: '1',
      cvv: '123',
    });
    expect(result.success).toBe(false);
  });

  it('rejects credit_card with short cvv', async () => {
    const result = await checkoutSchema.safeParseAsync({
      ...validBase,
      paymentMethod: 'credit_card' as const,
      cardNumber: '1234 5678 9012 3456',
      expiration: '12/26',
      cvv: '12',
    });
    expect(result.success).toBe(false);
  });

  it('accepts valid credit_card with all fields filled', async () => {
    const result = await checkoutSchema.safeParseAsync({
      ...validBase,
      paymentMethod: 'credit_card' as const,
      cardNumber: '1234 5678 9012 3456',
      expiration: '12/26',
      cvv: '123',
    });
    expect(result.success).toBe(true);
  });

  it('accepts credit_card with 4-digit cvv', async () => {
    const result = await checkoutSchema.safeParseAsync({
      ...validBase,
      paymentMethod: 'credit_card' as const,
      cardNumber: '1234 5678 9012 3456',
      expiration: '12/26',
      cvv: '1234',
    });
    expect(result.success).toBe(true);
  });
});
