"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { Service } from "./Services";

// ── Cart Drawer ─────────────────────────────────────────────
// Slides up from bottom. Shows selected services, totals, and
// a remove button for each item.

interface CartDrawerProps {
  cart: Service[];
  isOpen: boolean;
  onToggle: () => void;
  onRemove: (id: string) => void;
}

export default function CartDrawer({
  cart,
  isOpen,
  onToggle,
  onRemove,
}: CartDrawerProps) {
  const total = cart.reduce((sum, s) => sum + s.price, 0);

  return (
    <>
      {/* ── Floating Cart Button ─────────────────────────── */}
      {cart.length > 0 && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          onClick={onToggle}
          className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-gradient-to-br from-charcoal to-charcoal-light text-cream shadow-lg flex items-center justify-center text-xl hover:scale-110 transition-transform"
          aria-label="Open cart"
        >
          🛒
          <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-gold text-charcoal text-xs font-bold flex items-center justify-center">
            {cart.length}
          </span>
        </motion.button>
      )}

      {/* ── Backdrop ─────────────────────────────────────── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onToggle}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      {/* ── Drawer ───────────────────────────────────────── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-3xl shadow-[0_-8px_30px_rgba(0,0,0,0.12)] max-h-[70vh] overflow-auto"
          >
            {/* Handle */}
            <div className="flex justify-center pt-3 pb-2">
              <div className="w-10 h-1 rounded-full bg-beige-dark/40" />
            </div>

            <div className="px-6 pb-8">
              {/* Header */}
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-charcoal">Your Cart</h3>
                <button
                  onClick={onToggle}
                  className="text-charcoal/40 hover:text-charcoal text-2xl leading-none"
                  aria-label="Close cart"
                >
                  ×
                </button>
              </div>

              {/* Items */}
              {cart.length === 0 ? (
                <p className="text-charcoal/50 text-center py-8">
                  Your cart is empty.
                </p>
              ) : (
                <ul className="space-y-3 mb-6">
                  {cart.map((item) => (
                    <motion.li
                      key={item.id}
                      layout
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="flex items-center justify-between p-4 rounded-xl bg-cream"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{item.icon}</span>
                        <div>
                          <p className="font-semibold text-charcoal text-sm">
                            {item.name}
                          </p>
                          <p className="text-gold font-bold text-sm">
                            ₹{item.price.toLocaleString("en-IN")}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => onRemove(item.id)}
                        className="text-error/70 hover:text-error text-sm font-medium px-3 py-1 rounded-lg hover:bg-error/10 transition-colors"
                        aria-label={`Remove ${item.name}`}
                      >
                        Remove
                      </button>
                    </motion.li>
                  ))}
                </ul>
              )}

              {/* Total & CTA */}
              {cart.length > 0 && (
                <div className="border-t border-beige pt-4">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-charcoal/60 font-medium">Total</span>
                    <span className="text-2xl font-bold text-charcoal">
                      ₹{total.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <a
                    href="#contact"
                    onClick={onToggle}
                    className="btn-secondary block text-center w-full"
                  >
                    Book a Demo with These Services
                  </a>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
