import { describe, it, expect } from 'vitest';
import { configureStore } from '@reduxjs/toolkit';
import cartReducer, {
  addItem,
  removeItem,
  updateQuantity,
  selectSubtotal,
  selectShipping,
  selectGrandTotal,
} from './cartSlice';
import type { CartItem } from './types';

const makeStore = (items: CartItem[] = []) =>
  configureStore({
    reducer: { cart: cartReducer },
    preloadedState: { cart: { items } },
  });

const tile = (id: string, price: number, quantity: number): CartItem => ({
  id,
  name: id,
  image: '',
  price,
  quantity,
});

describe('cartSlice reducers', () => {
  it('addItem adds a new tile with quantity 1', () => {
    const store = makeStore([tile('b', 20, 2)]);
    store.dispatch(addItem({ id: 'a', name: 'A', image: '', price: 10 }));
    expect(store.getState().cart.items).toHaveLength(2);
    const item = store.getState().cart.items.find(i => i.id === 'a');
    expect(item?.quantity).toBe(1);
  });

  it('addItem increments quantity for existing tile', () => {
    const store = makeStore([tile('ocean-wave', 28, 150)]);
    store.dispatch(addItem({ id: 'ocean-wave', name: 'Ocean Wave', image: '', price: 28 }));
    const item = store.getState().cart.items.find(i => i.id === 'ocean-wave');
    expect(item?.quantity).toBe(151);
  });

  it('removeItem removes tile by id', () => {
    const store = makeStore([tile('a', 10, 1), tile('b', 20, 2)]);
    store.dispatch(removeItem('a'));
    expect(store.getState().cart.items).toHaveLength(1);
    expect(store.getState().cart.items[0].id).toBe('b');
  });

  it('removeItem on nonexistent id leaves state unchanged', () => {
    const store = makeStore([tile('a', 10, 1)]);
    store.dispatch(removeItem('z'));
    expect(store.getState().cart.items).toHaveLength(1);
  });

  it('updateQuantity updates quantity, minimum is 1', () => {
    const store = makeStore([tile('a', 10, 5)]);
    store.dispatch(updateQuantity({ id: 'a', quantity: 3 }));
    expect(store.getState().cart.items[0].quantity).toBe(3);
    store.dispatch(updateQuantity({ id: 'a', quantity: 0 }));
    expect(store.getState().cart.items[0].quantity).toBe(1);
  });

  it('updateQuantity on nonexistent id does nothing', () => {
    const store = makeStore([tile('a', 10, 5)]);
    store.dispatch(updateQuantity({ id: 'z', quantity: 99 }));
    expect(store.getState().cart.items[0].quantity).toBe(5);
  });

  it('addItem to empty cart creates single item', () => {
    const store = makeStore([]);
    store.dispatch(addItem({ id: 'x', name: 'X', image: '', price: 15 }));
    expect(store.getState().cart.items).toHaveLength(1);
    expect(store.getState().cart.items[0].quantity).toBe(1);
  });

  it('removeItem from single-item cart leaves empty list', () => {
    const store = makeStore([tile('a', 10, 1)]);
    store.dispatch(removeItem('a'));
    expect(store.getState().cart.items).toHaveLength(0);
  });
});

describe('cart selectors', () => {
  it('subtotal = sum of price * quantity', () => {
    const store = makeStore([tile('a', 10, 3), tile('b', 20, 2)]);
    expect(selectSubtotal(store.getState())).toBe(70);
  });

  it('shipping is $25 when subtotal <= 500', () => {
    const store = makeStore([tile('a', 10, 5)]); // subtotal = 50
    expect(selectShipping(store.getState())).toBe(25);
  });

  it('shipping is $0 when subtotal > 500', () => {
    const store = makeStore([tile('a', 100, 6)]); // subtotal = 600
    expect(selectShipping(store.getState())).toBe(0);
  });

  it('shipping is $0 at exactly $500.01', () => {
    const store = makeStore([tile('a', 50.01, 10)]); // subtotal = 500.1
    expect(selectShipping(store.getState())).toBe(0);
  });

  it('shipping is $25 at exactly $500', () => {
    const store = makeStore([tile('a', 100, 5)]); // subtotal = 500
    expect(selectShipping(store.getState())).toBe(25);
  });

  it('grandTotal = subtotal + shipping', () => {
    const store = makeStore([tile('a', 10, 5)]); // subtotal=50, shipping=25
    expect(selectGrandTotal(store.getState())).toBe(75);
  });

  it('grandTotal = subtotal when shipping is free', () => {
    const store = makeStore([tile('a', 100, 6)]); // subtotal=600, shipping=0
    expect(selectGrandTotal(store.getState())).toBe(600);
  });

  it('subtotal is 0 for empty cart', () => {
    const store = makeStore([]);
    expect(selectSubtotal(store.getState())).toBe(0);
    expect(selectShipping(store.getState())).toBe(25);
    expect(selectGrandTotal(store.getState())).toBe(25);
  });

  it('subtotal rounds correctly with float prices', () => {
    const store = makeStore([tile('a', 28.5, 2), tile('b', 30.0, 3)]);
    expect(selectSubtotal(store.getState())).toBeCloseTo(147);
  });
});
