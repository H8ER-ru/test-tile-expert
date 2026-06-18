import { useAppSelector } from '@/app/store';
import { selectSubtotal, selectShipping, selectGrandTotal } from '@/entities/cart';

export default function CartSummary() {
  const subtotal = useAppSelector(selectSubtotal);
  const shipping = useAppSelector(selectShipping);
  const grandTotal = useAppSelector(selectGrandTotal);

  return (
    <div className="mt-2 border-t-2 border-border pt-2 space-y-1 text-xs">
      <div className="flex justify-between">
        <span className="font-semibold text-brown">SUBTOTAL</span>
        <span className="font-bold text-brown-dark">${subtotal.toFixed(2)}</span>
      </div>
      <div className="flex justify-between">
        <span className="font-semibold text-brown">SHIPPING</span>
        <span className="font-bold text-brown-dark">
          {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
        </span>
      </div>
      <div className="flex justify-between border-t border-border pt-1">
        <span className="font-bold text-brown-dark uppercase">Grand Total</span>
        <span className="font-bold text-terracotta">${grandTotal.toFixed(2)}</span>
      </div>
    </div>
  );
}
