import { useAppSelector } from '@/app/store';
import { selectSubtotal, selectShipping, selectGrandTotal } from '@/entities/cart';

interface Props {
  showTitle?: boolean;
}

export default function OrderSummary({ showTitle = false }: Props) {
  const subtotal = useAppSelector(selectSubtotal);
  const shipping = useAppSelector(selectShipping);
  const grandTotal = useAppSelector(selectGrandTotal);

  return (
    <div className="border border-border rounded bg-cream-dark p-3">
      {showTitle && (
        <h2
          className="text-sm font-bold tracking-widest uppercase text-brown-dark mb-3 border-b-2 border-gold pb-1"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Order Summary
        </h2>
      )}

      <div className="space-y-1.5 text-xs text-brown">
        {[
          { label: 'SUBTOTAL', value: `$${subtotal.toFixed(2)}` },
          { label: 'SHIPPING', value: shipping === 0 ? 'FREE ($0.00)' : `$${shipping.toFixed(2)}` },
          { label: 'GRAND TOTAL', value: `$${grandTotal.toFixed(2)}`, bold: true },
        ].map(({ label, value, bold }) => (
          <div key={label} className={`flex justify-between ${bold ? 'border-t border-border pt-1.5 font-bold text-brown-dark' : ''}`}>
            <span className="font-semibold">{label}</span>
            <span className={bold ? 'text-terracotta' : ''}>{value}</span>
          </div>
        ))}
      </div>

      {subtotal > 0 && subtotal <= 500 && (
        <p className="text-[10px] text-olive italic mt-2">
          Add ${(500 - subtotal + 0.01).toFixed(2)} more for free shipping!
        </p>
      )}
    </div>
  );
}
