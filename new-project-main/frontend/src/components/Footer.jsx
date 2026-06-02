import { Link } from "react-router-dom";
import { Facebook, Instagram, Youtube, Twitter, Mail, Phone, MapPin } from "lucide-react";
import { SCHOOL } from "../data/school";

export const Footer = () => {
  return (
    <footer data-testid="site-footer" className="relative mt-24 border-t border-stone-200/60 bg-[#ebe1cf]">
      <div className="h-[2px] gradient-bar" />
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-16 grid lg:grid-cols-4 gap-12">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img src={SCHOOL.logo} alt="IPHS" className="h-12 w-12 rounded-full ring-2 ring-[#ea580c]/40" />
            <div>
              <div className="font-display text-lg font-semibold">Ideal Public School</div>
              <div className="text-xs text-[#ea580c]">{SCHOOL.motto}</div>
            </div>
          </div>
          <p className="text-sm text-stone-600 leading-relaxed">
            CBSE affiliated co-educational school in Siwan, Bihar.
            Nurturing future-ready learners since 2005.
          </p>
          <div className="flex gap-2 mt-5">
            {[Facebook, Instagram, Youtube, Twitter].map((Ic, i) => (
              <a
                key={i}
                href="#"
                data-testid={`footer-social-${i}`}
                className="h-9 w-9 rounded-full grid place-items-center border border-stone-200 text-stone-700 hover:text-[#ea580c] hover:border-[#ea580c]/60 transition-all"
              >
                <Ic size={15} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display text-base font-semibold mb-4 text-[#ea580c]">Quick Links</h4>
          <ul className="space-y-2.5 text-sm">
            {["About", "Academics", "Admissions", "Faculty", "Gallery", "Contact"].map((l) => (
              <li key={l}>
                <Link to={`/${l.toLowerCase()}`} className="text-stone-700 hover:text-[#ea580c] transition">
                  {l}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-base font-semibold mb-4 text-[#ea580c]">Contact</h4>
          <ul className="space-y-3 text-sm text-stone-700">
            <li className="flex gap-2.5"><Phone size={15} className="text-[#f97316] mt-0.5" /> {SCHOOL.phone}</li>
            <li className="flex gap-2.5"><Mail size={15} className="text-[#f97316] mt-0.5" /> <span className="break-all">{SCHOOL.email}</span></li>
            <li className="flex gap-2.5"><MapPin size={15} className="text-[#f97316] mt-0.5" /> {SCHOOL.address}</li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-base font-semibold mb-4 text-[#ea580c]">Location</h4>
          <div className="rounded-xl overflow-hidden border border-stone-200 h-40">
            <iframe
              title="map"
              src="https://www.google.com/maps?q=Hasanpura+Siwan+Bihar&output=embed"
              className="w-full h-full "
            />
          </div>
        </div>
      </div>
      <div className="border-t border-stone-200/60 py-5 text-center text-xs text-stone-400 px-5">
        © {new Date().getFullYear()} Ideal Public School, Siwan · All rights reserved
      </div>
    </footer>
  );
};
