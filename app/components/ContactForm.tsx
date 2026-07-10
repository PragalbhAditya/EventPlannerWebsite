"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence } from "framer-motion";
import { FadeUp, motion } from "./motion";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Demo only — wire this to email / WhatsApp / CRM in phase 2.
    setSent(true);
    e.currentTarget.reset();
    setTimeout(() => setSent(false), 4500);
  };

  const field =
    "w-full rounded-lg border border-cream-200 bg-white px-4 py-3 text-navy-900 placeholder:text-navy-800/40 outline-none transition focus:border-gold-500 focus:ring-2 focus:ring-gold-500/30";

  return (
    <section id="contact" className="bg-cream-100 py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-2">
        <FadeUp>
          <p className="text-sm uppercase tracking-[0.3em] text-gold-600">Get in touch</p>
          <h2 className="mt-3 font-serif text-4xl md:text-5xl">
            Let&apos;s plan something unforgettable
          </h2>
          <p className="mt-5 max-w-md leading-relaxed text-navy-800/70">
            Tell us about your event and we&apos;ll come back within 24 hours with
            ideas, availability and a ballpark budget. The consultation is free.
          </p>
          <div className="mt-8 space-y-4 text-navy-800/80">
            <p className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-gold-600">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.4 2.1L8.1 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.6 2z" />
                </svg>
              </span>
              +91 98765 43210
            </p>
            <p className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-gold-600">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m2 7 10 6L22 7" />
                </svg>
              </span>
              hello@aureliaevents.in
            </p>
            <p className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-gold-600">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </span>
              Serving Mumbai · Pune · Goa · Destination
            </p>
          </div>
        </FadeUp>

        <FadeUp delay={0.15}>
          <form onSubmit={onSubmit} className="rounded-2xl bg-white p-8 shadow-sm">
            <div className="grid gap-5 sm:grid-cols-2">
              <input required name="name" placeholder="Your name" className={field} />
              <input required type="email" name="email" placeholder="Email" className={field} />
              <select required name="eventType" defaultValue="" className={field}>
                <option value="" disabled>
                  Event type
                </option>
                <option>Wedding</option>
                <option>Corporate event</option>
                <option>Birthday / private party</option>
                <option>Other</option>
              </select>
              <input type="date" name="date" aria-label="Event date" className={field} />
              <input
                type="number"
                min="1"
                name="guests"
                placeholder="Guest count (approx.)"
                className={`${field} sm:col-span-2`}
              />
              <textarea
                name="message"
                rows={4}
                placeholder="Tell us about your event…"
                className={`${field} sm:col-span-2 resize-none`}
              />
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
              type="submit"
              className="mt-6 w-full rounded-full bg-navy-950 py-3.5 font-medium text-cream-50 hover:bg-navy-800"
            >
              Send inquiry
            </motion.button>
            <AnimatePresence>
              {sent && (
                <motion.p
                  initial={{ opacity: 0, y: 12, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-4 rounded-lg bg-gold-500/15 px-4 py-3 text-center text-sm font-medium text-gold-600"
                  role="status"
                  aria-live="polite"
                >
                  Thank you! We&apos;ll get back to you within 24 hours. ✨
                </motion.p>
              )}
            </AnimatePresence>
          </form>
        </FadeUp>
      </div>
    </section>
  );
}
