import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { QtyStepper } from "@/components/QtyStepper";
import { useCart } from "@/lib/cart";
import { formatPrice, getProduct } from "@/lib/products";

export const Route = createFileRoute("/products/$productId")({
  loader: ({ params }) => {
    const product = getProduct(params.productId);
    if (!product) throw notFound();
    return { id: product.id, name: product.name, description: product.description };
  },
  head: ({ loaderData }) => {
    const title = loaderData ? `${loaderData.name} — ProductMax` : "Product — ProductMax";
    const desc = loaderData?.description ?? "Shop at ProductMax.";
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(loaderData ? [] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  errorComponent: () => <p className="py-24 text-center">This product didn't load.</p>,
  notFoundComponent: () => (
    <div className="py-24 text-center">
      <p className="font-display text-3xl">Product not found</p>
      <Link to="/" className="mt-4 inline-block text-primary underline underline-offset-4">Back to shop</Link>
    </div>
  ),
  component: ProductPage,
});

function ProductPage() {
  const { id } = Route.useLoaderData();
  const product = getProduct(id)!;
  const { add, setOpen } = useCart();
  const [qty, setQty] = useState(1);

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> All products
      </Link>
      <div className="mt-6 grid gap-8 md:grid-cols-2 md:gap-14">
        <div className="aspect-square overflow-hidden rounded-3xl bg-secondary">
          <img src={product.image} alt={product.name} width={816} height={816} className="h-full w-full object-cover" />
        </div>
        <div className="flex flex-col justify-center">
          <p className="text-xs uppercase tracking-[0.2em] text-primary">{product.category}</p>
          <h1 className="mt-2 font-display text-4xl leading-tight sm:text-5xl">{product.name}</h1>
          <p className="mt-4 text-2xl tabular-nums">{formatPrice(product.price)}</p>
          <p className="mt-6 leading-relaxed text-muted-foreground">{product.description}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <QtyStepper value={qty} onChange={(n) => setQty(Math.max(1, Math.min(99, n)))} label={product.name} />
            <button
              type="button"
              onClick={() => {
                add(product.id, qty);
                toast.success(`${product.name} added to cart`, { action: { label: "View cart", onClick: () => setOpen(true) } });
              }}
              className="flex-1 rounded-full bg-primary px-8 py-3 font-medium text-primary-foreground transition-opacity hover:opacity-90 sm:flex-none"
            >
              Add to cart
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
