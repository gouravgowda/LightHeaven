"use client";

// ── Footer ──────────────────────────────────────────────────

const LINKS = [
  { label: "Services", href: "#services" },
  { label: "Combo Plans", href: "#combos" },
  { label: "Portfolio", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-charcoal-light border-t border-white/5 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Top Row */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-8">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-gold to-gold-light flex items-center justify-center text-charcoal font-bold text-sm">
              LH
            </div>
            <span className="text-cream text-xl font-bold tracking-tight">
              Light<span className="text-gold">Heaven</span>
            </span>
          </div>

          {/* Quick Links */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap justify-center gap-6">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-beige/60 hover:text-gold text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Divider */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          {/* Contact */}
          <p className="text-beige/40 text-sm">
            📧{" "}
            <a
              href="mailto:hello@lightheaven.in"
              className="hover:text-gold transition-colors"
            >
              hello@lightheaven.in
            </a>
          </p>

          {/* Social Icons */}
          <div className="flex gap-4">
            {["Instagram", "Twitter", "LinkedIn"].map((platform) => (
              <a
                key={platform}
                href="#"
                aria-label={platform}
                className="w-10 h-10 rounded-full glass-dark flex items-center justify-center text-beige/50 hover:text-gold hover:bg-gold/10 transition-all text-sm"
              >
                {platform[0]}
              </a>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-beige/30 text-xs">
            © {new Date().getFullYear()} LightHeaven. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
