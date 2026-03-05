"use client";

import { motion } from "framer-motion";
import Card from "./Card";

// ── Service type ────────────────────────────────────────────
export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  icon: string;
}

// ── All available services ─────────────────────────────────
export const SERVICES: Service[] = [
  {
    id: "website",
    name: "Website Setup",
    description: "Custom responsive website tailored for your cafe or restaurant.",
    price: 5000,
    icon: "🌐",
  },
  {
    id: "whatsapp",
    name: "WhatsApp Chatbot",
    description: "Automated ordering, FAQs, and customer support via WhatsApp.",
    price: 3000,
    icon: "💬",
  },
  {
    id: "booking",
    name: "Booking System",
    description: "Online table reservations with calendar sync and reminders.",
    price: 2000,
    icon: "📅",
  },
  {
    id: "analytics",
    name: "Analytics Dashboard",
    description: "Track orders, footfall, and revenue in a real-time dashboard.",
    price: 2500,
    icon: "📊",
  },
  {
    id: "pos",
    name: "POS Integration",
    description: "Seamless point-of-sale integration with your existing hardware.",
    price: 4000,
    icon: "🖥️",
  },
];

// ── Container fade-in variant ──────────────────────────────
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

// ── Props ──────────────────────────────────────────────────
interface ServicesProps {
  cart: Service[];
  onAdd: (service: Service) => void;
}

export default function Services({ cart, onAdd }: ServicesProps) {
  const isInCart = (id: string) => cart.some((s) => s.id === id);

  return (
    <section id="services" className="py-20 px-6 bg-cream">
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="text-gold font-semibold text-sm tracking-widest uppercase">
            What We Offer
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-2 text-charcoal">
            Our Services
          </h2>
          <p className="text-charcoal/60 mt-3 max-w-md mx-auto">
            Pick the services you need — we'll build your digital presence.
          </p>
        </motion.div>

        {/* Service Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {SERVICES.map((service) => (
            <motion.div key={service.id} variants={itemVariants}>
              <Card className="flex flex-col h-full">
                {/* Icon */}
                <div className="text-4xl mb-4">{service.icon}</div>

                {/* Name & Price */}
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-lg font-bold text-charcoal">
                    {service.name}
                  </h3>
                  <span className="text-gold font-bold text-lg whitespace-nowrap ml-2">
                    ₹{service.price.toLocaleString("en-IN")}
                  </span>
                </div>

                {/* Description */}
                <p className="text-charcoal/60 text-sm mb-6 flex-1">
                  {service.description}
                </p>

                {/* Add to Cart */}
                <button
                  onClick={() => onAdd(service)}
                  disabled={isInCart(service.id)}
                  className={`
                    w-full py-3 rounded-xl font-semibold text-sm transition-all duration-300
                    ${
                      isInCart(service.id)
                        ? "bg-charcoal/10 text-charcoal/40 cursor-not-allowed"
                        : "btn-primary"
                    }
                  `}
                >
                  {isInCart(service.id) ? "✓ Added" : "Add to Cart"}
                </button>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
