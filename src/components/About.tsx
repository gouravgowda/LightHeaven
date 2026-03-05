"use client";

import { motion } from "framer-motion";

// ── About Us Section ────────────────────────────────────────

export default function About() {
  return (
    <section id="about" className="py-20 px-6 bg-white">
      <div className="max-w-3xl mx-auto text-center">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-gold font-semibold text-sm tracking-widest uppercase">
            About Us
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-2 text-charcoal">
            Who We Are
          </h2>
        </motion.div>

        {/* Mission */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="text-xl sm:text-2xl text-charcoal/80 mt-8 font-medium leading-relaxed"
        >
          "We help new cafes go fully digital in{" "}
          <span className="text-gold font-bold">7 days</span>."
        </motion.p>

        {/* Vision */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mt-10 p-8 rounded-2xl glass"
        >
          <h3 className="text-lg font-bold text-charcoal mb-3">Our Vision</h3>
          <p className="text-charcoal/60 leading-relaxed">
            Every small cafe deserves the same powerful digital tools that big
            restaurant chains use. We make premium tech accessible, affordable,
            and simple — so you can focus on what you do best: making great food
            and unforgettable experiences.
          </p>
        </motion.div>

        {/* Founder Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.45, duration: 0.5 }}
          className="mt-8 flex flex-col items-center"
        >
          {/* Avatar Placeholder */}
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gold to-gold-light flex items-center justify-center text-charcoal text-2xl font-bold mb-4">
            F
          </div>
          <p className="text-charcoal/50 text-sm italic max-w-md">
            "I started LightHeaven because I saw too many amazing cafes struggle
            with outdated systems. Technology should empower, not overwhelm."
          </p>
          <p className="text-charcoal font-semibold text-sm mt-2">
            — Founder, LightHeaven
          </p>
        </motion.div>
      </div>
    </section>
  );
}
