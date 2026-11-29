import { describe, expect, it } from "vitest";
import { addLine, parseStoredCart, setQty, subtotal } from "@/lib/cart-logic";

describe("cart logic", () => {
  it("adding the same product twice increases its quantity", () => {
    expect(addLine(addLine([], "a"), "a")).toEqual([{ id: "a", qty: 2 }]);
  });
  it("setting quantity to zero removes the item", () => {
    expect(setQty([{ id: "a", qty: 2 }], "a", 0)).toEqual([]);
  });
  it("subtotal sums price times quantity", () => {
    const prices: Record<string, number> = { a: 10, b: 2.5 };
    expect(subtotal([{ id: "a", qty: 2 }, { id: "b", qty: 3 }], (id) => prices[id])).toBe(27.5);
  });
  it("ignores corrupt saved carts", () => {
    expect(parseStoredCart("{bad")).toEqual([]);
  });
});
