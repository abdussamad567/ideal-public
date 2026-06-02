import { motion } from "framer-motion";

export const PageHero = ({ eyebrow, title, subtitle, testId }) => (
  <section
    data-testid={testId}
    className="relative overflow-hidden border-b border-stone-200/60"
  >
    <div className="absolute inset-0 starfield opacity-60" />
    <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-[#ea580c]/10 blur-3xl" />
    <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-[#f97316]/10 blur-3xl" />
    <div className="relative max-w-7xl mx-auto px-5 lg:px-8 py-24 lg:py-32">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        {eyebrow && (
          <div className="inline-flex items-center gap-2 mb-5">
            <span className="h-px w-10 bg-[#ea580c]" />
            <span className="text-xs uppercase tracking-[0.24em] text-[#ea580c]">{eyebrow}</span>
          </div>
        )}
        <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[1.02] max-w-4xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-6 max-w-2xl text-stone-700 text-lg">{subtitle}</p>
        )}
      </motion.div>
    </div>
  </section>
);
