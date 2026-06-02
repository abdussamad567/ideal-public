import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Send, CheckCircle2 } from "lucide-react";
import { Toaster, toast } from "sonner";
import { api } from "../context/AuthContext";
import { PageHero } from "../components/PageHero";
import { SCHOOL } from "../data/school";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "Enquiry", message: "" });
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    const er = {};
    if (!form.name.trim()) er.name = true;
    if (!/^\S+@\S+\.\S+$/.test(form.email)) er.email = true;
    if (!/^\+?\d{7,15}$/.test(form.phone.replace(/\s/g, ""))) er.phone = true;
    if (!form.message.trim()) er.message = true;
    setErrors(er);
    if (Object.keys(er).length) {
      toast.error("Please check the highlighted fields.");
      return;
    }
    try {
      await api.post("/public/contact", form);
      setDone(true);
      toast.success("Message sent. We'll get back to you shortly.");
      setTimeout(() => {
        setDone(false);
        setForm({ name: "", email: "", phone: "", subject: "Enquiry", message: "" });
      }, 1800);
    } catch (err) {
      toast.error("Could not send. Please try again.");
    }
  };

  const fieldClass = (k) =>
    `ips-input rounded-xl px-4 py-3 text-sm w-full ${errors[k] ? "shake !border-red-400" : ""}`;

  return (
    <div data-testid="contact-page">
      <Toaster theme="dark" position="top-center" />
      <PageHero
        eyebrow="Contact"
        title={<>We'd love to <span className="italic text-[#ea580c]">hear</span> from you.</>}
        subtitle="Visit, call or write — our admission desk is happy to help."
        testId="contact-hero"
      />

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-3 gap-6">
          {[
            { Ic: Phone, t: "Call us", v: SCHOOL.phone, link: `tel:${SCHOOL.phone}`, c: "#ea580c" },
            { Ic: Mail, t: "Email", v: SCHOOL.email, link: `mailto:${SCHOOL.email}`, c: "#f97316" },
            { Ic: MapPin, t: "Visit", v: SCHOOL.address, link: "#map", c: "#ea580c" },
          ].map((c, i) => (
            <motion.a
              key={c.t}
              href={c.link}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="glass rounded-2xl p-7 group"
              data-testid={`contact-card-${c.t.toLowerCase()}`}
            >
              <motion.div
                whileHover={{ y: -6, rotate: -8 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="h-12 w-12 rounded-xl grid place-items-center"
                style={{ background: `${c.c}1a`, color: c.c }}
              >
                <c.Ic size={20} />
              </motion.div>
              <div className="text-xs uppercase tracking-widest text-stone-500 mt-5">{c.t}</div>
              <div className="font-medium mt-1 break-all">{c.v}</div>
            </motion.a>
          ))}
        </div>
      </section>

      <section className="py-16 bg-[#f5ede0]">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-2 gap-10">
          <form
            data-testid="contact-form"
            onSubmit={submit}
            className="glass-strong rounded-3xl p-8 grid sm:grid-cols-2 gap-4"
          >
            <h2 className="font-display text-3xl sm:col-span-2">Send a message</h2>
            <input className={fieldClass("name")} placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} data-testid="contact-name" />
            <input className={fieldClass("email")} placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} data-testid="contact-email" />
            <input className={fieldClass("phone")} placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} data-testid="contact-phone" />
            <select className="ips-input rounded-xl px-4 py-3 text-sm w-full" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} data-testid="contact-subject">
              {["Enquiry", "Admissions", "Feedback", "Partnership"].map((s) => (
                <option key={s} className="bg-[#fdfaf3]">{s}</option>
              ))}
            </select>
            <textarea rows={5} className={`${fieldClass("message")} sm:col-span-2`} placeholder="How can we help?" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} data-testid="contact-message" />
            <button
              type="submit"
              data-testid="contact-submit"
              className={`sm:col-span-2 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold transition ${
                done
                  ? "bg-[#f97316] text-[#fdfaf3]"
                  : "bg-[#ea580c] text-[#fdfaf3] hover:shadow-[0_0_30px_rgba(245,200,66,0.5)]"
              }`}
            >
              {done ? (<><CheckCircle2 size={18} /> Sent</>) : (<>Send Message <Send size={16} /></>)}
            </button>
          </form>

          <div id="map" className="rounded-3xl overflow-hidden border border-stone-200 min-h-[420px]">
            <iframe
              title="map-large"
              src="https://www.google.com/maps?q=Hasanpura+Siwan+Bihar&output=embed"
              className="w-full h-full "
            />
          </div>
        </div>
      </section>
    </div>
  );
}
