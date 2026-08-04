import { useParams, Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";
import ProductCard from "../components/ProductCard";
import { Star, Minus, Plus, Truck, Hammer, Leaf, ArrowLeft } from "lucide-react";

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const product = products.find((p) => p.slug === slug);
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
    setActiveImage(0);
    setQuantity(1);
  }, [slug]);

  if (!product) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-6 pt-20">
        <p className="font-serif text-2xl">Piece not found</p>
        <Link to="/shop" className="btn-outline">Back to shop</Link>
      </div>
    );
  }

  const price = product.onSale && product.salePrice ? product.salePrice : product.price;
  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const specs = [
    { label: "Dimensions", value: `${product.dimensions.width} × ${product.dimensions.depth} × ${product.dimensions.height} cm` },
    { label: "Material", value: product.material },
    { label: "Finish", value: product.finish },
    { label: "Lead time", value: product.leadTime },
    { label: "Origin", value: product.origin },
    { label: "Designer", value: product.designer },
  ];

  return (
    <div className="pt-16 md:pt-20">
      {/* Breadcrumb */}
      <div className="container-px mx-auto max-w-7xl py-6">
        <nav className="flex items-center gap-2 text-xs text-ink/50">
          <Link to="/" className="hover:text-ink">Home</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-ink">Shop</Link>
          <span>/</span>
          <Link to={`/shop?category=${encodeURIComponent(product.category)}`} className="hover:text-ink">
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-ink">{product.name}</span>
        </nav>
      </div>

      {/* Main */}
      <section className="container-px mx-auto max-w-7xl pb-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Gallery */}
          <div>
            <div className="aspect-square overflow-hidden rounded-lg bg-bark-100">
              <img
                src={product.gallery[activeImage]}
                alt={product.name}
                className="h-full w-full object-cover animate-fade-in"
                key={activeImage}
              />
            </div>
            {product.gallery.length > 1 && (
              <div className="mt-4 flex gap-3">
                {product.gallery.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`h-20 w-20 overflow-hidden rounded-md border-2 transition-colors ${
                      activeImage === i ? "border-ink" : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img src={img} alt={`${product.name} view ${i + 1}`} className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="lg:pt-4">
            <p className="text-sm uppercase tracking-widest text-bark-600">{product.collection}</p>
            <h1 className="mt-2 font-serif text-3xl font-light md:text-4xl">{product.name}</h1>

            <div className="mt-3 flex items-center gap-3">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    className={`h-4 w-4 ${s <= Math.round(product.rating) ? "fill-bark-400 text-bark-400" : "text-bark-200"}`}
                  />
                ))}
              </div>
              <span className="text-sm text-ink/50">{product.rating} · {product.reviews} reviews</span>
            </div>

            <div className="mt-5 flex items-center gap-3">
              <span className="font-serif text-2xl font-medium">${price.toLocaleString()}</span>
              {product.onSale && product.salePrice && (
                <span className="text-lg text-ink/40 line-through">${product.price.toLocaleString()}</span>
              )}
            </div>

            <p className="mt-6 leading-relaxed text-ink/70">{product.description}</p>

            {/* Quantity + Add to bag */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-3 rounded-full border border-ink/20 px-4 py-2">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="text-ink/60 hover:text-ink"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-6 text-center text-sm">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="text-ink/60 hover:text-ink"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              <button
                onClick={() => addItem(product, quantity)}
                className="btn-primary flex-1"
              >
                Add to Bag — ${(price * quantity).toLocaleString()}
              </button>
            </div>

            {/* Assurances */}
            <div className="mt-8 grid grid-cols-3 gap-4 border-y border-ink/10 py-6">
              {[
                { icon: Truck, label: "Free delivery" },
                { icon: Hammer, label: "Lifetime repairs" },
                { icon: Leaf, label: "FSC timber" },
              ].map((item) => (
                <div key={item.label} className="flex flex-col items-center gap-2 text-center">
                  <item.icon className="h-5 w-5 text-bark-600" />
                  <span className="text-xs text-ink/60">{item.label}</span>
                </div>
              ))}
            </div>

            {/* Specs */}
            <div className="mt-8">
              <h2 className="mb-4 font-serif text-xl">Specifications</h2>
              <dl className="divide-y divide-ink/10">
                {specs.map((spec) => (
                  <div key={spec.label} className="flex justify-between py-3">
                    <dt className="text-sm text-ink/50">{spec.label}</dt>
                    <dd className="text-right text-sm font-medium">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <button
              onClick={() => navigate(-1)}
              className="mt-8 flex items-center gap-2 text-sm text-ink/60 hover:text-ink"
            >
              <ArrowLeft className="h-4 w-4" /> Back
            </button>
          </div>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="bg-bark-100/40 py-20">
          <div className="container-px mx-auto max-w-7xl">
            <h2 className="mb-10 font-serif text-3xl font-light">You may also like</h2>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
