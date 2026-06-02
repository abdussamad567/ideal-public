import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { SCHOOL } from "../../data/school";

export const ContactStrip = () => (
  <section data-testid="contact-strip" className="py-16 bg-[#ebe1cf] border-y border-stone-200/60">
    <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-4 gap-6 items-center">
      <div className="flex items-start gap-3">
        <div className="h-11 w-11 rounded-xl bg-[#ea580c]/10 grid place-items-center text-[#ea580c]">
          <Phone size={18} />
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-widest text-stone-400">Phone</div>
          <a href={`tel:${SCHOOL.phone}`} className="font-medium hover:text-[#ea580c] transition">{SCHOOL.phone}</a>
        </div>
      </div>
      <div className="flex items-start gap-3">
        <div className="h-11 w-11 rounded-xl bg-[#f97316]/10 grid place-items-center text-[#f97316]">
          <Mail size={18} />
        </div>
        <div className="min-w-0">
          <div className="text-[10px] uppercase tracking-widest text-stone-400">Email</div>
          <a href={`mailto:${SCHOOL.email}`} className="font-medium hover:text-[#f97316] transition break-all">{SCHOOL.email}</a>
        </div>
      </div>
      <div className="flex items-start gap-3">
        <div className="h-11 w-11 rounded-xl bg-white/70 grid place-items-center text-stone-800">
          <MapPin size={18} />
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-widest text-stone-400">Address</div>
          <div className="font-medium">{SCHOOL.address}</div>
        </div>
      </div>
      <Link
        to="/contact"
        data-testid="contact-strip-cta"
        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#ea580c] text-[#fdfaf3] font-semibold hover:shadow-[0_0_30px_rgba(245,200,66,0.5)] transition-all"
      >
        Get in Touch <ArrowRight size={16} />
      </Link>
    </div>
  </section>
);
