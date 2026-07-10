"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { FadeUp } from "./motion";

export default function EmotionBand() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  return (
    <section ref={ref} className="relative overflow-hidden py-36 text-center">
      <motion.div style={{ y }} className="absolute -inset-y-[15%] inset-x-0">
        <Image
          src="/images/band-couple.jpg"
          alt="Newlyweds kissing under a shower of petals"
          fill
          sizes="100vw"
          className="object-cover object-[50%_30%]"
        />
      </motion.div>
      <div className="absolute inset-0 bg-navy-950/70" />

      <FadeUp className="relative mx-auto max-w-3xl px-6">
        <p className="font-serif text-3xl italic leading-snug text-cream-50 md:text-5xl md:leading-snug">
          &ldquo;The best events don&apos;t just happen.
          <br />
          <span className="text-gold-300">They&apos;re composed.</span>&rdquo;
        </p>
        <p className="mt-8 text-xs uppercase tracking-[0.35em] text-cream-100/60">
          Aurelia Events — Est. 2016
        </p>
      </FadeUp>
    </section>
  );
}
