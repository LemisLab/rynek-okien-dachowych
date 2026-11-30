import { describe, it, expect } from "vitest";
import { addItem, setQty, cartCount, cartTotal } from "../lib/cart-logic";

const a = { id: "a", name: "A", price: 1500 };
describe("cart", () => {
  it("adding the same product twice raises its quantity", () => {
    const items = addItem(addItem([], a), a);
    expect(items).toHaveLength(1);
    expect(items[0]?.qty).toBe(2);
  });
  it("total is price times quantity", () => {
    const items = addItem(addItem([], a), { id: "b", name: "B", price: 950 });
    expect(cartTotal(setQty(items, "a", 2))).toBe(3950);
    expect(cartCount(setQty(items, "a", 2))).toBe(3);
  });
  it("quantity 0 removes the product", () => {
    expect(setQty(addItem([], a), "a", 0)).toEqual([]);
  });
});
