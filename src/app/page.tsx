"use client";

import { useState } from "react";

// ── Section Components ──────────────────────────────────────
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import type { Service } from "@/components/Services";
import CartDrawer from "@/components/CartDrawer";
import Combos from "@/components/Combos";
import PreviousWork from "@/components/PreviousWork";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

// ── Home Page ───────────────────────────────────────────────
// Composes all sections and manages the shopping cart state.

export default function Home() {
  // ── Cart State ─────────────────────────────────────────
  const [cart, setCart] = useState<Service[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  /** Add a service to the cart (no duplicates) */
  const addToCart = (service: Service) => {
    if (!cart.some((s) => s.id === service.id)) {
      setCart((prev) => [...prev, service]);
      setCartOpen(true); // open drawer on add
    }
  };

  /** Remove a service from the cart */
  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((s) => s.id !== id));
  };

  /** Toggle cart drawer open/closed */
  const toggleCart = () => setCartOpen((prev) => !prev);

  return (
    <main>
      <Hero />
      <Services cart={cart} onAdd={addToCart} />
      <Combos />
      <PreviousWork />
      <About />
      <Contact />
      <Footer />

      {/* Cart Drawer — fixed, rendered above all sections */}
      <CartDrawer
        cart={cart}
        isOpen={cartOpen}
        onToggle={toggleCart}
        onRemove={removeFromCart}
      />
    </main>
  );
}
