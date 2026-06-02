import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import * as Icons from "lucide-react";
import { ChevronDown } from "lucide-react";
import { PageHero } from "../components/PageHero";
import { SectionHeading } from "../components/SectionHeading";
import { SUBJECTS } from "../data/school";

const CURRICULUM = [
  { t: "Foundation (Nursery–KG)", d: "Play-based learning focused on motor, sensory and social skills." },
  { t: "Primary (Class 1–5)", d: "Strong foundation in literacy, numeracy and inquiry-based learning." },
  { t: "Upper Primary (Class 6–8)", d: "CBSE syllabus across 10 subjects with smart-class and lab work." },
];

const METHODS = [
  { t: "Experiential", d: "Learn by doing, observing and reflecting.", Ic: Icons.Lightbulb },
  { t: "Smart Class", d: "Interactive digital boards & multimedia content.", Ic: Icons.MonitorPlay },
  { t: "Project-Based", d: "Long-form projects that integrate subjects.", Ic: Icons.Layers },
  { t: "Discussion", d: "Socratic dialogue, debate & critical thinking.", Ic: Icons.MessagesSquare },
];

const CLASSES = [
  { c: "Nursery", age: "3+ yrs" },
  { c: "LKG", age: "4+ yrs" },
  { c: "UKG", age: "5+ yrs" },
  { c: "Class 1", age: "5.5+ yrs" },
  { c: "Class 2", age: "6.5+ yrs" },
  { c: "Class 3", age: "7.5+ yrs" },
  { c: "Class 4", age: "8.5+ yrs" },
  { c: "Class 5", age: "9.5+ yrs" },
  { c: "Class 6", age: "10.5+ yrs" },
  { c: "Class 7", age: "11.5+ yrs" },
  { c: "Class 8", age: "12.5+ yrs" },
];

export default function Academics() {
  const [open, setOpen] = useState(0);
  return (
    <div data-testid="academics-page">
      <PageHero
        eyebrow="Academics"
        title={<>A curriculum that <span className="italic text-[#ea580c]">thinks</span>, not just teaches.</>}
        subtitle="CBSE-aligned, inquiry-led learning from Nursery to Class 8."
        testId="academics-hero"
      />

      {/* Subjects */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <SectionHeading eyebrow="Subjects" title={<>A balanced <span className="italic text-[#ea580c]">spectrum</span>.</>} />
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {SUBJECTS.map((s, i) => {
              const Ic = Icons[s.icon] || Icons.Star;
              return (
                <motion.div
                  key={s.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.04 }}
                  whileHover={{ scale: 1.03 }}
                  className="glass rounded-xl p-5 text-center"
                >
                  <Ic className="mx-auto text-[#ea580c]" size={22} />
                  <div className="text-sm font-medium mt-3">{s.name}</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CBSE curriculum accordion */}
      <section className="py-24 bg-[#f5ede0]">
        <div className="max-w-4xl mx-auto px-5 lg:px-8">
          <SectionHeading eyebrow="CBSE Curriculum" title={<>Structured for <span className="italic text-[#ea580c]">stages</span>.</>} />
          <div className="mt-10 space-y-3">
            {CURRICULUM.map((c, i) => (
              <button
                key={c.t}
                onClick={() => setOpen(open === i ? -1 : i)}
                data-testid={`curriculum-acc-${i}`}
                className="w-full text-left glass rounded-2xl p-6 hover:border-[#ea580c]/40 transition"
              >
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-display text-xl font-semibold">{c.t}</h3>
                  <ChevronDown className={`shrink-0 transition-transform ${open === i ? "rotate-180 text-[#ea580c]" : ""}`} size={20} />
                </div>
                <AnimatePresence>
                  {open === i && (
                    <motion.p
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden text-sm text-stone-700 mt-3"
                    >
                      {c.d}
                    </motion.p>
                  )}
                </AnimatePresence>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Methodology */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <SectionHeading eyebrow="Methodology" title={<>How we <span className="italic text-[#ea580c]">teach</span>.</>} />
          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {METHODS.map((m, i) => (
              <motion.div
                key={m.t}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="glass rounded-2xl p-7 hover:border-[#f97316]/40 transition"
              >
                <m.Ic className="text-[#f97316]" size={26} />
                <div className="font-display text-xl mt-4">{m.t}</div>
                <p className="text-sm text-stone-600 mt-2">{m.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Class-wise */}
      <section className="py-24 bg-[#f5ede0]">
        <div className="max-w-5xl mx-auto px-5 lg:px-8">
          <SectionHeading eyebrow="Class Structure" title={<>From <span className="italic text-[#ea580c]">first steps</span> to Class 8.</>} />
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {CLASSES.map((c, i) => (
              <motion.div
                key={c.c}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.03 }}
                className="glass rounded-xl p-4 flex items-center justify-between"
              >
                <span className="font-display text-base">{c.c}</span>
                <span className="text-xs text-[#ea580c]">{c.age}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Assessment */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-5 lg:px-8 glass-strong rounded-3xl p-10">
          <SectionHeading eyebrow="Assessment" title={<>Continuous & <span className="italic text-[#ea580c]">comprehensive</span>.</>} />
          <ul className="mt-8 space-y-3 text-stone-700 text-sm leading-relaxed">
            <li>· Periodic tests, mid-term and final term examinations as per CBSE pattern.</li>
            <li>· Project work, oral assessment and notebook evaluation.</li>
            <li>· Co-scholastic grading for life-skills, attitudes and values.</li>
            <li>· Parent-teacher meetings every term to discuss progress.</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
