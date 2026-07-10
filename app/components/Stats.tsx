"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

const stats = [
  { value: 250, suffix: "+", label: "Events delivered" },
  { value: 10, suffix: " yrs", label: "In the business" },
  { value: 120, suffix: "+", label: "Trusted vendors" },
  { value: 5, suffix: "★", label: "Average rating" },
];

function Counter({ value, suffix, start }: { value: number; suffix: string; start: boolean }) {
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { stiffness: 60, damping: 20 });
  const display = useTransform(spring, (v) => `${Math.round(v)}${suffix}`);

  useEffect(() => {
    if (start) mv.set(value);
  }, [start, value, mv]);

  return (
    <motion.span className="font-serif text-5xl text-gold-300 md:text-6xl">
      {display}
    </motion.span>
  );
}

export default function Stats() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });

  return (
    <section ref={ref} className="bg-navy-950 py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-10 px-6 text-center md:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <Counter value={s.value} suffix={s.suffix} start={inView} />
            <p className="mt-2 text-sm uppercase tracking-widest text-cream-100/50">
              {s.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
