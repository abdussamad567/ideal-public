import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { SCHOOL } from "../../data/school";

export const PrincipalMessage = () => (
  <section data-testid="principal-message" className="py-24 lg:py-32">
    <div className="max-w-5xl mx-auto px-5 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        className="relative glass-strong rounded-3xl p-10 lg:p-16 overflow-hidden"
      >
        <Quote className="absolute -top-2 -left-2 text-[#ea580c]/10" size={200} />
        <div className="relative">
          <div className="text-xs uppercase tracking-[0.24em] text-[#ea580c] mb-6">
            Principal's Message
          </div>
          <p className="font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.15] font-medium">
            "{SCHOOL.principalQuote}"
          </p>
          <p className="mt-8 text-stone-700 max-w-2xl leading-relaxed">
            Welcome to Ideal Public School. We create a happy, safe and inspiring place where
            children love to come each day — a place where learning is joyful, friendships are
            built, and every child feels valued and confident.
          </p>
          <div className="mt-10 flex items-center gap-4">
            <div className="h-14 w-14 rounded-full bg-gradient-to-br from-[#ea580c] to-[#f97316] grid place-items-center font-display text-xl font-bold text-[#fdfaf3]">
              P
            </div>
            <div>
              <div className="font-semibold">The Principal</div>
              <div className="text-xs text-stone-600">Ideal Public School, Siwan</div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);
