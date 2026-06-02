import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star } from "lucide-react";
import { TESTIMONIALS } from "../../data/school";
import { SectionHeading } from "../SectionHeading";

export const Testimonials = () => {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((p) => (p + 1) % TESTIMONIALS.length), 5000);
    return () => clearInterval(id);
  }, []);
  const t = TESTIMONIALS[i];
  return (
    <section data-testid="testimonials" className="py-24 lg:py-32 bg-[#f5ede0]">
      <div className="max-w-5xl mx-auto px-5 lg:px-8">
        <SectionHeading
          eyebrow="What People Say"
          title={<>Voices from our <span className="italic text-[#ea580c]">community</span>.</>}
          align="center"
        />
        <div className="relative mt-14 min-h-[280px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="glass-strong rounded-3xl p-10 text-center"
            >
              <div className="flex justify-center gap-1 mb-6">
                {[...Array(t.rating)].map((_, k) => (
                  <Star key={k} size={16} className="fill-[#ea580c] text-[#ea580c]" />
                ))}
              </div>
              <p className="font-display text-xl lg:text-2xl leading-relaxed">
                "{t.text}"
              </p>
              <div className="mt-8 flex items-center justify-center gap-3">
                <div className="h-11 w-11 rounded-full bg-gradient-to-br from-[#ea580c] to-[#f97316] grid place-items-center font-display font-bold text-[#fdfaf3]">
                  {t.name.charAt(t.name.indexOf(".") + 2) || t.name[0]}
                </div>
                <div className="text-left">
                  <div className="font-semibold text-sm">{t.name}</div>
                  <div className="text-xs text-stone-600">{t.role}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="flex justify-center gap-2 mt-8">
          {TESTIMONIALS.map((_, k) => (
            <button
              key={k}
              onClick={() => setI(k)}
              data-testid={`testimonial-dot-${k}`}
              className={`h-1.5 rounded-full transition-all ${k === i ? "w-8 bg-[#ea580c]" : "w-1.5 bg-white/20"}`}
              aria-label={`Slide ${k + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
