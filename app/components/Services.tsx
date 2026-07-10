"use client";

import Image from "next/image";
import { FadeUp, Stagger, StaggerItem, motion } from "./motion";

/* Prices are placeholders — set with the client. */
const services = [
  {
    title: "Weddings",
    blurb:
      "From the proposal brunch to the vidaai — venues, décor, vendors and a day-of team so you only have to show up and celebrate.",
    price: "₹2,50,000",
    img: "/images/svc-wedding.jpg",
    alt: "Wedding reception tables dressed in white and gold",
  },
  {
    title: "Corporate Events",
    blurb:
      "Conferences, product launches, offsites and galas — professional production, AV, guest management and flawless run-of-show.",
    price: "₹1,50,000",
    img: "/images/svc-corporate.jpg",
    alt: "Speaker presenting on a conference stage to a full audience",
  },
  {
    title: "Private Parties",
    blurb:
      "Birthdays, anniversaries, engagements and everything worth toasting — themed décor, entertainment and catering, handled.",
    price: "₹75,000",
    img: "/images/svc-party.jpg",
    alt: "Friends celebrating at a birthday party",
  },
];

export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-6 py-24">
      <FadeUp>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-gold-600">What we do</p>
            <h2 className="mt-3 font-serif text-4xl md:text-5xl">
              Every occasion, <span className="italic text-gold-600">one team</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-navy-800/60">
            Three practices, one standard: every event designed, budgeted and
            run like it&apos;s the only one on our calendar.
          </p>
        </div>
      </FadeUp>

      <Stagger className="mt-14 grid gap-8 md:grid-cols-3">
        {services.map((s) => (
          <StaggerItem key={s.title} className="h-full">
            <motion.div
              whileHover="hover"
              className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-navy-900/10"
            >
              <div className="relative h-56 overflow-hidden">
                <motion.div
                  variants={{ hover: { scale: 1.07 } }}
                  transition={{ type: "spring", stiffness: 150, damping: 25 }}
                  className="absolute inset-0"
                >
                  <Image src={s.img} alt={s.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/40 to-transparent" />
              </div>
              <div className="flex flex-1 flex-col p-7">
                <h3 className="font-serif text-2xl">{s.title}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-navy-800/70">{s.blurb}</p>
                <p className="mt-6 border-t border-cream-200 pt-4 text-sm text-navy-800/60">
                  Starting from <span className="font-semibold text-gold-600">{s.price}</span>
                </p>
              </div>
            </motion.div>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
