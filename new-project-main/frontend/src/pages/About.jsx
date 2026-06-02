import { motion } from "framer-motion";
import { Target, Eye, Heart, Award, BookOpen, Users } from "lucide-react";
import { PageHero } from "../components/PageHero";
import { TIMELINE_MILESTONES, SCHOOL } from "../data/school";
import { SectionHeading } from "../components/SectionHeading";

const VALUES = [
  { t: "Integrity", d: "Honesty in every action.", c: "#ea580c" },
  { t: "Excellence", d: "Pursuit of mastery.", c: "#f97316" },
  { t: "Curiosity", d: "A spirit of enquiry.", c: "#ea580c" },
  { t: "Empathy", d: "Care for community.", c: "#f97316" },
  { t: "Discipline", d: "Focus & consistency.", c: "#ea580c" },
  { t: "Courage", d: "To dream fearlessly.", c: "#f97316" },
];

export default function About() {
  return (
    <div data-testid="about-page">
      <PageHero
        eyebrow="About"
        title={<>Two decades of <span className="italic text-[#ea580c]">light & learning</span>.</>}
        subtitle={`${SCHOOL.name} has been shaping ethical, confident, future-ready learners in Hasanpura, Siwan since 2005.`}
        testId="about-hero"
      />

      {/* Timeline */}
      <section className="py-24 lg:py-32">
        <div className="max-w-5xl mx-auto px-5 lg:px-8">
          <SectionHeading eyebrow="Our Journey" title={<>A timeline of <span className="italic text-[#ea580c]">milestones</span>.</>} />
          <div className="relative mt-14">
            <div className="absolute left-7 top-0 bottom-0 w-px bg-gradient-to-b from-[#ea580c] via-[#f97316] to-transparent" />
            {TIMELINE_MILESTONES.map((m, i) => (
              <motion.div
                key={m.year}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative flex gap-6 mb-10"
              >
                <div className="relative">
                  <div className="h-14 w-14 rounded-full bg-[#fdfaf3] border-2 border-[#ea580c] grid place-items-center font-mono-x text-sm text-[#ea580c]">
                    {m.year}
                  </div>
                </div>
                <div className="glass rounded-2xl p-6 flex-1">
                  <h3 className="font-display text-2xl font-semibold">{m.title}</h3>
                  <p className="text-sm text-stone-600 mt-1">{m.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision / Mission */}
      <section className="py-24 bg-[#f5ede0]">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 grid md:grid-cols-2 gap-6">
          {[
            { Ic: Eye, t: "Our Vision", d: "To create a happy, safe and inspiring place where children love to come to school each day — where learning is joyful and every child feels valued." },
            { Ic: Target, t: "Our Mission", d: "To prepare ethical, confident learners by blending strong academics with character education, creativity and care." },
          ].map((v, i) => (
            <motion.div
              key={v.t}
              initial={{ opacity: 0, rotateY: 90 }}
              whileInView={{ opacity: 1, rotateY: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="glass-strong rounded-3xl p-10"
            >
              <v.Ic size={28} className="text-[#ea580c]" />
              <h3 className="font-display text-3xl font-semibold mt-4">{v.t}</h3>
              <p className="mt-3 text-stone-700 leading-relaxed">{v.d}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Core values - hexagonal-ish grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <SectionHeading eyebrow="Core Values" title={<>The principles we <span className="italic text-[#ea580c]">stand by</span>.</>} align="center" />
          <div className="mt-14 grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6 max-w-4xl mx-auto">
            {VALUES.map((v, i) => (
              <motion.div
                key={v.t}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="glass rounded-2xl p-6 text-center hover:border-[#ea580c]/40 transition"
                style={{ borderColor: `${v.c}33` }}
              >
                <div className="h-12 w-12 mx-auto rounded-full grid place-items-center" style={{ background: `${v.c}1a` }}>
                  <Heart size={18} style={{ color: v.c }} />
                </div>
                <div className="font-display text-xl mt-3" style={{ color: v.c }}>{v.t}</div>
                <p className="text-xs text-stone-600 mt-1">{v.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Affiliation */}
      <section className="py-20 bg-[#f5ede0]">
        <div className="max-w-5xl mx-auto px-5 lg:px-8 grid md:grid-cols-3 gap-5">
          {[
            { Ic: Award, t: "CBSE Affiliated", d: "Central Board of Secondary Education" },
            { Ic: BookOpen, t: "Co-educational", d: "Nursery through Class 8" },
            { Ic: Users, t: "Trusted Since 2005", d: "Families across Siwan & beyond" },
          ].map((b) => (
            <div key={b.t} className="relative glass rounded-2xl p-6 overflow-hidden">
              <div className="absolute inset-x-0 -top-px h-px shimmer" />
              <b.Ic className="text-[#ea580c]" size={22} />
              <div className="font-display text-xl mt-3">{b.t}</div>
              <div className="text-xs text-stone-600 mt-1">{b.d}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
