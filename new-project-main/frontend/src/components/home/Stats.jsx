import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { STATS } from "../../data/school";

const Counter = ({ value, suffix }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const dur = 1600;
    const start = performance.now();
    let raf;
    const tick = (t) => {
      const p = Math.min((t - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.floor(eased * value));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref} className="font-display tabular-nums">
      {n}
      {suffix}
    </span>
  );
};

export const Stats = () => (
  <section data-testid="stats-section" className="py-16 lg:py-24 border-y border-stone-200/60 bg-[#f5ede0]">
    <div className="max-w-7xl mx-auto px-5 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-10">
      {STATS.map((s, i) => (
        <motion.div
          key={s.label}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.08 }}
          className="text-center lg:text-left"
        >
          <div className="text-5xl lg:text-7xl font-semibold text-[#ea580c] leading-none">
            <Counter value={s.value} suffix={s.suffix} />
          </div>
          <div className="mt-3 text-xs uppercase tracking-[0.18em] text-stone-600">
            {s.label}
          </div>
        </motion.div>
      ))}
    </div>
  </section>
);
