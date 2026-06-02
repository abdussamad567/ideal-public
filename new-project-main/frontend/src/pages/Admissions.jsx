import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Calendar, Lock, Send } from "lucide-react";
import { PageHero } from "../components/PageHero";
import { SectionHeading } from "../components/SectionHeading";
import { ADMISSION_STEPS, FAQ } from "../data/school";
import { toast, Toaster } from "sonner";
import { api } from "../context/AuthContext";

const ELIGIBILITY = [
  { c: "Nursery", a: "3+ years (as of 1st April)" },
  { c: "Class 1", a: "5.5+ years (as of 1st April)" },
  { c: "Class 2+", a: "Transfer Certificate mandatory" },
];

const useCountdown = (target) => {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const diff = Math.max(0, target - now);
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff / 3600000) % 24);
  const m = Math.floor((diff / 60000) % 60);
  const s = Math.floor((diff / 1000) % 60);
  return { d, h, m, s };
};

export default function Admissions() {
  const target = new Date("2025-12-31T23:59:59").getTime();
  const { d, h, m, s } = useCountdown(target);
  const [faq, setFaq] = useState(0);
  const [form, setForm] = useState({ name: "", parent: "", phone: "", grade: "Nursery", message: "" });

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/public/admissions", form);
      toast.success("Application received! We'll be in touch shortly.");
      setForm({ name: "", parent: "", phone: "", grade: "Nursery", message: "" });
    } catch (err) {
      toast.error("Could not submit. Please try again.");
    }
  };

  return (
    <div data-testid="admissions-page">
      <Toaster theme="dark" position="top-center" />
      <PageHero
        eyebrow="Admissions 2025-26"
        title={<>Begin your <span className="italic text-[#ea580c]">journey</span> with us.</>}
        subtitle="Admissions are now open for Nursery through Class 8."
        testId="admissions-hero"
      />

      {/* Stepper */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-5 lg:px-8">
          <SectionHeading eyebrow="Process" title={<>Four <span className="italic text-[#ea580c]">simple</span> steps.</>} />
          <div className="mt-14 grid md:grid-cols-4 gap-5">
            {ADMISSION_STEPS.map((st, i) => (
              <motion.div
                key={st.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass rounded-2xl p-6 relative"
              >
                <div className="text-5xl font-display font-bold text-[#ea580c]/20">{st.step}</div>
                <div className="font-display text-lg mt-2">{st.title}</div>
                <p className="text-sm text-stone-600 mt-1.5">{st.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Eligibility + Countdown */}
      <section className="py-20 bg-[#f5ede0]">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-2 gap-8">
          <div>
            <SectionHeading eyebrow="Eligibility" title="Age criteria." />
            <div className="mt-8 glass rounded-2xl overflow-hidden">
              {ELIGIBILITY.map((row, i) => (
                <div
                  key={i}
                  className="grid grid-cols-2 px-6 py-4 border-b border-stone-200/60 hover:bg-[#ea580c]/5 transition"
                >
                  <span className="font-display text-lg">{row.c}</span>
                  <span className="text-stone-700 text-sm self-center">{row.a}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <SectionHeading eyebrow="Important Dates" title="Counting down." />
            <div className="mt-8 glass-strong rounded-2xl p-8">
              <div className="flex items-center gap-2 text-[#ea580c] text-sm">
                <Calendar size={16} /> Applications close 31 Dec 2025
              </div>
              <div className="grid grid-cols-4 gap-3 mt-6 text-center">
                {[{ v: d, l: "Days" }, { v: h, l: "Hours" }, { v: m, l: "Min" }, { v: s, l: "Sec" }].map((x) => (
                  <div key={x.l} className="glass rounded-xl p-4">
                    <div className="font-display text-4xl text-[#ea580c] tabular-nums">{String(x.v).padStart(2, "0")}</div>
                    <div className="text-[10px] uppercase tracking-widest text-stone-500 mt-1">{x.l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="py-24">
        <div className="max-w-3xl mx-auto px-5 lg:px-8">
          <SectionHeading eyebrow="Apply Online" title={<>Send us your <span className="italic text-[#ea580c]">enquiry</span>.</>} align="center" />
          <form data-testid="admissions-form" onSubmit={submit} className="mt-12 glass-strong rounded-3xl p-8 grid sm:grid-cols-2 gap-4">
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required placeholder="Student's full name" className="ips-input rounded-xl px-4 py-3 text-sm sm:col-span-2" data-testid="form-name" />
            <input value={form.parent} onChange={(e) => setForm({ ...form, parent: e.target.value })} required placeholder="Parent's name" className="ips-input rounded-xl px-4 py-3 text-sm" data-testid="form-parent" />
            <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required placeholder="Phone number" className="ips-input rounded-xl px-4 py-3 text-sm" data-testid="form-phone" />
            <select value={form.grade} onChange={(e) => setForm({ ...form, grade: e.target.value })} className="ips-input rounded-xl px-4 py-3 text-sm sm:col-span-2" data-testid="form-grade">
              {["Nursery", "LKG", "UKG", "Class 1", "Class 2", "Class 3", "Class 4", "Class 5", "Class 6", "Class 7", "Class 8"].map((g) => (
                <option key={g} className="bg-[#fdfaf3]">{g}</option>
              ))}
            </select>
            <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} rows={4} placeholder="Tell us about your child..." className="ips-input rounded-xl px-4 py-3 text-sm sm:col-span-2" data-testid="form-message" />
            <button type="submit" data-testid="form-submit" className="sm:col-span-2 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#ea580c] text-[#fdfaf3] font-semibold hover:shadow-[0_0_30px_rgba(245,200,66,0.5)] transition">
              Submit Application <Send size={16} />
            </button>
          </form>
        </div>
      </section>

      {/* Fee structure locked */}
      <section className="py-12">
        <div className="max-w-3xl mx-auto px-5 lg:px-8">
          <div className="relative glass-strong rounded-2xl p-8 text-center overflow-hidden">
            <Lock className="mx-auto text-[#ea580c]" />
            <h3 className="font-display text-2xl mt-3">Fee Structure</h3>
            <p className="text-sm text-stone-600 mt-2">Please contact the admission office for the current fee details.</p>
            <a href="tel:+919934991694" className="inline-flex mt-5 px-5 py-2.5 rounded-full border border-[#ea580c]/40 text-[#ea580c] text-sm hover:bg-[#ea580c] hover:text-[#fdfaf3] transition">Call +91 9934991694</a>
            <div className="absolute inset-0 backdrop-blur-[1.5px] pointer-events-none" />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-[#f5ede0]">
        <div className="max-w-3xl mx-auto px-5 lg:px-8">
          <SectionHeading eyebrow="FAQ" title="Common questions." align="center" />
          <div className="mt-10 space-y-3">
            {FAQ.map((f, i) => (
              <button
                key={i}
                onClick={() => setFaq(faq === i ? -1 : i)}
                data-testid={`faq-${i}`}
                className="w-full text-left glass rounded-xl px-6 py-4 hover:border-[#ea580c]/40 transition"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-medium text-sm">{f.q}</span>
                  <ChevronDown className={`shrink-0 transition-transform ${faq === i ? "rotate-180 text-[#ea580c]" : ""}`} size={18} />
                </div>
                <AnimatePresence>
                  {faq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden text-xs text-stone-600 mt-2 leading-relaxed"
                    >
                      {f.a}
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
