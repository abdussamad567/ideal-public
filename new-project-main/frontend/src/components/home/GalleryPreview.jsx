import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ZoomIn, X, ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import { GALLERY, IMG } from "../../data/school";
import { SectionHeading } from "../SectionHeading";

export const GalleryPreview = () => {
  const items = GALLERY.slice(0, 8);
  const [active, setActive] = useState(null);

  const next = () => setActive((i) => (i + 1) % items.length);
  const prev = () => setActive((i) => (i - 1 + items.length) % items.length);

  return (
    <section data-testid="gallery-preview" className="py-24 lg:py-32 bg-[#f5ede0]">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-14">
          <SectionHeading
            eyebrow="Campus Gallery"
            title={<>Glimpses of <span className="italic text-[#ea580c]">our world</span>.</>}
          />
          <Link
            to="/gallery"
            data-testid="gallery-view-all"
            className="text-sm text-stone-700 hover:text-[#ea580c] inline-flex items-center gap-2 border-b border-stone-300 hover:border-[#ea580c] pb-1 transition"
          >
            View Gallery <ArrowUpRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {items.map((g, i) => (
            <motion.button
              key={i}
              type="button"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.4, delay: (i % 4) * 0.06 }}
              onClick={() => setActive(i)}
              data-testid={`gallery-thumb-${i}`}
              className="relative aspect-square overflow-hidden rounded-xl border border-stone-200 group"
            >
              <img src={IMG[g.img]} alt={g.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-[#fdfaf3]/70 opacity-0 group-hover:opacity-100 grid place-items-center transition-opacity">
                <ZoomIn className="text-[#ea580c]" />
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-[#fdfaf3]/95 backdrop-blur-xl grid place-items-center p-5"
            onClick={() => setActive(null)}
            data-testid="lightbox"
          >
            <button className="absolute top-5 right-5 h-10 w-10 grid place-items-center rounded-full border border-stone-300 text-stone-900" onClick={() => setActive(null)}>
              <X />
            </button>
            <button className="absolute left-5 top-1/2 -translate-y-1/2 h-10 w-10 grid place-items-center rounded-full border border-stone-300 text-stone-900" onClick={(e) => { e.stopPropagation(); prev(); }}>
              <ChevronLeft />
            </button>
            <motion.img
              key={active}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              src={IMG[items[active].img]}
              alt={items[active].title}
              className="max-h-[85vh] max-w-[90vw] rounded-2xl border border-stone-200"
              onClick={(e) => e.stopPropagation()}
            />
            <button className="absolute right-5 top-1/2 -translate-y-1/2 h-10 w-10 grid place-items-center rounded-full border border-stone-300 text-stone-900" onClick={(e) => { e.stopPropagation(); next(); }}>
              <ChevronRight />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
