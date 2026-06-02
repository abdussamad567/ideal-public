import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { SCHOOL, IMG } from "../../data/school";

const headline = ["Where", "Learning", "Knows", "No", "Bounds."];

export const Hero = () => {
  return (
    <section
      data-testid="hero-section"
      className="relative overflow-hidden flex items-start lg:items-center min-h-[100svh]"
    >
      {/* Background image with dark overlay */}
      <div className="absolute inset-0">
        <img
          src={IMG.hero}
          alt="Ideal Public School campus"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#fdfaf3]/85 via-[#fdfaf3]/75 to-[#fdfaf3]" />
        <div className="absolute inset-0 starfield" />
      </div>

      {/* Floating particles */}
      {[...Array(14)].map((_, i) => (
        <motion.span
          key={i}
          initial={{ y: 0, opacity: 0 }}
          animate={{
            y: [-20, -120, -20],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 6 + (i % 5),
            repeat: Infinity,
            delay: i * 0.4,
          }}
          className="absolute h-1 w-1 rounded-full bg-[#ea580c]/70"
          style={{
            left: `${(i * 7 + 5) % 95}%`,
            top: `${(i * 13 + 20) % 80}%`,
          }}
        />
      ))}

      <div className="relative max-w-7xl mx-auto px-5 lg:px-8 w-full pt-8 pb-10 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#ea580c]/30 bg-[#ea580c]/5 pulse-ring mb-8"
          data-testid="hero-admission-badge"
        >
          <Sparkles size={14} className="text-[#ea580c]" />
          <span className="text-xs font-medium tracking-wider uppercase text-[#ea580c]">
            Admissions Open 2025–26
          </span>
        </motion.div>

        <h1 className="font-display text-5xl sm:text-7xl lg:text-[110px] font-semibold leading-[0.95] max-w-5xl">
          {headline.map((w, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className={`inline-block mr-3 ${w === "No" ? "text-[#ea580c] italic" : ""}`}
            >
              {w}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="mt-7 max-w-2xl text-stone-700 text-base md:text-lg leading-relaxed"
        >
          Through innovative and interactive approaches, {SCHOOL.name} fosters a vibrant
          culture of curiosity and shared knowledge — empowering every learner to grow,
          contribute, and thrive.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05, duration: 0.6 }}
          className="mt-10 flex flex-wrap gap-3"
        >
          <Link
            to="/admissions"
            data-testid="hero-cta-apply"
            className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#ea580c] text-[#fdfaf3] font-semibold hover:shadow-[0_0_40px_rgba(245,200,66,0.6)] transition-all"
          >
            Apply for Admission
            <ArrowRight size={18} className="group-hover:translate-x-1 transition" />
          </Link>
          <Link
            to="/about"
            data-testid="hero-cta-explore"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-stone-200 hover:border-[#ea580c]/60 hover:text-[#ea580c] text-stone-800 font-semibold transition-all"
          >
            Explore the School
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.6 }}
          className="absolute bottom-8 left-5 lg:left-8 text-[10px] uppercase tracking-[0.3em] text-stone-400 hidden md:flex items-center gap-3"
        >
          <span className="h-px w-12 bg-white/30" />
          Scroll
        </motion.div>
      </div>
    </section>
  );
};
