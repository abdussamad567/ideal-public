import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { NEWS, IMG } from "../../data/school";
import { SectionHeading } from "../SectionHeading";

const COLOR = {
  Events: "text-[#ea580c] border-[#ea580c]/30",
  Academic: "text-[#f97316] border-[#f97316]/30",
  Admissions: "text-pink-300 border-pink-300/30",
  Cultural: "text-purple-300 border-purple-300/30",
};

export const NewsSection = () => (
  <section data-testid="news-section" className="py-24 lg:py-32">
    <div className="max-w-7xl mx-auto px-5 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-6 mb-14">
        <SectionHeading
          eyebrow="News & Updates"
          title={<>Latest from <span className="italic text-[#ea580c]">campus</span>.</>}
        />
        <Link
          to="/news"
          data-testid="news-view-all"
          className="text-sm text-stone-700 hover:text-[#ea580c] inline-flex items-center gap-2 border-b border-stone-300 hover:border-[#ea580c] pb-1 transition"
        >
          View All <ArrowUpRight size={14} />
        </Link>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {NEWS.slice(0, 3).map((n, i) => (
          <motion.article
            key={n.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="group glass rounded-2xl overflow-hidden hover:border-[#ea580c]/40 transition-all"
          >
            <div className="aspect-[16/10] overflow-hidden">
              <img
                src={IMG[n.img]}
                alt={n.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="p-6">
              <div className="flex items-center gap-3 text-xs">
                <span className={`px-2.5 py-1 rounded-full border ${COLOR[n.category] || "text-stone-700 border-stone-300"}`}>
                  {n.category}
                </span>
                <span className="text-stone-500">{n.date}</span>
              </div>
              <h3 className="font-display text-xl font-semibold mt-3 group-hover:text-[#ea580c] transition">{n.title}</h3>
              <p className="text-sm text-stone-600 mt-2">{n.excerpt}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);
