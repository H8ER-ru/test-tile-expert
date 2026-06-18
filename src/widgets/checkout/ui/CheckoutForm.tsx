import { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion, AnimatePresence } from 'framer-motion';
import type { PaymentMethod } from '@/shared/types';
import { Field } from '@/shared/ui/Field';
import { checkoutSchema } from '../model/schema';
import type { CheckoutSchema } from '../model/schema';
import OrderSummary from './OrderSummary';

const PAYMENT_METHODS: { id: PaymentMethod; label: string; icon: string }[] = [
  { id: 'credit_card',   label: 'Credit / Debit Card', icon: '💳' },
  { id: 'paypal',        label: 'PayPal',              icon: '🅿️' },
  { id: 'apple_pay',     label: 'Apple Pay',           icon: '🍎' },
  { id: 'bank_transfer', label: 'Bank Transfer',       icon: '🏦' },
];

const inputCls =
  'w-full border border-border rounded px-2 py-1.5 text-xs bg-white focus:outline-none focus:ring-1 focus:ring-gold placeholder:text-brown/50';

export default function CheckoutForm() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<CheckoutSchema>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      paymentMethod: 'credit_card',
      projectNotes: '',
      cardNumber: '',
      expiration: '',
      cvv: '',
    },
  });

  const paymentMethod = useWatch({ control, name: 'paymentMethod' });

  const onSubmit = (_data: CheckoutSchema) => {
    console.log(_data);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="border-2 border-olive rounded bg-cream p-6 text-center"
      >
        <p className="text-2xl mb-2">✅</p>
        <h3 className="font-bold text-brown-dark text-lg mb-1" style={{ fontFamily: 'var(--font-display)' }}>
          Order Placed!
        </h3>
        <p className="text-xs text-brown">Thank you! We'll contact you shortly.</p>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="border-2 border-border rounded bg-cream p-3 flex flex-col gap-3"
    >
      <h2
        className="text-sm font-bold tracking-widest uppercase text-brown-dark border-b-2 border-gold pb-1"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        Order Summary
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        <Field label="CUSTOMER NAME" error={errors.customerName?.message}>
          <input {...register('customerName')} placeholder="Full Name" className={inputCls} />
        </Field>
        <Field label="PHONE" error={errors.phone?.message}>
          <input {...register('phone')} placeholder="+1 (555) 000-0000" className={inputCls} />
        </Field>
        <Field label="EMAIL" error={errors.email?.message}>
          <input {...register('email')} type="email" placeholder="your@email.com" className={inputCls} />
        </Field>
        <Field label="SHIPPING ADDRESS" error={errors.shippingAddress?.message}>
          <input {...register('shippingAddress')} placeholder="123 Main St, City" className={inputCls} />
        </Field>
      </div>
      <Field label="PROJECT NOTES" error={undefined}>
        <textarea
          {...register('projectNotes')}
          placeholder="Any special requirements..."
          rows={2}
          className={inputCls + ' resize-none'}
        />
      </Field>

      <OrderSummary />

      <div>
        <p className="text-[10px] font-bold tracking-widest uppercase text-brown mb-2">
          Select Payment Method
        </p>
        <div className="grid grid-cols-2 gap-2">
          {PAYMENT_METHODS.map(pm => (
            <label
              key={pm.id}
              className={[
                'flex items-center gap-2 p-2 border-2 rounded cursor-pointer transition-colors text-xs font-semibold',
                paymentMethod === pm.id
                  ? 'border-gold bg-gold/10 text-brown-dark'
                  : 'border-border text-brown hover:border-brown-light',
              ].join(' ')}
            >
              <input type="radio" value={pm.id} {...register('paymentMethod')} className="sr-only" />
              <span>{pm.icon}</span>
              <span>{pm.label}</span>
            </label>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {paymentMethod === 'credit_card' && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="border border-border rounded p-2 bg-cream-dark space-y-2">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs">💳</span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-brown">VISA · MASTERCARD</span>
              </div>
              <Field label="CARD NUMBER" error={errors.cardNumber?.message}>
                <input
                  {...register('cardNumber')}
                  placeholder="1234 5678 9012 3456"
                  maxLength={19}
                  className={inputCls}
                  onChange={e => {
                    const v = e.target.value.replace(/\D/g, '').slice(0, 16);
                    e.target.value = v.replace(/(.{4})/g, '$1 ').trim();
                  }}
                />
              </Field>
              <div className="grid grid-cols-2 gap-2">
                <Field label="EXPIRATION" error={undefined}>
                  <input
                    {...register('expiration')}
                    placeholder="MM/YY"
                    maxLength={5}
                    className={inputCls}
                  />
                </Field>
                <Field label="CVV" error={undefined}>
                  <input
                    {...register('cvv')}
                    placeholder="CVV"
                    maxLength={4}
                    type="password"
                    className={inputCls}
                  />
                </Field>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        type="submit"
        className="w-full py-3 bg-brown-dark text-cream font-bold tracking-widest uppercase text-sm rounded hover:bg-brown transition-colors"
      >
        🔒 Place Secure Order
      </motion.button>
    </form>
  );
}
