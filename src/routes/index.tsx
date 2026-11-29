import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { CATEGORIES, filterProducts, PRODUCTS } from "@/lib/products";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { q?: string; category?: string } => ({
    ...(typeof search["q"] === "string" && search["q"] ? { q: search["q"] } : {}),
    ...(typeof search["category"] === "string" && search["category"] ? { category: search["category"] } : {}),
  }),
  head: () => ({
    meta: [
      { title: "ProductMax — Shop thoughtfully made goods" },
      { name: "description", content: "Browse ProductMax's collection of audio, home, apparel and accessories." },
      { property: "og:title", content: "ProductMax — Shop thoughtfully made goods" },
      { property: "og:description", content: "Browse ProductMax's collection of audio, home, apparel and accessories." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { q = "", category = "" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const results = filterProducts(PRODUCTS, q, category);
  const setSearch = (next: { q?: string; category?: string }) =>
    navigate({
      to: ".",
      search: (prev) => {
        const merged = { ...prev, ...next };
        return {
          ...(merged.q ? { q: merged.q } : {}),
          ...(merged.category ? { category: merged.category } : {}),
        };
      },
      replace: true,
    });

  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-6">
      <section className="py-12 sm:py-20">
        <p className="text-sm uppercase tracking-[0.2em] text-primary">New season</p>
        <h1 className="mt-3 max-w-2xl font-display text-4xl leading-tight sm:text-6xl">
          Everyday things, made to last.
        </h1>
        <p className="mt-4 max-w-xl text-muted-foreground">
          A small, considered collection of audio, home, apparel and accessories from ProductMax.
        </p>
      </section>

      <section className="flex flex-col gap-4 border-y border-border py-5 md:flex-row md:items-center md:justify-between">
        <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1" role="group" aria-label="Filter by category">
          {["", ...CATEGORIES].map((c) => (
            <button
              key={c || "all"}
              type="button"
              aria-pressed={category === c}
              onClick={() => setSearch({ category: c })}
              className={`shrink-0 rounded-full border px-4 py-1.5 text-sm transition-colors ${
                category === c
                  ? "border-foreground bg-foreground text-background"
                  : "border-border bg-card text-foreground hover:bg-secondary"
              }`}
            >
              {c || "All"}
            </button>
          ))}
        </div>
        <label className="relative block md:w-72">
          <span className="sr-only">Search products</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={q}
            maxLength={100}
            onChange={(e) => setSearch({ q: e.target.value })}
            placeholder="Search products"
            className="w-full rounded-full border border-input bg-card py-2 pl-9 pr-4 text-sm outline-hidden focus:ring-2 focus:ring-ring"
          />
        </label>
      </section>

      <p className="mt-6 text-sm text-muted-foreground">
        {results.length} {results.length === 1 ? "product" : "products"}
      </p>
      {results.length === 0 ? (
        <p className="py-20 text-center text-muted-foreground">No products match your search.</p>
      ) : (
        <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
          {results.map((p, i) => (
            <ProductCard key={p.id} product={p} priority={i < 4} />
          ))}
        </div>
      )}
    </main>
  );
}
