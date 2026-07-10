"use client";

import { FadeUp, Stagger, StaggerItem, motion } from "./motion";

/* Tier prices are placeholders — finalize with the client. */
const tiers = [
  {
    name: "Essential",
    price: "₹75,000",
    tagline: "Day-of coordination",
    features: [
      "Final month planning takeover",
      "Vendor confirmations & timeline",
      "On-site coordination team",
      "Emergency kit & contingencies",
    ],
    featured: false,
  },
  {
    name: "Signature",
    price: "₹2,50,000",
    tagline: "Full planning & design",
    features: [
      "Everything in Essential",
      "Venue scouting & booking",
      "Complete décor design & styling",
      "Vendor sourcing & negotiation",
      "Budget management & tracking",
      "Guest & RSVP management",
    ],
    featured: true,
  },
  {
    name: "Luxe",
    price: "₹6,00,000+",
    tagline: "Destination & bespoke",
    features: [
      "Everything in Signature",
      "Destination & multi-day events",
      "Guest travel & hospitality desk",
      "Celebrity / artist management",
      "Custom fabrication & production",
    ],
    featured: false,
  },
];

export default function Packages() {
  return (
    <section id="packages" className="mx-auto max-w-6xl px-6 py-24">
      <FadeUp className="text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-gold-600">Packages</p>
        <h2 className="mt-3 font-serif text-4xl md:text-5xl">Choose how much we handle</h2>
        <p className="mx-auto mt-4 max-w-xl text-navy-800/60">
          Every package is customizable — these are starting points, not boxes.
        </p>
      </FadeUp>

      <Stagger className="mt-14 grid items-stretch gap-8 lg:grid-cols-3" amount={0.15}>
        {tiers.map((t) => (
          <StaggerItem key={t.name} className="h-full">
            <motion.div
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className={`relative flex h-full flex-col rounded-2xl p-8 ${
                t.featured
                  ? "bg-navy-950 text-cream-50 shadow-2xl shadow-navy-900/30 lg:-my-4 lg:py-12"
                  : "border border-cream-200 bg-white shadow-sm"
              }`}
            >
              {t.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gold-500 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-navy-950">
                  Most popular
                </span>
              )}
              <h3 className="font-serif text-2xl">{t.name}</h3>
              <p className={`mt-1 text-sm ${t.featured ? "text-cream-100/60" : "text-navy-800/50"}`}>
                {t.tagline}
              </p>
              <p className="mt-6">
                <span className={`font-serif text-4xl ${t.featured ? "text-gold-300" : "text-gold-600"}`}>
                  {t.price}
                </span>
              </p>
              <ul className="mt-8 flex-1 space-y-3">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm leading-relaxed">
                    <svg
                      className={`mt-0.5 shrink-0 ${t.featured ? "text-gold-400" : "text-gold-600"}`}
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    >
                      <path d="M4 12.5l5 5L20 7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span className={t.featured ? "text-cream-100/80" : "text-navy-800/75"}>{f}</span>
                  </li>
                ))}
              </ul>
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                href="#contact"
                className={`mt-8 rounded-full py-3 text-center text-sm font-medium ${
                  t.featured
                    ? "bg-gold-500 text-navy-950 hover:bg-gold-400"
                    : "border border-navy-900/20 text-navy-900 transition-colors hover:border-gold-500 hover:text-gold-600"
                }`}
              >
                Get a quote
              </motion.a>
            </motion.div>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
