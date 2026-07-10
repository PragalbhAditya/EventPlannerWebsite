"use client";

import Image from "next/image";
import { FadeUp, motion } from "./motion";

/* Stock stand-ins — replace with the client's real portfolio shots. */
const tiles = [
  { src: "/images/gallery-hands.jpg", label: "Riya & Arjun", sub: "Palace Wedding · Udaipur", ratio: "aspect-[3/4]" },
  { src: "/images/gallery-conference.jpg", label: "TechNova Summit", sub: "Corporate · 1,200 guests", ratio: "aspect-[4/3]" },
  { src: "/images/gallery-table.jpg", label: "Golden Anniversary", sub: "Private Party · Goa", ratio: "aspect-square" },
  { src: "/images/gallery-decor.jpg", label: "Meera's Sangeet", sub: "Wedding Weekend · Jaipur", ratio: "aspect-[3/4]" },
  { src: "/images/gallery-celebration.jpg", label: "Vertex Product Launch", sub: "Corporate · Mumbai", ratio: "aspect-[4/3]" },
  { src: "/images/gallery-party.jpg", label: "Midnight Gala", sub: "New Year · Rooftop", ratio: "aspect-square" },
  { src: "/images/gallery-dinner.jpg", label: "Kabir & Zoya", sub: "Rehearsal Dinner · Alibaug", ratio: "aspect-[3/4]" },
  { src: "/images/gallery-gala.jpg", label: "Annual Gala Night", sub: "Corporate · Black Tie", ratio: "aspect-[4/3]" },
];

export default function Gallery() {
  return (
    <section id="work" className="mx-auto max-w-6xl px-6 py-24">
      <FadeUp>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-gold-600">Our work</p>
            <h2 className="mt-3 font-serif text-4xl md:text-5xl">
              Moments we&apos;ve <span className="italic text-gold-600">made</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-navy-800/60">
            A few of the 250+ celebrations we&apos;ve designed, styled and run
            across India.
          </p>
        </div>
      </FadeUp>

      <div className="mt-14 columns-1 gap-6 sm:columns-2 lg:columns-3 [&>div]:mb-6">
        {tiles.map((t, i) => (
          <motion.div
            key={t.label}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: (i % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="break-inside-avoid"
          >
            <motion.div
              whileHover="hover"
              className={`group relative ${t.ratio} cursor-pointer overflow-hidden rounded-2xl`}
            >
              <motion.div
                variants={{ hover: { scale: 1.06 } }}
                transition={{ type: "spring", stiffness: 150, damping: 25 }}
                className="absolute inset-0"
              >
                <Image
                  src={t.src}
                  alt={`${t.label} — ${t.sub}`}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </motion.div>
              <div className="absolute inset-0 bg-navy-950/10 transition-colors duration-300 group-hover:bg-navy-950/30" />
              <motion.div
                variants={{ hover: { y: -6 } }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/85 via-navy-950/30 to-transparent p-5 pt-14"
              >
                <p className="font-serif text-xl text-cream-50">{t.label}</p>
                <p className="text-sm text-cream-100/70">{t.sub}</p>
              </motion.div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
