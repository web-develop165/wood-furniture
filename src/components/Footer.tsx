import { Link } from "react-router-dom";
import { Instagram, Facebook, Twitter } from "lucide-react";

const footerSections = [
  {
    title: "Shop",
    links: [
      { label: "All Furniture", path: "/shop" },
      { label: "Seating", path: "/shop?category=Seating" },
      { label: "Tables", path: "/shop?category=Tables" },
      { label: "Storage", path: "/shop?category=Storage" },
      { label: "Lighting", path: "/shop?category=Lighting" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Our Story", path: "/about" },
      { label: "Collections", path: "/collections" },
      { label: "Contact", path: "/contact" },
      { label: "Careers", path: "/about" },
      { label: "Press", path: "/about" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Care Guide", path: "/about" },
      { label: "Returns", path: "/about" },
      { label: "Warranty", path: "/about" },
      { label: "Trade Program", path: "/about" },
      { label: "Shipping", path: "/about" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-bark-100">
      <div className="container-px mx-auto max-w-7xl py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link to="/" className="font-serif text-3xl font-semibold text-bark-50">
              WÖOD
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-bark-200/70">
              Considered furniture for considered living. Handcrafted in Copenhagen, made in Europe.
            </p>
            <div className="mt-6 flex gap-4">
              <a href="#" aria-label="Instagram" className="text-bark-200 transition-colors hover:text-bark-50">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" aria-label="Facebook" className="text-bark-200 transition-colors hover:text-bark-50">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" aria-label="Twitter" className="text-bark-200 transition-colors hover:text-bark-50">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-bark-300">
                {section.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className="text-sm text-bark-200/80 transition-colors hover:text-bark-50"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-bark-700/50 pt-8 text-xs text-bark-300/60 sm:flex-row">
          <p>© {new Date().getFullYear()} WÖOD Interiors. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/about" className="hover:text-bark-50">Privacy</Link>
            <Link to="/about" className="hover:text-bark-50">Terms</Link>
            <Link to="/about" className="hover:text-bark-50">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
