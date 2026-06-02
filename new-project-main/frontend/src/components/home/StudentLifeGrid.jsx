import { motion } from "framer-motion";
import { IMG } from "../../data/school";
import { SectionHeading } from "../SectionHeading";

const ITEMS = [
  { img: "cultural", label: "Cultural", h: "tall" },
  { img: "trophy", label: "Sports", h: "short" },
  { img: "speaking", label: "Events", h: "med" },
  { img: "outdoor", label: "Campus", h: "med" },
  { img: "award", label: "Recognition", h: "tall" },
  { img: "duo", label: "Friendship", h: "short" },
];

const hMap = { short: "h-56", med: "h-72", tall: "h-96" };

export const StudentLifeGrid = () => (
  <section data-testid="student-life-grid" className="py-24 lg:py-32 bg-[#f5ede0]">
    <div className="max-w-7xl mx-auto px-5 lg:px-8">
      <SectionHeading
        eyebrow="Beyond the Classroom"
        title={<>Student <span className="italic text-[#ea580c]">life</span> in colour.</>}
      />
      <div className="mt-14 columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
        {ITEMS.map((it, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
            className={`relative group overflow-hidden rounded-2xl border border-stone-200 ${hMap[it.h]} break-inside-avoid`}
          >
            <img
              src={IMG[it.img]}
              alt={it.label}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#fdfaf3] via-transparent to-transparent opacity-80" />
            <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] uppercase tracking-widest bg-[#fdfaf3]/60 backdrop-blur border border-stone-200 text-[#ea580c]">
              {it.label}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
