"use client";

import { motion } from "framer-motion";
import Card from "./Card";

// ── Previous Work Section ───────────────────────────────────

interface Project {
  name: string;
  description: string;
  color: string; // gradient bg for image placeholder
}

const PROJECTS: Project[] = [
  {
    name: "Brew & Bloom Cafe",
    description:
      "Full website with WhatsApp ordering and table booking for a boutique cafe.",
    color: "from-gold/30 to-beige-dark/30",
  },
  {
    name: "Spice Route Kitchen",
    description:
      "Analytics dashboard and POS integration for a multi-branch restaurant.",
    color: "from-charcoal/20 to-gold/20",
  },
  {
    name: "The Green Cup",
    description:
      "End-to-end digital setup with automated customer engagement.",
    color: "from-beige/40 to-gold-light/30",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function PreviousWork() {
  return (
    <section id="work" className="py-20 px-6 bg-cream">
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-gold font-semibold text-sm tracking-widest uppercase">
            Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-2 text-charcoal">
            Previous Work
          </h2>
          <p className="text-charcoal/60 mt-3 max-w-md mx-auto">
            A look at some projects we&apos;ve brought to life.
          </p>
        </motion.div>

        {/* Project Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {PROJECTS.map((project) => (
            <motion.div key={project.name} variants={itemVariants}>
              <Card className="overflow-hidden p-0">
                {/* Image Placeholder */}
                <div
                  className={`h-48 bg-gradient-to-br ${project.color} flex items-center justify-center`}
                >
                  <span className="text-5xl opacity-50">☕</span>
                </div>

                {/* Info */}
                <div className="p-6">
                  <h3 className="text-lg font-bold text-charcoal mb-2">
                    {project.name}
                  </h3>
                  <p className="text-charcoal/60 text-sm mb-4">
                    {project.description}
                  </p>
                  <button className="text-gold font-semibold text-sm hover:text-gold-light transition-colors">
                    View Demo →
                  </button>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
