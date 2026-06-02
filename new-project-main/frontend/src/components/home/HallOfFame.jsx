import { Trophy } from "lucide-react";
import { ACHIEVEMENTS } from "../../data/school";

export const HallOfFame = () => (
  <section data-testid="hall-of-fame" className="py-20 border-y border-stone-200/60 overflow-hidden">
    <div className="max-w-7xl mx-auto px-5 lg:px-8 mb-8">
      <div className="inline-flex items-center gap-2">
        <span className="h-px w-10 bg-[#ea580c]" />
        <span className="text-xs uppercase tracking-[0.24em] text-[#ea580c]">Hall of Fame</span>
      </div>
      <h2 className="font-display text-3xl lg:text-4xl mt-2">Celebrating our champions.</h2>
    </div>
    <div className="relative">
      <div className="flex gap-4 marquee-track w-max">
        {[...ACHIEVEMENTS, ...ACHIEVEMENTS].map((a, i) => (
          <div
            key={i}
            className="flex items-center gap-3 glass-strong rounded-full px-6 py-3 whitespace-nowrap"
          >
            <Trophy size={16} className="text-[#ea580c]" />
            <span className="text-sm font-medium">{a}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);
