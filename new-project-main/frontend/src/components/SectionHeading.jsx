import { motion } from "framer-motion";

export const SectionHeading = ({ eyebrow, title, subtitle, align = "left", testId }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.6 }}
    className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}
    data-testid={testId}
  >
    {eyebrow && (
      <div className="inline-flex items-center gap-2 mb-4">
        <span className="h-px w-8 bg-[#ea580c]" />
        <span className="text-xs uppercase tracking-[0.22em] text-[#ea580c]">{eyebrow}</span>
      </div>
    )}
    <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.05]">
      {title}
    </h2>
    {subtitle && (
      <p className="mt-5 text-stone-700 text-base md:text-lg leading-relaxed">
        {subtitle}
      </p>
    )}
  </motion.div>
);
