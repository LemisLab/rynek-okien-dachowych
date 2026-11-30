export type CartItem = { id: string; name: string; price: number; qty: number };

export function addItem(items: CartItem[], item: Omit<CartItem, "qty">, qty = 1): CartItem[] {
  const existing = items.find((i) => i.id === item.id);
  if (existing) return items.map((i) => (i.id === item.id ? { ...i, qty: i.qty + qty } : i));
  return [...items, { ...item, qty }];
}

export function setQty(items: CartItem[], id: string, qty: number): CartItem[] {
  if (qty <= 0) return items.filter((i) => i.id !== id);
  return items.map((i) => (i.id === id ? { ...i, qty } : i));
}

export const cartCount = (items: CartItem[]) => items.reduce((n, i) => n + i.qty, 0);
export const cartTotal = (items: CartItem[]) => items.reduce((n, i) => n + i.qty * i.price, 0);
export const formatPrice = (v: number) =>
  new Intl.NumberFormat("pl-PL", { style: "currency", currency: "PLN" }).format(v);
