import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { LogIn, Menu, X } from "lucide-react";
import { SCHOOL } from "../data/school";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/academics", label: "Academics" },
  { to: "/admissions", label: "Admissions" },
  { to: "/facilities", label: "Facilities" },
  { to: "/faculty", label: "Faculty" },
  { to: "/student-life", label: "Student Life" },
  { to: "/gallery", label: "Gallery" },
  { to: "/news", label: "News" },
  { to: "/contact", label: "Contact" },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header
      data-testid="navbar"
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#fdfaf3]/80 backdrop-blur-xl border-b border-stone-200"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-8 h-16 lg:h-20 flex items-center justify-between">
        <Link
          to="/"
          data-testid="navbar-logo"
          className="flex items-center gap-3 group"
        >
          <img
            src={SCHOOL.logo}
            alt="IPHS"
            className="h-10 w-10 rounded-full ring-2 ring-[#ea580c]/40 group-hover:ring-[#ea580c] transition"
          />
          <div className="leading-tight whitespace-nowrap">
            <div className="font-display text-[15px] lg:text-[17px] font-semibold tracking-tight">
              Ideal Public School
            </div>
            <div className="text-[10px] uppercase tracking-[0.18em] text-[#ea580c]/80">
              Since 2005 · Siwan
            </div>
          </div>
        </Link>

        <nav className="hidden xl:flex items-center gap-1">
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              data-testid={`nav-link-${l.label.toLowerCase().replace(/\s/g, "-")}`}
              className={({ isActive }) =>
                `relative px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                  isActive ? "text-[#ea580c]" : "text-stone-800 hover:text-stone-900"
                }`
              }
            >
              {({ isActive }) => (
                <span className="relative">
                  {l.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#ea580c]"
                    />
                  )}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/login"
            data-testid="navbar-portal-btn"
            className="hidden xl:inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-stone-300 hover:border-[#ea580c]/60 hover:text-[#ea580c] text-stone-800 text-sm font-medium whitespace-nowrap transition"
          >
            Portal Login
          </Link>
          <Link
            to="/admissions"
            data-testid="navbar-apply-btn"
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#ea580c] text-[#fdfaf3] text-sm font-semibold whitespace-nowrap hover:shadow-[0_0_24px_rgba(234,88,12,0.5)] transition-all"
          >
            Apply Now
          </Link>
          {/* Mobile-only portal icon button */}
          <Link
            to="/login"
            data-testid="navbar-portal-mobile-btn"
            aria-label="Portal Login"
            className="xl:hidden h-10 w-10 grid place-items-center rounded-full border border-stone-300 hover:border-[#ea580c]/60 hover:text-[#ea580c] text-stone-800 transition"
          >
            <LogIn size={16} />
          </Link>
          <button
            data-testid="navbar-mobile-toggle"
            onClick={() => setOpen((v) => !v)}
            className="xl:hidden p-2 rounded-lg border border-stone-200 text-stone-900"
            aria-label="Menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="xl:hidden overflow-hidden bg-[#fdfaf3]/95 backdrop-blur-xl border-b border-stone-200"
            data-testid="navbar-mobile-drawer"
          >
            <div className="px-5 py-4 grid grid-cols-2 gap-1">
              {LINKS.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.to === "/"}
                  className={({ isActive }) =>
                    `px-3 py-2.5 rounded-lg text-sm ${
                      isActive
                        ? "bg-[#ea580c]/10 text-[#ea580c]"
                        : "text-stone-800 hover:bg-white/70"
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
            </div>
            <div className="px-5 pb-5 pt-2 border-t border-stone-200/60 grid grid-cols-2 gap-2">
              <Link
                to="/login"
                data-testid="navbar-mobile-portal"
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-full border border-stone-300 text-stone-800 text-sm font-medium hover:border-[#ea580c]/60 hover:text-[#ea580c] transition"
              >
                <LogIn size={15} /> Portal Login
              </Link>
              <Link
                to="/admissions"
                data-testid="navbar-mobile-apply"
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-[#ea580c] text-[#fdfaf3] text-sm font-semibold hover:shadow-[0_0_24px_rgba(234,88,12,0.5)] transition"
              >
                Apply Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
