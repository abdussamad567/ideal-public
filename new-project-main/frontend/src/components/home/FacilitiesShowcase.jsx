import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { FACILITIES, IMG } from "../../data/school";
import { SectionHeading } from "../SectionHeading";

export const FacilitiesShowcase = () => (
  <section data-testid="facilities-showcase" className="py-24 lg:py-32 bg-[#f5ede0]">
    <div className="max-w-7xl mx-auto px-5 lg:px-8">
      <SectionHeading
        eyebrow="World-Class Facilities"
        title={<>A campus built for <span className="italic text-[#ea580c]">curious minds</span>.</>}
      />
      <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {FACILITIES.map((f, i) => {
          const Ic = Icons[f.icon] || Icons.Building2;
          return (
            <motion.div
              key={f.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              className="group relative rounded-2xl overflow-hidden border border-stone-200 aspect-[4/3]"
            >
              <img
                src={IMG[f.img]}
                alt={f.name}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#fdfaf3] via-[#fdfaf3]/40 to-transparent" />
              <div className="absolute inset-0 bg-[#fdfaf3]/85 opacity-0 group-hover:opacity-100 transition-opacity p-6 flex flex-col justify-end">
                <p className="text-sm text-stone-700 leading-relaxed mb-3">{f.desc}</p>
              </div>
              <div className="absolute top-4 left-4 h-10 w-10 rounded-lg bg-[#fdfaf3]/70 backdrop-blur grid place-items-center text-[#ea580c] border border-stone-200">
                <Ic size={18} />
              </div>
              <div className="absolute bottom-5 left-5 right-5 group-hover:opacity-0 transition-opacity">
                <div className="font-display text-xl font-semibold">{f.name}</div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
);
