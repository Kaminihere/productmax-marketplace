import { Link } from "@tanstack/react-router";
import { formatPrice, type Product } from "@/lib/products";

export function ProductCard({ product, priority }: { product: Product; priority?: boolean }) {
  return (
    <Link to="/products/$productId" params={{ productId: product.id }} className="group block">
      <div className="aspect-square overflow-hidden rounded-2xl bg-secondary">
        <img
          src={product.image}
          alt={product.name}
          width={816}
          height={816}
          loading={priority ? "eager" : "lazy"}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="mt-3 grid grid-cols-[minmax(0,1fr)_auto] gap-2">
        <div className="min-w-0">
          <p className="text-xs uppercase tracking-wider text-muted-foreground">{product.category}</p>
          <h3 className="truncate font-medium text-foreground">{product.name}</h3>
        </div>
        <p className="font-medium tabular-nums">{formatPrice(product.price)}</p>
      </div>
    </Link>
  );
}
