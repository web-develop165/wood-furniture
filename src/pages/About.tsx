import { Link } from "react-router-dom";
import { Leaf, Hammer, Recycle, Users, MapPin, Award } from "lucide-react";

export default function About() {
  return (
    <div className="pt-16 md:pt-20">
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[400px] w-full overflow-hidden">
        <img
          src="https://images.pexels.com/photos/313776/pexels-photo-313776.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1920"
          alt="Carpenter focuses on woodworking"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-ink/40" />
        <div className="absolute inset-0 flex items-center">
          <div className="container-px mx-auto max-w-7xl">
            <div className="max-w-2xl animate-fade-up">
              <p className="text-sm uppercase tracking-widest text-bark-50/70">Our Story</p>
              <h1 className="mt-3 font-serif text-4xl font-light text-bark-50 md:text-6xl">
                Material honesty, made by hand
              </h1>
            </div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="container-px mx-auto max-w-3xl py-20 md:py-28">
        <p className="text-lg leading-relaxed text-ink/70">
          WÖOD began in a small workshop on Bredgade in Copenhagen, where our founder Marcus Hale started
          building furniture the slow way — with solid timber, hand tools, and joints that could be taken apart
          and repaired. Four decades later, we still make every piece the same way.
        </p>
        <p className="mt-6 leading-relaxed text-ink/70">
          We believe furniture should outlast trends, moves, and generations. That's why we use FSC-certified
          European timber, natural finishes, and joinery instead of glue. Every piece can be reupholstered,
          re-oiled, and repaired — and we guarantee that for life.
        </p>
      </section>

      {/* Values */}
      <section className="border-y border-ink/10 bg-bark-100/30 py-20">
        <div className="container-px mx-auto max-w-7xl">
          <h2 className="mb-12 text-center font-serif text-3xl font-light md:text-4xl">What we stand for</h2>
          <div className="grid gap-10 md:grid-cols-3">
            {[
              { icon: Leaf, title: "Responsibly sourced", desc: "Every piece of timber is FSC-certified and traceable to the forest it came from." },
              { icon: Hammer, title: "Built to repair", desc: "We use joinery, not glue. Every frame can be disassembled, re-oiled, and reupholstered." },
              { icon: Recycle, title: "Lighter footprint", desc: "Our workshop runs on renewable energy and ships carbon-neutral worldwide." },
              { icon: Users, title: "People first", desc: "Our makers are employed full-time, paid fairly, and trained for years before they touch a finished piece." },
              { icon: MapPin, title: "Made in Europe", desc: "Designed and made in our Copenhagen workshop. Nothing is outsourced." },
              { icon: Award, title: "Guaranteed warranty", desc: "Lifetime repairs on every piece. If it breaks, we fix it — no questions asked." },
            ].map((value) => (
              <div key={value.title}>
                <value.icon className="h-8 w-8 text-bark-600" />
                <h3 className="mt-4 font-serif text-xl">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workshop */}
      <section className="container-px mx-auto max-w-7xl py-20 md:py-28">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 lg:items-center">
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
            <img
              src="https://images.pexels.com/photos/5710910/pexels-photo-5710910.jpeg?auto=compress&cs=tinysrgb&h=900&w=1200"
              alt="Artisan shaping wood in workshop"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <p className="text-sm uppercase tracking-widest text-bark-600">The workshop</p>
            <h2 className="mt-3 font-serif text-3xl font-light md:text-4xl">Years of craft</h2>
            <p className="mt-4 leading-relaxed text-ink/70">
              Our workshop sits behind the showroom on Bredgade. Twelve makers work with steam-bending,
              hand-planing, and traditional joinery. Each piece passes through four hands before it is
              signed and shipped.
            </p>
            <Link to="/collections" className="btn-outline mt-8">View lookbook</Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-ink py-20 text-center text-bark-50">
        <div className="container-px mx-auto max-w-xl">
          <h2 className="font-serif text-3xl font-light md:text-4xl">Custom commission</h2>
          <p className="mt-4 text-bark-200/70">
            Looking for something specific? We take on a small number of custom commissions each year.
          </p>
          <Link to="/contact" className="btn-outline mt-8 border-bark-50/40 text-bark-50 hover:bg-bark-50 hover:text-ink">
            Contact the studio
          </Link>
        </div>
      </section>
    </div>
  );
}
