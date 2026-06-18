import { motion } from 'framer-motion';
import type { CartItem } from '@/entities/cart';
import { removeItem, updateQuantity } from '@/entities/cart';
import { useAppDispatch } from '@/app/store';

interface Props {
  item: CartItem;
}

export default function CartRow({ item }: Props) {
  const dispatch = useAppDispatch();

  const decrement = () => {
    if (item.quantity > 1) dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }));
  };
  const increment = () => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }));

  return (
    <motion.tr
      layout
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.2 }}
      className="border-b border-border last:border-0"
    >
      <td className="py-2 pr-2">
        <div className="flex items-center gap-2">
          <img
            src={item.image}
            alt={item.name}
            className="w-9 h-9 rounded object-cover border border-border bg-cream-dark shrink-0"
            onError={e => { (e.target as HTMLImageElement).src = '/tiles/placeholder.svg'; }}
          />
          <span className="text-xs font-semibold text-brown-dark leading-tight">
            {item.name}
          </span>
        </div>
      </td>

      <td className="py-2 px-1 text-center">
        <div className="flex items-center justify-center gap-1">
          <button
            onClick={decrement}
            className="w-5 h-5 flex items-center justify-center border border-border rounded text-brown hover:bg-cream-dark transition-colors text-xs leading-none"
            aria-label="Decrease"
          >−</button>
          <input
            type="number"
            min={1}
            value={item.quantity}
            onChange={e => dispatch(updateQuantity({ id: item.id, quantity: Number(e.target.value) }))}
            className="w-12 text-center border border-border rounded px-1 py-0.5 text-xs bg-white focus:outline-none focus:ring-1 focus:ring-gold"
          />
          <button
            onClick={increment}
            className="w-5 h-5 flex items-center justify-center border border-border rounded text-brown hover:bg-cream-dark transition-colors text-xs leading-none"
            aria-label="Increase"
          >+</button>
        </div>
      </td>

      <td className="py-2 px-1 text-center text-xs text-brown whitespace-nowrap">
        ${item.price.toFixed(2)}
      </td>

      <td className="py-2 pl-1 text-center">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => dispatch(removeItem(item.id))}
          className="text-terracotta hover:text-terracotta-light transition-colors text-base leading-none"
          aria-label={`Remove ${item.name}`}
          title="Remove"
        >
          ✕
        </motion.button>
      </td>
    </motion.tr>
  );
}
