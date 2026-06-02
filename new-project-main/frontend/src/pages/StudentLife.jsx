import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, Music, Palette, Theater, Trophy as TrophyIcon } from "lucide-react";
import { PageHero } from "../components/PageHero";
import { ACHIEVEMENTS } from "../data/school";

const CONTENT = {
  Sports: {
    Ic: Trophy,
    items: ["Cricket", "Football", "Basketball", "Athletics", "Yoga", "Chess"],
    desc: "From morning drills to inter-school championships — fitness and team spirit are at the heart of campus life.",
  },
  Music: {
    Ic: Music,
    items: ["Classical Vocal", "Western Vocal", "Instrumental", "Folk Dance", "Classical Dance"],
    desc: "Vocal training, instrumental ensembles and dance forms ranging from classical to contemporary.",
  },
  Art: {
    Ic: Palette,
    items: ["Painting", "Sculpture", "Pottery", "Origami", "Calligraphy"],
    desc: "Explore self-expression through paint, clay, paper and the written word.",
  },
  Cultural: {
    Ic: Theater,
    items: ["Annual Day", "Republic Day", "Independence Day", "Festivals", "Inter-school Fests"],
    desc: "A year filled with festivals, plays, exhibitions and cultural showcases.",
  },
};

const TABS = Object.keys(CONTENT);

export default function StudentLife() {
  const [tab, setTab] = useState("Sports");
  const t = CONTENT[tab];
  return (
    <div data-testid="student-life-page">
      <PageHero
        eyebrow="Student Life"
        title={<>Where talents <span className="italic text-[#ea580c]">flourish</span>.</>}
        subtitle="Co-curricular life that nurtures the head, the heart and the hands."
        testId="student-life-hero"
      />

      <section className="py-16">
        <div className="max-w-6xl mx-auto px-5 lg:px-8">
          <div className="flex flex-wrap gap-2 mb-10">
            {TABS.map((x) => (
              <button
                key={x}
                onClick={() => setTab(x)}
                data-testid={`life-tab-${x}`}
                className={`px-5 py-2.5 rounded-full text-sm border transition ${
                  tab === x ? "bg-[#ea580c] text-[#fdfaf3] border-[#ea580c]" : "border-stone-200 text-stone-700 hover:border-[#ea580c]/40"
                }`}
              >
                {x === "Music" ? "Music & Dance" : x === "Art" ? "Art & Craft" : x === "Cultural" ? "Cultural Events" : x}
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4 }}
              className="grid lg:grid-cols-3 gap-5"
            >
              <div className="glass-strong rounded-3xl p-8 lg:col-span-1">
                <t.Ic size={32} className="text-[#ea580c]" />
                <h3 className="font-display text-3xl mt-4">{tab}</h3>
                <p className="text-sm text-stone-700 mt-3 leading-relaxed">{t.desc}</p>
              </div>
              <div className="grid sm:grid-cols-2 gap-4 lg:col-span-2">
                {t.items.map((it) => (
                  <motion.div
                    key={it}
                    whileHover={{ y: -4 }}
                    className="glass rounded-2xl p-5 flex items-center gap-3"
                  >
                    <div className="h-8 w-8 rounded-lg bg-[#f97316]/10 grid place-items-center text-[#f97316] text-xs font-mono-x">●</div>
                    <span className="font-medium">{it}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <section className="py-16 overflow-hidden border-y border-stone-200/60">
        <div className="flex items-center gap-2 max-w-7xl mx-auto px-5 mb-6">
          <TrophyIcon size={18} className="text-[#ea580c]" />
          <h3 className="font-display text-2xl">Recent Achievements</h3>
        </div>
        <div className="flex gap-4 marquee-track w-max">
          {[...ACHIEVEMENTS, ...ACHIEVEMENTS].map((a, i) => (
            <div key={i} className="glass rounded-full px-6 py-3 whitespace-nowrap text-sm">{a}</div>
          ))}
        </div>
      </section>
    </div>
  );
}
