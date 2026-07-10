"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { EASE_OUT } from "./motion";

const words = ["We", "turn", "moments", "into"];

const word = {
  hidden: { opacity: 0, y: "0.7em" },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: EASE_OUT, delay: 0.4 + i * 0.1 },
  }),
};

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);

  return (
    <section
      ref={ref}
      id="top"
      className="relative flex min-h-screen items-end overflow-hidden bg-navy-950"
    >
      {/* Golden-hour couple — slow Ken Burns drift on scroll */}
      <motion.div style={{ scale: imgScale, y: imgY }} className="absolute inset-0">
        <Image
          src="/images/hero-wedding.jpg"
          alt="Bride and groom at golden hour holding a bouquet"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
      {/* Editorial overlay — darker at the base where the type sits */}
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/45 to-navy-950/25" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-950/60 via-transparent to-transparent" />

      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-28 pt-40"
      >
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, ease: EASE_OUT, delay: 0.2 }}
          className="mb-8 h-px w-24 origin-left bg-gold-400"
        />
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.25 }}
          className="mb-6 text-xs uppercase tracking-[0.4em] text-gold-300"
        >
          Weddings · Corporate · Celebrations
        </motion.p>

        <h1 className="max-w-3xl font-serif text-5xl leading-[1.08] text-cream-50 md:text-7xl">
          <span className="sr-only">We turn moments into memories</span>
          <span aria-hidden>
            {words.map((w, i) => (
              <span key={w} className="inline-block overflow-hidden align-bottom">
                <motion.span
                  className="inline-block"
                  custom={i}
                  initial="hidden"
                  animate="visible"
                  variants={word}
                >
                  {w}&nbsp;
                </motion.span>
              </span>
            ))}
            <span className="inline-block overflow-hidden align-bottom">
              <motion.span
                className="inline-block italic text-gold-300"
                custom={words.length}
                initial="hidden"
                animate="visible"
                variants={word}
              >
                memories
              </motion.span>
            </span>
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE_OUT, delay: 1.05 }}
          className="mt-6 max-w-lg text-lg leading-relaxed text-cream-100/80"
        >
          Full-service event design and planning — from intimate gatherings to
          grand celebrations, crafted down to the last detail.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE_OUT, delay: 1.25 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <motion.a
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
            href="#contact"
            className="rounded-full bg-gold-500 px-8 py-3.5 font-medium text-navy-950 shadow-lg shadow-navy-950/40"
          >
            Plan My Event
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
            href="#work"
            className="rounded-full border border-cream-100/40 px-8 py-3.5 font-medium text-cream-50 backdrop-blur-sm transition-colors hover:border-gold-400 hover:text-gold-300"
          >
            View Our Work
          </motion.a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 right-8 hidden text-cream-100/50 md:block"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg width="20" height="28" viewBox="0 0 20 28" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="1" y="1" width="18" height="26" rx="9" />
            <line x1="10" y1="7" x2="10" y2="12" strokeLinecap="round" />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}
