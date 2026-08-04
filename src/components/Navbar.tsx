import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { Menu, X, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";

const navLinks = [
  { label: "Shop", path: "/shop" },
  { label: "Collections", path: "/collections" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalItems, openCart } = useCart();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <>
      <header
        className={`fixed top-0 z-50 w-full transition-all duration-500 ${
          scrolled
            ? "bg-bark-50/95 backdrop-blur-md shadow-[0_1px_0_0_rgba(26,20,16,0.08)]"
            : "bg-transparent"
        }`}
      >
        <nav className="container-px mx-auto flex h-16 items-center justify-between md:h-20">
          <button
            className="md:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="h-6 w-6 text-ink" />
          </button>

          <Link to="/" className="font-serif text-2xl font-semibold tracking-tight text-ink md:text-3xl">
            WÖOD
          </Link>

          <div className="hidden items-center gap-10 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`link-underline text-sm uppercase tracking-wider transition-colors ${
                  location.pathname.startsWith(link.path) ? "text-ink" : "text-ink/70 hover:text-ink"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <button
            onClick={openCart}
            className="relative"
            aria-label="Shopping bag"
          >
            <ShoppingBag className="h-6 w-6 text-ink" />
            {totalItems > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-ink text-[10px] font-medium text-bark-50">
                {totalItems}
              </span>
            )}
          </button>
        </nav>
      </header>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-50 bg-ink text-bark-50 transition-transform duration-400 md:hidden ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between px-5">
          <span className="font-serif text-2xl">WÖOD</span>
          <button onClick={() => setMobileOpen(false)} aria-label="Close menu">
            <X className="h-6 w-6" />
          </button>
        </div>
        <div className="flex flex-col gap-6 px-5 pt-12">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="font-serif text-3xl font-light"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
