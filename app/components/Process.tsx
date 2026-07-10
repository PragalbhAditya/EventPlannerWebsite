"use client";

import { FadeUp, Stagger, StaggerItem, motion } from "./motion";

const steps = [
  {
    title: "Consult",
    text: "We start with a free consultation — your vision, guest count, dates and budget.",
  },
  {
    title: "Design",
    text: "A complete concept: venue, theme, décor boards and a transparent budget plan.",
  },
  {
    title: "Coordinate",
    text: "We book and manage every vendor, timeline and contingency so you don't have to.",
  },
  {
    title: "Celebrate",
    text: "On the day, our team runs everything behind the scenes. You enjoy your event.",
  },
];

export default function Process() {
  return (
    <section className="bg-navy-950 py-24 text-cream-50">
      <div className="mx-auto max-w-6xl px-6">
        <FadeUp className="text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-gold-400">How it works</p>
          <h2 className="mt-3 font-serif text-4xl md:text-5xl">
            From first call to final toast
          </h2>
        </FadeUp>

        <Stagger className="mt-16 grid gap-10 md:grid-cols-4">
          {steps.map((step, i) => (
            <StaggerItem key={step.title}>
              <div className="relative text-center md:text-left">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                  className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold-500/40 font-serif text-xl text-gold-300 md:mx-0"
                >
                  {i + 1}
                </motion.div>
                {i < steps.length - 1 && (
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, delay: 0.4 + i * 0.2 }}
                    className="absolute left-[4.5rem] top-7 hidden h-px w-[calc(100%-5rem)] origin-left bg-gradient-to-r from-gold-500/40 to-transparent md:block"
                  />
                )}
                <h3 className="mt-5 font-serif text-2xl">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-cream-100/60">{step.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
