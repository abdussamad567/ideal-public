import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { IMG } from "../../data/school";

export const AboutPreview = () => (
  <section data-testid="about-preview" className="relative py-24 lg:py-32 overflow-hidden">
    <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
      >
        <div className="inline-flex items-center gap-2 mb-5">
          <span className="h-px w-10 bg-[#ea580c]" />
          <span className="text-xs uppercase tracking-[0.24em] text-[#ea580c]">About Us</span>
        </div>
        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.05]">
          Nurturing <span className="italic text-[#ea580c]">Excellence</span><br /> Since 2005
        </h2>
        <p className="mt-6 text-stone-700 leading-relaxed">
          At Ideal, education is the harmonious blend of knowledge and character.
          We shape future citizens grounded in ethics, moral values, and integrity —
          empowering young minds with wisdom, discipline, and confidence to dream
          fearlessly and rise with the strength to reach for the stars.
        </p>
        <div className="grid grid-cols-2 gap-3 mt-8 max-w-md">
          {["CBSE Affiliated", "Co-educational", "Expert Faculty", "Nursery – Class 8"].map((t) => (
            <div key={t} className="glass rounded-xl px-4 py-3 text-sm">
              <span className="text-[#f97316] mr-2">●</span>
              {t}
            </div>
          ))}
        </div>
        <Link
          to="/about"
          data-testid="about-preview-cta"
          className="mt-8 inline-flex items-center gap-2 text-[#ea580c] font-semibold border-b border-[#ea580c]/40 pb-1 hover:gap-3 transition-all"
        >
          Read More <ArrowRight size={16} />
        </Link>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        className="relative"
      >
        <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-[#ea580c]/30 to-[#f97316]/10 blur-2xl" />
        <div className="relative rounded-3xl overflow-hidden border border-stone-200 aspect-[4/5]">
          <img src={IMG.aboutPreview} alt="Classroom" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#fdfaf3]/80 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <div className="text-[10px] uppercase tracking-[0.3em] text-[#ea580c]">From Darkness to Light</div>
            <div className="font-display text-2xl mt-1">Hasanpura, Siwan</div>
          </div>
        </div>
        <div className="absolute -bottom-4 -right-4 w-24 h-24 border border-[#ea580c]/40 rounded-2xl" />
      </motion.div>
    </div>
  </section>
);
