import { motion } from "framer-motion";
import { ADMISSION_STEPS } from "../../data/school";
import { SectionHeading } from "../SectionHeading";

export const AdmissionsTimeline = () => (
  <section data-testid="admissions-timeline" className="py-24 lg:py-32">
    <div className="max-w-5xl mx-auto px-5 lg:px-8">
      <SectionHeading
        eyebrow="Admission Process"
        title={<>Four steps to <span className="italic text-[#ea580c]">join us</span>.</>}
        subtitle="A simple, transparent journey from enquiry to enrolment."
      />
      <div className="relative mt-16">
        <motion.div
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: "easeInOut" }}
          style={{ transformOrigin: "top" }}
          className="absolute left-7 lg:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#ea580c] via-[#f97316] to-transparent"
        />
        {ADMISSION_STEPS.map((s, i) => (
          <motion.div
            key={s.step}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: i * 0.15 }}
            className={`relative flex items-start gap-6 mb-12 lg:mb-16 lg:w-1/2 ${
              i % 2 === 0 ? "lg:pr-10" : "lg:ml-[50%] lg:pl-10"
            }`}
          >
            <div className={`absolute left-7 lg:left-auto ${i % 2 === 0 ? "lg:right-0 lg:translate-x-1/2" : "lg:-left-px lg:-translate-x-1/2"} -translate-x-1/2 top-3 h-4 w-4 rounded-full bg-[#ea580c] ring-4 ring-[#ea580c]/20`} />
            <div className="ml-16 lg:ml-0 glass rounded-2xl p-6 w-full">
              <div className="text-xs font-mono-x text-[#ea580c] tracking-widest">STEP {s.step}</div>
              <h3 className="font-display text-2xl font-semibold mt-1.5">{s.title}</h3>
              <p className="text-sm text-stone-600 mt-2">{s.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
