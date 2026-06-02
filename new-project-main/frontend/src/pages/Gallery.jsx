import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ZoomIn, X, ChevronLeft, ChevronRight } from "lucide-react";
import { PageHero } from "../components/PageHero";
import { GALLERY, IMG } from "../data/school";

const CATEGORIES = ["All", "Events", "Sports", "Cultural", "Campus"];

export default function Gallery() {
  const [cat, setCat] = useState("All");
  const [idx, setIdx] = useState(null);
  const items = useMemo(() => (cat === "All" ? GALLERY : GALLERY.filter((g) => g.category === cat)), [cat]);

  const next = () => setIdx((i) => (i + 1) % items.length);
  const prev = () => setIdx((i) => (i - 1 + items.length) % items.length);

  return (
    <div data-testid="gallery-page">
      <PageHero
        eyebrow="Gallery"
        title={<>Moments that make <span className="italic text-[#ea580c]">our school</span>.</>}
        testId="gallery-hero"
      />
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="flex flex-wrap gap-2 mb-10">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                data-testid={`gallery-cat-${c}`}
                className={`px-5 py-2 rounded-full text-sm border transition ${
                  cat === c ? "bg-[#ea580c] text-[#fdfaf3] border-[#ea580c]" : "border-stone-200 text-stone-700 hover:border-[#ea580c]/40"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
            <AnimatePresence>
              {items.map((g, i) => (
                <motion.button
                  layout
                  key={`${g.img}-${g.title}`}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, delay: (i % 4) * 0.05 }}
                  onClick={() => setIdx(i)}
                  className="relative w-full overflow-hidden rounded-2xl border border-stone-200 group break-inside-avoid"
                >
                  <img src={IMG[g.img]} alt={g.title} loading="lazy" className="w-full h-auto group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-[#fdfaf3]/60 opacity-0 group-hover:opacity-100 grid place-items-center transition">
                    <ZoomIn className="text-[#ea580c]" />
                  </div>
                  <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full text-[10px] uppercase tracking-widest bg-[#fdfaf3]/70 backdrop-blur border border-stone-200 text-[#ea580c]">
                    {g.category}
                  </span>
                </motion.button>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {idx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-[#fdfaf3]/95 backdrop-blur-xl grid place-items-center p-5"
            onClick={() => setIdx(null)}
          >
            <button className="absolute top-5 right-5 h-10 w-10 grid place-items-center rounded-full border border-stone-300" onClick={() => setIdx(null)}><X /></button>
            <button className="absolute left-5 top-1/2 -translate-y-1/2 h-10 w-10 grid place-items-center rounded-full border border-stone-300" onClick={(e) => { e.stopPropagation(); prev(); }}><ChevronLeft /></button>
            <motion.img
              key={idx}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              src={IMG[items[idx].img]}
              alt={items[idx].title}
              className="max-h-[85vh] max-w-[90vw] rounded-2xl"
              onClick={(e) => e.stopPropagation()}
            />
            <button className="absolute right-5 top-1/2 -translate-y-1/2 h-10 w-10 grid place-items-center rounded-full border border-stone-300" onClick={(e) => { e.stopPropagation(); next(); }}><ChevronRight /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
