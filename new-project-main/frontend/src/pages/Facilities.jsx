import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import * as Icons from "lucide-react";
import { PageHero } from "../components/PageHero";
import { FACILITIES, IMG } from "../data/school";

const FacilityRow = ({ f, i }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-40, 40]);
  const Ic = Icons[f.icon] || Icons.Building2;
  const reverse = i % 2 === 1;
  return (
    <section ref={ref} className={`py-20 lg:py-28 ${i % 2 === 1 ? "bg-[#f5ede0]" : ""}`}>
      <div className={`max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-2 gap-10 items-center ${reverse ? "lg:grid-flow-dense" : ""}`}>
        <motion.div
          initial={{ opacity: 0, x: reverse ? 40 : -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className={reverse ? "lg:col-start-2" : ""}
        >
          <div className="inline-flex items-center gap-2 h-10 px-3 rounded-full glass">
            <Ic className="text-[#ea580c]" size={16} />
            <span className="text-[10px] uppercase tracking-widest text-stone-700">Facility 0{i + 1}</span>
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-semibold mt-5 leading-[1.05]">{f.name}</h2>
          <p className="mt-5 text-stone-700 leading-relaxed max-w-lg">{f.desc}</p>
        </motion.div>
        <motion.div
          style={{ y }}
          className="relative rounded-3xl overflow-hidden aspect-[4/3] border border-stone-200"
        >
          <img src={IMG[f.img]} alt={f.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#fdfaf3]/40 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
};

export default function Facilities() {
  return (
    <div data-testid="facilities-page">
      <PageHero
        eyebrow="Facilities"
        title={<>A campus built for <span className="italic text-[#ea580c]">discovery</span>.</>}
        subtitle="Smart classrooms, labs, library and safe transport — every detail considered."
        testId="facilities-hero"
      />
      {FACILITIES.map((f, i) => (
        <FacilityRow key={f.name} f={f} i={i} />
      ))}
    </div>
  );
}
