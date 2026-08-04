import { X, Plus, Minus, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useEffect } from "react";

export default function CartDrawer() {
  const { isOpen, closeCart, items, updateQuantity, removeItem, subtotal, totalItems } = useCart();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60]">
      <div
        className="absolute inset-0 bg-ink/40 backdrop-blur-sm animate-fade-in"
        onClick={closeCart}
      />
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-bark-50 shadow-2xl animate-slide-in-right">
        <div className="flex items-center justify-between border-b border-ink/10 px-6 py-5">
          <h2 className="font-serif text-xl font-medium">
            Shopping Bag {totalItems > 0 && `(${totalItems})`}
          </h2>
          <button onClick={closeCart} aria-label="Close cart" className="text-ink/60 hover:text-ink">
            <X className="h-5 w-5" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <ShoppingBag className="h-12 w-12 text-ink/20" />
            <p className="text-ink/60">Your bag is empty.</p>
            <button onClick={closeCart} className="btn-outline">
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.map((item) => {
                const price = item.product.onSale && item.product.salePrice
                  ? item.product.salePrice
                  : item.product.price;
                return (
                  <div
                    key={item.product.id}
                    className="flex gap-4 border-b border-ink/10 py-5 first:pt-0"
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="h-24 w-20 flex-shrink-0 object-cover rounded-md"
                    />
                    <div className="flex flex-1 flex-col">
                      <div className="flex justify-between">
                        <div>
                          <h3 className="font-serif text-base font-medium">{item.product.name}</h3>
                          <p className="text-xs text-ink/50">{item.product.finish}</p>
                        </div>
                        <button
                          onClick={() => removeItem(item.product.id)}
                          className="text-ink/40 hover:text-ink"
                          aria-label="Remove item"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="mt-auto flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            className="flex h-7 w-7 items-center justify-center rounded-full border border-ink/20 hover:border-ink"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="text-sm">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            className="flex h-7 w-7 items-center justify-center rounded-full border border-ink/20 hover:border-ink"
                            aria-label="Increase quantity"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <span className="text-sm font-medium">
                          ${(price * item.quantity).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="border-t border-ink/10 px-6 py-5">
              <div className="flex justify-between text-sm text-ink/70">
                <span>Subtotal</span>
                <span>${subtotal.toLocaleString()}</span>
              </div>
              <p className="mt-1 text-xs text-ink/50">Shipping and taxes calculated at checkout.</p>
              <button className="btn-primary mt-4 w-full">Checkout</button>
              <button onClick={closeCart} className="mt-2 w-full text-center text-xs text-ink/60 underline hover:text-ink">
                Continue Shopping
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
