import { Link } from "react-router-dom";
import { collections, products } from "../data/products";
import ProductCard from "../components/ProductCard";
import { ArrowUpRight } from "lucide-react";

export default function Collections() {
  return (
    <div className="pt-16 md:pt-20">
      {/* Header */}
      <section className="border-b border-ink/10 bg-bark-100/30 py-12 md:py-16">
        <div className="container-px mx-auto max-w-7xl">
          <p className="text-sm uppercase tracking-widest text-bark-600">Collections</p>
          <h1 className="mt-2 font-serif text-4xl font-light md:text-5xl">Curated collections</h1>
          <p className="mt-3 max-w-lg text-ink/60">
            Each collection begins with a material and a making method. Explore the series that shape our catalogue.
          </p>
        </div>
      </section>

      {/* Collection features */}
      <div className="container-px mx-auto max-w-7xl py-16">
        <div className="space-y-20">
          {collections.map((col, i) => {
            const colProducts = products.filter((p) => p.collection === col.name);
            const isReversed = i % 2 === 1;
            return (
              <div key={col.slug} className="grid gap-8 lg:grid-cols-2 lg:gap-16 lg:items-center">
                <div className={isReversed ? "lg:order-2" : ""}>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-bark-100">
                    <img
                      src={col.image}
                      alt={col.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                </div>
                <div className={isReversed ? "lg:order-1" : ""}>
                  <p className="text-sm uppercase tracking-widest text-bark-600">
                    Collection {String(i + 1).padStart(2, "0")}
                  </p>
                  <h2 className="mt-3 font-serif text-3xl font-light md:text-4xl">{col.name}</h2>
                  <p className="mt-4 leading-relaxed text-ink/70">{col.description}</p>
                  <div className="mt-6 flex items-center gap-6">
                    <Link to="/shop" className="btn-outline">
                      Explore collection
                    </Link>
                    <span className="text-sm text-ink/50">{col.productCount} pieces</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* All products grid */}
      <section className="bg-bark-100/40 py-20">
        <div className="container-px mx-auto max-w-7xl">
          <div className="mb-10 flex items-end justify-between">
            <h2 className="font-serif text-3xl font-light">View all</h2>
            <Link to="/shop" className="link-underline flex items-center gap-1 text-sm uppercase tracking-wider">
              Shop all <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {products.slice(0, 8).map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
