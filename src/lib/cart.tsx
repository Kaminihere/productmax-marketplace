import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { addLine, parseStoredCart, setQty, subtotal, type CartLine } from "./cart-logic";
import { getProduct, PRODUCTS, type Product } from "./products";

const KEY = "productmax-cart";

type CartCtx = {
  lines: (CartLine & { product: Product })[];
  count: number;
  subtotal: number;
  open: boolean;
  setOpen: (o: boolean) => void;
  add: (id: string, qty?: number) => void;
  update: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
};

const Ctx = createContext<CartCtx | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [raw, setRaw] = useState<CartLine[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setRaw(parseStoredCart(localStorage.getItem(KEY)).filter((l) => getProduct(l.id)));
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem(KEY, JSON.stringify(raw));
  }, [raw, loaded]);

  const value = useMemo<CartCtx>(() => {
    const lines = raw.flatMap((l) => {
      const product = PRODUCTS.find((p) => p.id === l.id);
      return product ? [{ ...l, product }] : [];
    });
    return {
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      subtotal: subtotal(raw, (id) => getProduct(id)?.price),
      open,
      setOpen,
      add: (id, qty = 1) => setRaw((r) => addLine(r, id, qty)),
      update: (id, qty) => setRaw((r) => setQty(r, id, qty)),
      remove: (id) => setRaw((r) => setQty(r, id, 0)),
      clear: () => setRaw([]),
    };
  }, [raw, open]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used inside CartProvider");
  return c;
}
