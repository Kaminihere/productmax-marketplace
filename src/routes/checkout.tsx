import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/products";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout — ProductMax" },
      { name: "description", content: "Complete your ProductMax order." },
      { property: "og:title", content: "Checkout — ProductMax" },
      { property: "og:description", content: "Complete your ProductMax order." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Checkout,
});

const schema = z.object({
  fullName: z.string().trim().min(1, "Enter your full name").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  address: z.string().trim().min(1, "Enter your street address").max(200),
  city: z.string().trim().min(1, "Enter your city").max(100),
  postalCode: z.string().trim().min(2, "Enter your postal code").max(20),
  country: z.string().trim().min(1, "Enter your country").max(100),
});
type Field = keyof z.infer<typeof schema>;
const FIELDS: { name: Field; label: string; type?: string; autoComplete: string; wide?: boolean }[] = [
  { name: "fullName", label: "Full name", autoComplete: "name", wide: true },
  { name: "email", label: "Email", type: "email", autoComplete: "email", wide: true },
  { name: "address", label: "Street address", autoComplete: "street-address", wide: true },
  { name: "city", label: "City", autoComplete: "address-level2" },
  { name: "postalCode", label: "Postal code", autoComplete: "postal-code" },
  { name: "country", label: "Country", autoComplete: "country-name", wide: true },
];

function Checkout() {
  const { lines, subtotal, clear } = useCart();
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [placed, setPlaced] = useState<string | null>(null);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const parsed = schema.safeParse(Object.fromEntries(new FormData(e.currentTarget)));
    if (!parsed.success) {
      const next: Partial<Record<Field, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as Field;
        next[key] ??= issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    setPlaced(parsed.data.fullName.split(" ")[0] ?? "");
    clear();
  };

  if (placed !== null) {
    return (
      <main className="mx-auto max-w-lg px-4 py-24 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-primary" />
        <h1 className="mt-4 font-display text-4xl">Thank you{placed ? `, ${placed}` : ""}!</h1>
        <p className="mt-3 text-muted-foreground">Your ProductMax order has been placed.</p>
        <Link to="/" className="mt-8 inline-block rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground">
          Continue shopping
        </Link>
      </main>
    );
  }

  if (lines.length === 0) {
    return (
      <main className="mx-auto max-w-lg px-4 py-24 text-center">
        <h1 className="font-display text-4xl">ProductMax Checkout</h1>
        <p className="mt-3 text-muted-foreground">Your cart is empty.</p>
        <Link to="/" className="mt-8 inline-block rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground">
          Browse products
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-4xl sm:text-5xl">ProductMax Checkout</h1>
      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_380px]">
        <form onSubmit={onSubmit} noValidate className="rounded-3xl border border-border bg-card p-6 sm:p-8">
          <h2 className="font-display text-2xl">Shipping details</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {FIELDS.map((f) => (
              <div key={f.name} className={f.wide ? "sm:col-span-2" : ""}>
                <label htmlFor={f.name} className="text-sm font-medium">{f.label}</label>
                <input
                  id={f.name}
                  name={f.name}
                  type={f.type ?? "text"}
                  autoComplete={f.autoComplete}
                  aria-invalid={!!errors[f.name]}
                  className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-2.5 outline-hidden focus:ring-2 focus:ring-ring aria-invalid:border-destructive"
                />
                {errors[f.name] && <p className="mt-1 text-sm text-destructive">{errors[f.name]}</p>}
              </div>
            ))}
          </div>
          <button type="submit" className="mt-8 w-full rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground transition-opacity hover:opacity-90">
            Place order · {formatPrice(subtotal)}
          </button>
        </form>

        <aside className="h-fit rounded-3xl bg-secondary p-6 sm:p-8">
          <h2 className="font-display text-2xl">Order summary</h2>
          <ul className="mt-6 space-y-4">
            {lines.map((l) => (
              <li key={l.id} className="grid grid-cols-[3.5rem_minmax(0,1fr)_auto] items-center gap-3">
                <img src={l.product.image} alt={l.product.name} width={56} height={56} className="h-14 w-14 rounded-lg object-cover" />
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{l.product.name}</p>
                  <p className="text-sm text-muted-foreground">Qty {l.qty}</p>
                </div>
                <p className="text-sm tabular-nums">{formatPrice(l.product.price * l.qty)}</p>
              </li>
            ))}
          </ul>
          <dl className="mt-6 space-y-2 border-t border-border pt-4 text-sm">
            <div className="flex justify-between"><dt>Subtotal</dt><dd className="tabular-nums">{formatPrice(subtotal)}</dd></div>
            <div className="flex justify-between"><dt>Shipping</dt><dd>Free</dd></div>
            <div className="flex justify-between border-t border-border pt-3 text-base font-semibold"><dt>Total</dt><dd className="tabular-nums">{formatPrice(subtotal)}</dd></div>
          </dl>
        </aside>
      </div>
    </main>
  );
}
