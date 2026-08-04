import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { products, categories, finishes, designers } from "../data/products";
import type { Category } from "../data/products";
import ProductCard from "../components/ProductCard";
import { SlidersHorizontal, X } from "lucide-react";

const sortOptions = ["Newest", "Price: Low to High", "Price: High to Low", "Best Rated"] as const;
type SortOption = (typeof sortOptions)[number];

interface FilterPanelProps {
  selectedCategory: Category | null;
  selectedFinish: string;
  selectedDesigner: string;
  maxPrice: number;
  activeFilterCount: number;
  updateParam: (key: string, value: string) => void;
  resetFilters: () => void;
}

function FilterPanel({
  selectedCategory,
  selectedFinish,
  selectedDesigner,
  maxPrice,
  activeFilterCount,
  updateParam,
  resetFilters,
}: FilterPanelProps) {
  return (
    <div className="space-y-8">
      <div>
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest text-ink/50">Category</h3>
        <div className="space-y-2">
          <button
            onClick={() => updateParam("category", "")}
            className={`block text-sm transition-colors ${!selectedCategory ? "font-medium text-ink" : "text-ink/60 hover:text-ink"}`}
          >
            All Furniture
          </button>
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => updateParam("category", cat.name)}
              className={`block text-sm transition-colors ${selectedCategory === cat.name ? "font-medium text-ink" : "text-ink/60 hover:text-ink"}`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest text-ink/50">Finish</h3>
        <div className="space-y-2">
          <button
            onClick={() => updateParam("finish", "")}
            className={`block text-sm transition-colors ${!selectedFinish ? "font-medium text-ink" : "text-ink/60 hover:text-ink"}`}
          >
            All finishes
          </button>
          {finishes.map((f) => (
            <button
              key={f}
              onClick={() => updateParam("finish", f)}
              className={`block text-sm transition-colors ${selectedFinish === f ? "font-medium text-ink" : "text-ink/60 hover:text-ink"}`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest text-ink/50">Designer</h3>
        <div className="space-y-2">
          <button
            onClick={() => updateParam("designer", "")}
            className={`block text-sm transition-colors ${!selectedDesigner ? "font-medium text-ink" : "text-ink/60 hover:text-ink"}`}
          >
            All designers
          </button>
          {designers.map((d) => (
            <button
              key={d}
              onClick={() => updateParam("designer", d)}
              className={`block text-sm transition-colors ${selectedDesigner === d ? "font-medium text-ink" : "text-ink/60 hover:text-ink"}`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest text-ink/50">Maximum price</h3>
        <input
          type="range"
          min={500}
          max={5000}
          step={100}
          value={maxPrice || 5000}
          onChange={(e) => updateParam("maxPrice", e.target.value)}
          className="w-full accent-bark-700"
        />
        <p className="mt-2 text-sm text-ink/60">
          {maxPrice ? `Up to $${Number(maxPrice).toLocaleString()}` : "Any price"}
        </p>
      </div>

      {activeFilterCount > 0 && (
        <button onClick={resetFilters} className="flex items-center gap-2 text-sm text-bark-600 hover:text-ink">
          <X className="h-4 w-4" /> Reset filters
        </button>
      )}
    </div>
  );
}

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);

  const selectedCategory = searchParams.get("category") as Category | null;
  const selectedFinish = searchParams.get("finish") || "";
  const selectedDesigner = searchParams.get("designer") || "";
  const maxPrice = Number(searchParams.get("maxPrice") || "0");
  const sort = (searchParams.get("sort") as SortOption) || "Newest";

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (value) {
      next.set(key, value);
    } else {
      next.delete(key);
    }
    setSearchParams(next);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [searchParams]);

  const filtered = useMemo(() => {
    let result = [...products];
    if (selectedCategory) result = result.filter((p) => p.category === selectedCategory);
    if (selectedFinish) result = result.filter((p) => p.finish === selectedFinish);
    if (selectedDesigner) result = result.filter((p) => p.designer === selectedDesigner);
    if (maxPrice) result = result.filter((p) => {
      const price = p.onSale && p.salePrice ? p.salePrice : p.price;
      return price <= maxPrice;
    });

    switch (sort) {
      case "Price: Low to High":
        result.sort((a, b) => (a.onSale && a.salePrice ? a.salePrice : a.price) - (b.onSale && b.salePrice ? b.salePrice : b.price));
        break;
      case "Price: High to Low":
        result.sort((a, b) => (b.onSale && b.salePrice ? b.salePrice : b.price) - (a.onSale && a.salePrice ? a.salePrice : a.price));
        break;
      case "Best Rated":
        result.sort((a, b) => b.rating - a.rating);
        break;
      default:
        result.sort((a, b) => (b.newArrival ? 1 : 0) - (a.newArrival ? 1 : 0));
    }
    return result;
  }, [selectedCategory, selectedFinish, selectedDesigner, maxPrice, sort]);

  const resetFilters = () => setSearchParams({});

  const activeFilterCount = [selectedCategory, selectedFinish, selectedDesigner, maxPrice].filter(Boolean).length;

  const filterProps: FilterPanelProps = {
    selectedCategory,
    selectedFinish,
    selectedDesigner,
    maxPrice,
    activeFilterCount,
    updateParam,
    resetFilters,
  };

  return (
    <div className="pt-16 md:pt-20">
      {/* Header */}
      <section className="border-b border-ink/10 bg-bark-100/30 py-12 md:py-16">
        <div className="container-px mx-auto max-w-7xl">
          <p className="text-sm uppercase tracking-widest text-bark-600">Shop</p>
          <h1 className="mt-2 font-serif text-4xl font-light md:text-5xl">
            {selectedCategory || "All Furniture"}
          </h1>
          <p className="mt-3 max-w-lg text-ink/60">
            Handcrafted pieces made from responsibly sourced solid timber. Built to be repaired, reupholstered, and passed on.
          </p>
        </div>
      </section>

      <div className="container-px mx-auto max-w-7xl py-10">
        <div className="flex gap-10">
          {/* Desktop sidebar */}
          <aside className="hidden w-56 flex-shrink-0 md:block">
            <FilterPanel {...filterProps} />
          </aside>

          <div className="flex-1">
            {/* Toolbar */}
            <div className="mb-8 flex items-center justify-between">
              <button
                onClick={() => setShowFilters(true)}
                className="flex items-center gap-2 text-sm md:hidden"
              >
                <SlidersHorizontal className="h-4 w-4" />
                Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
              </button>
              <p className="hidden text-sm text-ink/50 md:block">{filtered.length} pieces</p>
              <div className="flex items-center gap-3">
                <label className="text-sm text-ink/50">Sort:</label>
                <select
                  value={sort}
                  onChange={(e) => updateParam("sort", e.target.value)}
                  className="border-b border-ink/20 bg-transparent py-1 text-sm focus:border-ink focus:outline-none"
                >
                  {sortOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Grid */}
            {filtered.length === 0 ? (
              <div className="py-20 text-center">
                <p className="text-ink/60">No pieces match your filters.</p>
                <button onClick={resetFilters} className="btn-outline mt-4">Reset filters</button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
                {filtered.map((p, i) => (
                  <ProductCard key={p.id} product={p} index={i} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      {showFilters && (
        <div className="fixed inset-0 z-[60] md:hidden">
          <div className="absolute inset-0 bg-ink/40 backdrop-blur-sm animate-fade-in" onClick={() => setShowFilters(false)} />
          <aside className="absolute left-0 top-0 h-full w-80 max-w-[85vw] overflow-y-auto bg-bark-50 p-6 shadow-2xl animate-fade-in">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-serif text-xl">Filters</h2>
              <button onClick={() => setShowFilters(false)} aria-label="Close filters">
                <X className="h-5 w-5" />
              </button>
            </div>
            <FilterPanel {...filterProps} />
          </aside>
        </div>
      )}
    </div>
  );
}
