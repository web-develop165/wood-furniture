import { Link } from "react-router-dom";
import { ArrowUpRight, Leaf, Hammer, Recycle, Truck } from "lucide-react";
import { products, categories } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const bestsellers = products.filter((p) => p.bestseller).slice(0, 4);
  const newArrivals = products.filter((p) => p.newArrival).slice(0, 4);

  return (
    <div className="pt-16 md:pt-20">
      {/* Hero */}
      <section className="relative h-[88vh] min-h-[600px] w-full overflow-hidden">
        <img
          src="https://images.pexels.com/photos/12277020/pexels-photo-12277020.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1920"
          alt="Minimalist living room with wooden furniture"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/30 via-transparent to-ink/40" />
        <div className="absolute inset-0 flex items-end">
          <div className="container-px mx-auto max-w-7xl pb-20 md:pb-28">
            <div className="max-w-2xl animate-fade-up">
              <p className="mb-4 text-sm uppercase tracking-[0.2em] text-bark-50/80">
                Furniture designed to last a lifetime
              </p>
              <h1 className="font-serif text-5xl font-light leading-[1.05] text-bark-50 md:text-7xl">
                Considered furniture for considered living
              </h1>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link to="/shop" className="btn-primary bg-bark-50 text-ink hover:bg-bark-100">
                  Shop all furniture
                </Link>
                <Link to="/collections" className="btn-outline border-bark-50/40 text-bark-50 hover:bg-bark-50 hover:text-ink">
                  Explore collections
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value props */}
      <section className="border-b border-ink/10 py-10">
        <div className="container-px mx-auto grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-10">
          {[
            { icon: Leaf, title: "Responsibly sourced", desc: "FSC-certified timber" },
            { icon: Hammer, title: "Built to repair", desc: "Lifetime repairs" },
            { icon: Recycle, title: "Lighter footprint", desc: "Carbon neutral" },
            { icon: Truck, title: "Free delivery", desc: "No questions asked" },
          ].map((item) => (
            <div key={item.title} className="flex items-center gap-3">
              <item.icon className="h-6 w-6 flex-shrink-0 text-bark-600" />
              <div>
                <p className="text-sm font-medium">{item.title}</p>
                <p className="text-xs text-ink/50">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="container-px mx-auto max-w-7xl py-20 md:py-28">
        <div className="mb-12 flex items-end justify-between">
          <div>
            <p className="text-sm uppercase tracking-widest text-bark-600">Browse by category</p>
            <h2 className="mt-2 font-serif text-3xl font-light md:text-4xl">All furniture</h2>
          </div>
          <Link to="/shop" className="link-underline hidden text-sm uppercase tracking-wider md:inline-block">
            View all categories
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
          {categories.map((cat, i) => (
            <Link
              key={cat.name}
              to={`/shop?category=${encodeURIComponent(cat.name)}`}
              className="group relative aspect-[4/3] overflow-hidden rounded-lg bg-bark-100 animate-fade-up"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <img
                src={cat.image}
                alt={cat.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
              <div className="absolute bottom-0 left-0 p-5">
                <h3 className="font-serif text-xl text-bark-50">{cat.name}</h3>
                <p className="text-xs text-bark-50/70">{cat.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Bestsellers */}
      <section className="bg-bark-100/40 py-20 md:py-28">
        <div className="container-px mx-auto max-w-7xl">
          <div className="mb-12 flex items-end justify-between">
            <div>
              <p className="text-sm uppercase tracking-widest text-bark-600">Most loved</p>
              <h2 className="mt-2 font-serif text-3xl font-light md:text-4xl">Bestsellers</h2>
            </div>
            <Link to="/shop" className="link-underline hidden text-sm uppercase tracking-wider md:inline-block">
              Shop all
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {bestsellers.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Craftsmanship banner */}
      <section className="relative h-[60vh] min-h-[400px] w-full overflow-hidden">
        <img
          src="https://images.pexels.com/photos/30907881/pexels-photo-30907881.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1920"
          alt="A craftsman working on solid oak"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-ink/40" />
        <div className="absolute inset-0 flex items-center">
          <div className="container-px mx-auto max-w-7xl">
            <div className="max-w-xl animate-fade-up">
              <p className="text-sm uppercase tracking-widest text-bark-50/70">Considered making</p>
              <h2 className="mt-3 font-serif text-4xl font-light text-bark-50 md:text-5xl">
                Shaped with traditional hand tools
              </h2>
              <p className="mt-4 text-bark-50/80">
                Every WÖOD piece is made by hand in our Copenhagen workshop. We use joinery, not glue, so every piece can be repaired, reupholstered, and passed on.
              </p>
              <Link to="/about" className="btn-outline mt-8 border-bark-50/40 text-bark-50 hover:bg-bark-50 hover:text-ink">
                Read our full story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* New arrivals */}
      <section className="container-px mx-auto max-w-7xl py-20 md:py-28">
        <div className="mb-12 flex items-end justify-between">
          <div>
            <p className="text-sm uppercase tracking-widest text-bark-600">Just landed</p>
            <h2 className="mt-2 font-serif text-3xl font-light md:text-4xl">New arrivals</h2>
          </div>
          <Link to="/shop" className="link-underline hidden text-sm uppercase tracking-wider md:inline-block">
            View all
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {newArrivals.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-ink/10 bg-bark-100/30 py-16">
        <div className="container-px mx-auto grid grid-cols-2 gap-8 text-center md:grid-cols-4">
          {[
            { value: "40+", label: "Years of craft" },
            { value: "120k", label: "Homes furnished" },
            { value: "100%", label: "FSC timber" },
            { value: "∞", label: "Lifetime repairs" },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="font-serif text-4xl font-light text-bark-700 md:text-5xl">{stat.value}</p>
              <p className="mt-2 text-xs uppercase tracking-wider text-ink/50">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="container-px mx-auto max-w-7xl py-20 md:py-28">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="font-serif text-3xl font-light md:text-4xl">Maker to piece</h2>
          <p className="mt-3 text-ink/60">
            Subscribe for new collections, studio stories, and early access to custom commissions.
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              required
              placeholder="Email address"
              className="input-field flex-1"
            />
            <button type="submit" className="btn-primary">Subscribe</button>
          </form>
        </div>
      </section>
    </div>
  );
}
