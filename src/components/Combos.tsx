"use client";

import { motion } from "framer-motion";
import Card from "./Card";

// ── Combo Plans Section ─────────────────────────────────────

interface Plan {
  name: string;
  includes: string[];
  price: number;
  popular: boolean;
}

const PLANS: Plan[] = [
  {
    name: "Starter Cafe Pack",
    includes: ["Website Setup", "WhatsApp Chatbot"],
    price: 7000,
    popular: false,
  },
  {
    name: "Premium Restaurant Pack",
    includes: [
      "Website Setup",
      "WhatsApp Chatbot",
      "Booking System",
      "Analytics Dashboard",
      "POS Integration",
    ],
    price: 15000,
    popular: true,
  },
];

export default function Combos() {
  return (
    <section id="combos" className="py-20 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-gold font-semibold text-sm tracking-widest uppercase">
            Save More
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-2 text-charcoal">
            Combo Plans
          </h2>
          <p className="text-charcoal/60 mt-3 max-w-md mx-auto">
            Bundle services together and save on your digital setup.
          </p>
        </motion.div>

        {/* Plan Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {PLANS.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
            >
              <Card
                dark={plan.popular}
                className={`relative flex flex-col h-full ${
                  plan.popular
                    ? "ring-2 ring-gold shadow-[0_12px_40px_rgba(200,169,110,0.3)]"
                    : ""
                }`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-gold to-gold-light text-charcoal text-xs font-bold tracking-wide">
                    MOST POPULAR
                  </div>
                )}

                {/* Plan Name */}
                <h3
                  className={`text-xl font-bold mb-4 mt-2 ${
                    plan.popular ? "text-cream" : "text-charcoal"
                  }`}
                >
                  {plan.name}
                </h3>

                {/* Features List */}
                <ul className="space-y-2 mb-6 flex-1">
                  {plan.includes.map((item) => (
                    <li
                      key={item}
                      className={`flex items-center gap-2 text-sm ${
                        plan.popular ? "text-beige/80" : "text-charcoal/60"
                      }`}
                    >
                      <span className="text-gold">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>

                {/* Price */}
                <div className="mb-5">
                  <span
                    className={`text-3xl font-bold ${
                      plan.popular ? "text-gold-light" : "text-charcoal"
                    }`}
                  >
                    ₹{plan.price.toLocaleString("en-IN")}
                  </span>
                  <span
                    className={`text-sm ml-1 ${
                      plan.popular ? "text-beige/50" : "text-charcoal/40"
                    }`}
                  >
                    one-time
                  </span>
                </div>

                {/* CTA */}
                <a
                  href="#contact"
                  className={`block text-center w-full py-3 rounded-xl font-semibold text-sm transition-all duration-300 ${
                    plan.popular ? "btn-secondary" : "btn-primary"
                  }`}
                >
                  Choose Plan
                </a>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
