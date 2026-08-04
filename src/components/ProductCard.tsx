import { Link } from "react-router-dom";
import type { Product } from "../data/products";
import { useCart } from "../context/CartContext";
import { Star } from "lucide-react";

export default function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { addItem } = useCart();
  const price = product.onSale && product.salePrice ? product.salePrice : product.price;

  return (
    <div
      className="group animate-fade-up"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <Link to={`/product/${product.slug}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-bark-100">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          {product.onSale && (
            <span className="absolute left-3 top-3 rounded-full bg-clay-500 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-bark-50">
              Sale
            </span>
          )}
          {product.newArrival && !product.onSale && (
            <span className="absolute left-3 top-3 rounded-full bg-moss-500 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-bark-50">
              New
            </span>
          )}
          {product.bestseller && !product.onSale && !product.newArrival && (
            <span className="absolute left-3 top-3 rounded-full bg-ink px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-bark-50">
              Bestseller
            </span>
          )}
          <button
            onClick={(e) => {
              e.preventDefault();
              addItem(product);
            }}
            className="absolute bottom-3 left-3 right-3 translate-y-2 rounded-full bg-bark-50/90 py-3 text-xs font-medium uppercase tracking-wider opacity-0 backdrop-blur-sm transition-all duration-300 hover:bg-bark-50 group-hover:translate-y-0 group-hover:opacity-100"
          >
            Add to Bag
          </button>
        </div>
      </Link>
      <div className="mt-4">
        <div className="flex items-center justify-between">
          <Link to={`/product/${product.slug}`}>
            <h3 className="font-serif text-lg font-medium hover:underline">{product.name}</h3>
          </Link>
          <div className="flex items-center gap-1 text-xs text-ink/50">
            <Star className="h-3 w-3 fill-bark-400 text-bark-400" />
            <span>{product.rating}</span>
          </div>
        </div>
        <p className="mt-1 text-sm text-ink/60">{product.category}</p>
        <div className="mt-2 flex items-center gap-2">
          <span className="text-sm font-medium">${price.toLocaleString()}</span>
          {product.onSale && product.salePrice && (
            <span className="text-sm text-ink/40 line-through">${product.price.toLocaleString()}</span>
          )}
        </div>
      </div>
    </div>
  );
}
