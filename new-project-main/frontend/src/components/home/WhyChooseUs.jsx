import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { WHY_CHOOSE } from "../../data/school";
import { SectionHeading } from "../SectionHeading";

export const WhyChooseUs = () => (
  <section data-testid="why-choose-us" className="py-24 lg:py-32">
    <div className="max-w-7xl mx-auto px-5 lg:px-8">
      <SectionHeading
        eyebrow="Why Ideal"
        title={<>Future-ready learners, <span className="italic text-[#ea580c]">grounded</span> in values.</>}
        subtitle="Six reasons families across Siwan choose us."
      />
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-50px" }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
        className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
      >
        {WHY_CHOOSE.map((w) => {
          const Ic = Icons[w.icon] || Icons.Star;
          return (
            <motion.div
              key={w.title}
              variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}
              whileHover={{ y: -4 }}
              className="relative glass rounded-2xl p-7 overflow-hidden group hover:border-[#f97316]/40 transition-all"
            >
              <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-[#f97316]/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <Ic className="text-[#f97316]" size={28} />
              <h3 className="font-display text-xl font-semibold mt-4">{w.title}</h3>
              <p className="text-sm text-stone-600 mt-2">{w.desc}</p>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  </section>
);
