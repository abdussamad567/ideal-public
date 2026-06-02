import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { PageHero } from "../components/PageHero";
import { FACULTY } from "../data/school";

const TABS = ["All", "Science", "Math", "Languages", "Arts"];

export default function Faculty() {
  const [tab, setTab] = useState("All");
  const list = FACULTY.filter((f) => tab === "All" || f.dept === tab);

  return (
    <div data-testid="faculty-page">
      <PageHero
        eyebrow="Faculty"
        title={<>Mentors who <span className="italic text-[#ea580c]">care</span>.</>}
        subtitle="80+ qualified teachers guiding our learners across subjects and stages."
        testId="faculty-hero"
      />
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="flex flex-wrap gap-2 mb-12">
            {TABS.map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                data-testid={`faculty-tab-${t}`}
                className={`px-5 py-2.5 rounded-full text-sm border transition ${
                  tab === t
                    ? "bg-[#ea580c] text-[#fdfaf3] border-[#ea580c]"
                    : "border-stone-200 text-stone-700 hover:border-[#ea580c]/40"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4 }}
              className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
            >
              {list.map((f, i) => (
                <FacultyCard key={f.name} f={f} i={i} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}

const FacultyCard = ({ f, i }) => {
  const [flip, setFlip] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: i * 0.05 }}
      onMouseEnter={() => setFlip(true)}
      onMouseLeave={() => setFlip(false)}
      className="relative h-72 [perspective:1200px]"
      data-testid={`faculty-card-${i}`}
    >
      <motion.div
        animate={{ rotateY: flip ? 180 : 0 }}
        transition={{ duration: 0.55 }}
        className="absolute inset-0 [transform-style:preserve-3d]"
      >
        <div className="absolute inset-0 glass rounded-2xl p-6 [backface-visibility:hidden] flex flex-col">
          <div className="h-24 w-24 mx-auto rounded-full bg-gradient-to-br from-[#ea580c] to-[#f97316] grid place-items-center">
            <GraduationCap className="text-[#fdfaf3]" size={36} />
          </div>
          <div className="text-center mt-4">
            <div className="font-display text-lg">{f.name}</div>
            <div className="text-xs text-[#ea580c] mt-1">{f.subject}</div>
            <div className="text-[10px] uppercase tracking-widest text-stone-500 mt-2">{f.exp}</div>
          </div>
        </div>
        <div className="absolute inset-0 glass-strong rounded-2xl p-6 [backface-visibility:hidden] [transform:rotateY(180deg)] flex flex-col justify-center">
          <div className="font-display text-base mb-3 text-[#ea580c]">{f.name}</div>
          <p className="text-xs text-stone-700 leading-relaxed">{f.bio}</p>
          <div className="mt-4 text-[10px] uppercase tracking-widest text-stone-400">{f.dept} Dept · {f.exp}</div>
        </div>
      </motion.div>
    </motion.div>
  );
};
