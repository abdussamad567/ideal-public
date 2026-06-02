import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { ACADEMIC_HIGHLIGHTS } from "../../data/school";
import { SectionHeading } from "../SectionHeading";

export const AcademicHighlights = () => (
  <section data-testid="academic-highlights" className="py-24 lg:py-32 bg-[#f5ede0]">
    <div className="max-w-7xl mx-auto px-5 lg:px-8">
      <SectionHeading
        eyebrow="Academic Excellence"
        title={<>Designed to <span className="italic text-[#ea580c]">challenge</span> and inspire.</>}
        subtitle="Our programme builds critical thinkers and lifelong learners through a rich, balanced curriculum."
      />
      <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {ACADEMIC_HIGHLIGHTS.map((h, i) => {
          const Ic = Icons[h.icon] || Icons.Star;
          return (
            <motion.div
              key={h.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="glass rounded-2xl p-7 hover:border-[#ea580c]/40 hover:shadow-[0_0_30px_rgba(245,200,66,0.12)] transition-all group"
            >
              <div className="h-12 w-12 rounded-xl bg-[#ea580c]/10 grid place-items-center text-[#ea580c] group-hover:bg-[#ea580c] group-hover:text-[#fdfaf3] transition-all">
                <Ic size={22} />
              </div>
              <h3 className="font-display text-2xl font-semibold mt-5">{h.title}</h3>
              <p className="text-sm text-stone-600 mt-2 leading-relaxed">{h.desc}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
);
