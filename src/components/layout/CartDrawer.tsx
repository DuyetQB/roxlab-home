"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";

export function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    updateQuantity,
    subtotal,
    itemCount,
  } = useCart();
  const { t } = useLanguage();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            onClick={closeCart}
            aria-hidden="true"
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-charcoal border-l border-soft-white/10 z-50 flex flex-col"
            role="dialog"
            aria-label={t.nav.cart}
          >
            <div className="flex items-center justify-between p-6 border-b border-soft-white/10">
              <div className="flex items-center gap-3">
                <ShoppingBag className="h-5 w-5 text-premium-gold" />
                <h2 className="text-lg font-medium">
                  {t.cart.title} ({itemCount})
                </h2>
              </div>
              <button
                onClick={closeCart}
                className="p-2 rounded-full hover:bg-white/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-premium-gold"
                aria-label={t.cart.close}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <ShoppingBag className="h-12 w-12 text-soft-white/20 mb-4" />
                  <p className="text-soft-white/50 mb-2">{t.cart.empty}</p>
                  <p className="text-sm text-soft-white/30">{t.cart.emptyHint}</p>
                </div>
              ) : (
                <ul className="space-y-6">
                  {items.map((item) => (
                    <motion.li
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex gap-4"
                    >
                      <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-deep-black shrink-0">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-medium text-soft-white">
                              {item.name}
                            </h3>
                            <p className="text-premium-gold mt-1">
                              ${item.price}
                            </p>
                          </div>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="p-1.5 rounded-lg hover:bg-red-500/10 text-soft-white/40 hover:text-red-400 transition-colors"
                            aria-label={t.cart.remove}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="flex items-center gap-3 mt-3">
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                            disabled={item.quantity <= 1}
                            className="w-8 h-8 rounded-lg border border-soft-white/10 flex items-center justify-center hover:border-premium-gold/30 transition-colors disabled:opacity-30"
                            aria-label={t.cart.decrease}
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="text-sm w-8 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                            className="w-8 h-8 rounded-lg border border-soft-white/10 flex items-center justify-center hover:border-premium-gold/30 transition-colors"
                            aria-label={t.cart.increase}
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-soft-white/10 p-6 space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-soft-white/50">{t.cart.subtotal}</span>
                  <span className="font-medium">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-soft-white/50">{t.cart.shipping}</span>
                  <span className="text-premium-gold">{t.cart.free}</span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-soft-white/10">
                  <span className="font-medium">{t.cart.total}</span>
                  <span className="text-xl font-heading font-extrabold text-white">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>
                <Button variant="primary" size="lg" className="w-full">
                  {t.cart.checkout}
                </Button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
