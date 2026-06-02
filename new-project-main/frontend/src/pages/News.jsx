import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { PageHero } from "../components/PageHero";
import { NEWS, IMG } from "../data/school";

const CATS = ["All", "Events", "Academic", "Admissions", "Cultural"];
const PAGE_SIZE = 4;

const COLOR = {
  Events: "text-[#ea580c] border-[#ea580c]/30",
  Academic: "text-[#f97316] border-[#f97316]/30",
  Admissions: "text-pink-300 border-pink-300/30",
  Cultural: "text-purple-300 border-purple-300/30",
};

export default function News() {
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    return NEWS.filter((n) =>
      (cat === "All" || n.category === cat) &&
      (q === "" || n.title.toLowerCase().includes(q.toLowerCase()))
    );
  }, [cat, q]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const items = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div data-testid="news-page">
      <PageHero
        eyebrow="News & Updates"
        title={<>What's happening at <span className="italic text-[#ea580c]">Ideal</span>.</>}
        testId="news-hero"
      />
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-5 lg:px-8">
          <div className="flex flex-wrap gap-3 items-center justify-between mb-10">
            <div className="flex flex-wrap gap-2">
              {CATS.map((c) => (
                <button
                  key={c}
                  onClick={() => { setCat(c); setPage(1); }}
                  data-testid={`news-cat-${c}`}
                  className={`px-4 py-1.5 rounded-full text-xs border transition ${
                    cat === c ? "bg-[#ea580c] text-[#fdfaf3] border-[#ea580c]" : "border-stone-200 text-stone-700 hover:border-[#ea580c]/40"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-500" />
              <input
                value={q}
                onChange={(e) => { setQ(e.target.value); setPage(1); }}
                placeholder="Search news..."
                data-testid="news-search"
                className="ips-input rounded-full pl-9 pr-4 py-2 text-sm w-64"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {items.map((n, i) => (
              <motion.article
                key={n.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="glass rounded-2xl overflow-hidden hover:border-[#ea580c]/40 transition group"
              >
                <div className="aspect-[16/9] overflow-hidden">
                  <img src={IMG[n.img]} alt={n.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 text-xs">
                    <span className={`px-2.5 py-1 rounded-full border ${COLOR[n.category] || "text-stone-700 border-stone-300"}`}>{n.category}</span>
                    <span className="text-stone-500">{n.date}</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold mt-3">{n.title}</h3>
                  <p className="text-sm text-stone-600 mt-2">{n.excerpt}</p>
                </div>
              </motion.article>
            ))}
            {items.length === 0 && (
              <div className="md:col-span-2 text-center py-16 text-stone-500">No articles match your search.</div>
            )}
          </div>

          {totalPages > 1 && (
            <div className="mt-10 flex items-center justify-center gap-2">
              {Array.from({ length: totalPages }).map((_, k) => (
                <button
                  key={k}
                  onClick={() => setPage(k + 1)}
                  data-testid={`news-page-${k + 1}`}
                  className={`h-9 w-9 rounded-full text-sm border ${
                    page === k + 1 ? "bg-[#ea580c] text-[#fdfaf3] border-[#ea580c]" : "border-stone-200 text-stone-700"
                  }`}
                >
                  {k + 1}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
