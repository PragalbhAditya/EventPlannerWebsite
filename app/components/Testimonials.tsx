"use client";

import { FadeUp, Stagger, StaggerItem, motion } from "./motion";

const quotes = [
  {
    quote:
      "They planned our entire destination wedding while we were living abroad. We landed three days before and everything — everything — was perfect.",
    name: "Riya & Arjun Mehta",
    event: "Wedding, Udaipur",
  },
  {
    quote:
      "Our annual summit for 1,200 people ran to the minute. The production quality made our brand look world-class in front of every client in the room.",
    name: "Sanjana Rao",
    event: "VP Marketing, TechNova",
  },
  {
    quote:
      "I gave them a theme and a budget and got back a party my daughter still talks about every single day. Worth every rupee.",
    name: "Vikram Ahuja",
    event: "Birthday, Garden Party",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-cream-100 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <FadeUp className="text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-gold-600">Kind words</p>
          <h2 className="mt-3 font-serif text-4xl md:text-5xl">What clients say</h2>
        </FadeUp>

        <Stagger className="mt-14 grid gap-8 md:grid-cols-3">
          {quotes.map((q) => (
            <StaggerItem key={q.name} className="h-full">
              <motion.figure
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="flex h-full flex-col rounded-2xl bg-white p-8 shadow-sm hover:shadow-lg hover:shadow-navy-900/5"
              >
                <div className="mb-4 text-gold-500" aria-hidden>
                  {"★★★★★"}
                </div>
                <blockquote className="flex-1 leading-relaxed text-navy-800/80">
                  &ldquo;{q.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6">
                  <p className="font-medium">{q.name}</p>
                  <p className="text-sm text-navy-800/50">{q.event}</p>
                </figcaption>
              </motion.figure>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
