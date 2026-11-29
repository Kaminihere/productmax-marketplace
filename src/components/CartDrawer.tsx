import { Link } from "@tanstack/react-router";
import { X } from "lucide-react";
import { useEffect } from "react";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/products";
import { QtyStepper } from "./QtyStepper";

export function CartDrawer() {
  const { open, setOpen, lines, subtotal, update, remove } = useCart();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  return (
    <div className={`fixed inset-0 z-50 ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
      <div
        onClick={() => setOpen(false)}
        className={`absolute inset-0 bg-foreground/40 transition-opacity ${open ? "opacity-100" : "opacity-0"}`}
      />
      <aside
        role="dialog"
        aria-label="Shopping cart"
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-background shadow-2xl transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-center justify-between border-b border-border px-6 py-5">
          <h2 className="font-display text-2xl">Your cart</h2>
          <button type="button" aria-label="Close cart" onClick={() => setOpen(false)} className="rounded-full p-2 hover:bg-secondary">
            <X className="h-5 w-5" />
          </button>
        </div>
        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center text-muted-foreground">
            <p>Your cart is empty.</p>
            <button type="button" onClick={() => setOpen(false)} className="text-sm font-medium text-primary underline underline-offset-4">
              Keep shopping
            </button>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-border overflow-y-auto px-6">
              {lines.map((l) => (
                <li key={l.id} className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-4 py-5">
                  <img src={l.product.image} alt={l.product.name} width={72} height={72} className="h-18 w-18 rounded-lg bg-secondary object-cover" />
                  <div className="min-w-0">
                    <div className="flex justify-between gap-2">
                      <p className="truncate font-medium">{l.product.name}</p>
                      <p className="shrink-0 tabular-nums">{formatPrice(l.product.price * l.qty)}</p>
                    </div>
                    <p className="text-sm text-muted-foreground">{formatPrice(l.product.price)} each</p>
                    <div className="mt-2 flex items-center justify-between">
                      <QtyStepper value={l.qty} onChange={(n) => update(l.id, n)} label={l.product.name} />
                      <button type="button" onClick={() => remove(l.id)} className="text-sm text-muted-foreground underline-offset-4 hover:text-destructive hover:underline">
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t border-border px-6 py-5">
              <div className="flex justify-between text-base">
                <span>Subtotal</span>
                <span className="font-semibold tabular-nums">{formatPrice(subtotal)}</span>
              </div>
              <Link
                to="/checkout"
                onClick={() => setOpen(false)}
                className="mt-4 flex w-full items-center justify-center rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                Checkout
              </Link>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
