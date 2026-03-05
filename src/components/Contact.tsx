"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

// ── Contact / Book Demo Section ─────────────────────────────

interface FormData {
  name: string;
  cafeName: string;
  phone: string;
  city: string;
  message: string;
}

interface FormErrors {
  name?: string;
  cafeName?: string;
  phone?: string;
  city?: string;
}

export default function Contact() {
  const [form, setForm] = useState<FormData>({
    name: "",
    cafeName: "",
    phone: "",
    city: "",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  // ── Validation ─────────────────────────────────────────
  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.cafeName.trim()) newErrors.cafeName = "Cafe name is required";
    if (!form.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\d{10}$/.test(form.phone.trim())) {
      newErrors.phone = "Enter a valid 10-digit phone number";
    }
    if (!form.city.trim()) newErrors.city = "City is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ── Submit ─────────────────────────────────────────────
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
      // Reset form after short delay
      setTimeout(() => {
        setForm({ name: "", cafeName: "", phone: "", city: "", message: "" });
      }, 2000);
    }
  };

  // ── Update field helper ────────────────────────────────
  const update = (field: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    // Clear error on edit
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  // ── Input class helper ─────────────────────────────────
  const inputClass = (field: keyof FormErrors) =>
    `w-full px-5 py-4 rounded-xl bg-cream border text-charcoal placeholder:text-charcoal/30 outline-none transition-all duration-300 focus:ring-2 focus:ring-gold/50 ${
      errors[field] ? "border-error" : "border-beige"
    }`;

  return (
    <section id="contact" className="py-20 px-6 bg-charcoal relative overflow-hidden">
      {/* Floating background shape */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-gold/5 blur-3xl" />

      <div className="max-w-xl mx-auto relative z-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-gold font-semibold text-sm tracking-widest uppercase">
            Get Started
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-2 text-cream">
            Book a Free Demo
          </h2>
          <p className="text-beige/60 mt-3">
            Tell us about your cafe — we&apos;ll show you the possibilities.
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {submitted ? (
            /* ── Success Message ─────────────────────────── */
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-16"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
                className="w-20 h-20 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-6"
              >
                <span className="text-success text-4xl">✓</span>
              </motion.div>
              <h3 className="text-2xl font-bold text-cream mb-2">
                Demo Booked!
              </h3>
              <p className="text-beige/60">
                We&apos;ll reach out to you within 24 hours.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-6 text-gold font-semibold text-sm hover:text-gold-light transition-colors"
              >
                Submit Another
              </button>
            </motion.div>
          ) : (
            /* ── Form ────────────────────────────────────── */
            <motion.form
              key="form"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              exit={{ opacity: 0 }}
              onSubmit={handleSubmit}
              className="space-y-5"
              noValidate
            >
              {/* Name */}
              <div>
                <label htmlFor="name" className="sr-only">
                  Your Name
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="Your Name"
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                  className={inputClass("name")}
                />
                {errors.name && (
                  <p className="text-error text-xs mt-1 ml-2">{errors.name}</p>
                )}
              </div>

              {/* Cafe Name */}
              <div>
                <label htmlFor="cafeName" className="sr-only">
                  Cafe / Restaurant Name
                </label>
                <input
                  id="cafeName"
                  type="text"
                  placeholder="Cafe / Restaurant Name"
                  value={form.cafeName}
                  onChange={(e) => update("cafeName", e.target.value)}
                  className={inputClass("cafeName")}
                />
                {errors.cafeName && (
                  <p className="text-error text-xs mt-1 ml-2">
                    {errors.cafeName}
                  </p>
                )}
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className="sr-only">
                  Phone Number
                </label>
                <input
                  id="phone"
                  type="tel"
                  placeholder="Phone Number"
                  value={form.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  className={inputClass("phone")}
                />
                {errors.phone && (
                  <p className="text-error text-xs mt-1 ml-2">
                    {errors.phone}
                  </p>
                )}
              </div>

              {/* City */}
              <div>
                <label htmlFor="city" className="sr-only">
                  City
                </label>
                <input
                  id="city"
                  type="text"
                  placeholder="City"
                  value={form.city}
                  onChange={(e) => update("city", e.target.value)}
                  className={inputClass("city")}
                />
                {errors.city && (
                  <p className="text-error text-xs mt-1 ml-2">
                    {errors.city}
                  </p>
                )}
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="sr-only">
                  Message (optional)
                </label>
                <textarea
                  id="message"
                  placeholder="Tell us about your cafe (optional)"
                  value={form.message}
                  onChange={(e) => update("message", e.target.value)}
                  rows={4}
                  className="w-full px-5 py-4 rounded-xl bg-cream border border-beige text-charcoal placeholder:text-charcoal/30 outline-none transition-all duration-300 focus:ring-2 focus:ring-gold/50 resize-none"
                />
              </div>

              {/* Submit */}
              <button type="submit" className="btn-secondary w-full text-center">
                Submit Demo Request
              </button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
