import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate, useLocation, Link } from "react-router-dom";
import {
  Eye,
  EyeOff,
  Lock,
  Mail,
  GraduationCap,
  Users,
  Shield,
  Sparkles,
  ArrowRight,
  Loader2,
  ArrowLeft,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { SCHOOL } from "../data/school";

const ROLES = [
  { key: "student", label: "Student", Ic: GraduationCap },
  { key: "teacher", label: "Teacher", Ic: Users },
  { key: "admin", label: "Admin", Ic: Shield },
];

export default function Login() {
  const [role, setRole] = useState("student");
  const [email, setEmail] = useState("");
  const [pwd, setPwd] = useState("");
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [shake, setShake] = useState(false);

  const { login, demo } = useAuth();
  const navigate = useNavigate();
  const loc = useLocation();

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    setLoading(true);
    try {
      const u = await login(role, email.trim(), pwd);
      const to = loc.state?.from && loc.state.from.startsWith("/portal") ? loc.state.from : `/portal/${u.role}`;
      navigate(to, { replace: true });
    } catch (e2) {
      setErr(e2.message);
      setShake(true);
      setTimeout(() => setShake(false), 500);
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = () => {
    setEmail(demo[role].email);
    setPwd(demo[role].password);
  };

  return (
    <div data-testid="login-page" className="min-h-screen portal-bg text-stone-900 relative overflow-hidden">
      {/* Animated mesh blobs */}
      <div className="mesh-blob w-[520px] h-[520px] bg-orange-500/30 top-[-120px] left-[-120px]" />
      <div className="mesh-blob w-[420px] h-[420px] bg-orange-400/20 bottom-[-100px] right-[10%]" style={{ animationDelay: "-4s" }} />
      <div className="mesh-blob w-[360px] h-[360px] bg-amber-500/15 top-[40%] left-[45%]" style={{ animationDelay: "-8s" }} />

      {/* Floating particles */}
      {[...Array(18)].map((_, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0 }}
          animate={{ y: [-10, -90, -10], opacity: [0, 1, 0] }}
          transition={{ duration: 6 + (i % 5), repeat: Infinity, delay: i * 0.3 }}
          className="absolute h-1 w-1 rounded-full bg-orange-400/70"
          style={{ left: `${(i * 6 + 4) % 96}%`, top: `${(i * 17 + 10) % 90}%` }}
        />
      ))}

      <Link
        to="/"
        data-testid="login-back-home"
        className="absolute top-5 left-5 z-20 inline-flex items-center gap-2 text-sm text-stone-700 hover:text-orange-600 transition"
      >
        <ArrowLeft size={16} /> Back to website
      </Link>

      <div className="relative z-10 min-h-screen grid lg:grid-cols-2">
        {/* LEFT — branding */}
        <div className="hidden lg:flex flex-col justify-between p-12 xl:p-16 border-r border-stone-200/60">
          <div>
            <div className="flex items-center gap-3">
              <motion.img
                initial={{ scale: 0.6, opacity: 0, rotate: -20 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                transition={{ duration: 0.7 }}
                src={SCHOOL.logo}
                alt="IPHS"
                className="h-14 w-14 rounded-full ring-2 ring-orange-500/40"
              />
              <div>
                <div className="font-display text-xl font-semibold">Ideal Public School</div>
                <div className="text-[11px] uppercase tracking-[0.22em] text-orange-600">Smart Campus · Siwan</div>
              </div>
            </div>
          </div>

          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-orange-500/30 bg-orange-500/10"
            >
              <Sparkles size={14} className="text-orange-600" />
              <span className="text-[11px] uppercase tracking-widest text-orange-600">Smart Digital Learning Ecosystem</span>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-display text-5xl xl:text-6xl font-semibold mt-6 leading-[1.05]"
            >
              The future of <span className="italic text-orange-600">school</span>, today.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="mt-5 text-stone-600 max-w-md leading-relaxed"
            >
              A unified portal for students, teachers, and administrators — attendance,
              grades, assignments, fees and analytics, beautifully connected.
            </motion.p>

            {/* Feature badges */}
            <div className="mt-10 grid grid-cols-3 gap-3 max-w-md">
              {[
                { t: "1500+", s: "Students" },
                { t: "80+", s: "Faculty" },
                { t: "27", s: "Smart Rooms" },
              ].map((x, i) => (
                <motion.div
                  key={x.s}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="glass rounded-xl p-4"
                >
                  <div className="font-display text-2xl text-orange-600">{x.t}</div>
                  <div className="text-[10px] uppercase tracking-widest text-stone-600 mt-1">{x.s}</div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="text-xs text-stone-500">© {new Date().getFullYear()} IPHS · Siwan, Bihar</div>
        </div>

        {/* RIGHT — login card */}
        <div className="flex items-center justify-center p-6 lg:p-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className={`w-full max-w-md glass-strong rounded-3xl p-7 sm:p-9 ${shake ? "shake" : ""}`}
          >
            <div className="flex items-center justify-between mb-7">
              <div>
                <div className="text-[11px] uppercase tracking-[0.22em] text-orange-600">Sign in</div>
                <h2 className="font-display text-3xl font-semibold mt-1">Welcome back</h2>
              </div>
              <Link to="/" className="lg:hidden">
                <img src={SCHOOL.logo} alt="IPHS" className="h-10 w-10 rounded-full ring-2 ring-orange-500/40" />
              </Link>
            </div>

            {/* Role tabs */}
            <div className="relative grid grid-cols-3 p-1 rounded-2xl border border-stone-200 bg-white/60 mb-6">
              {ROLES.map((r) => (
                <button
                  key={r.key}
                  type="button"
                  onClick={() => setRole(r.key)}
                  data-testid={`login-tab-${r.key}`}
                  className={`relative z-10 px-3 py-2.5 text-xs sm:text-sm font-medium flex items-center justify-center gap-1.5 rounded-xl transition ${
                    role === r.key ? "text-stone-900" : "text-stone-700 hover:text-white"
                  }`}
                >
                  {role === r.key && (
                    <motion.div
                      layoutId="role-pill"
                      className="absolute inset-0 bg-orange-400 rounded-xl -z-10"
                      transition={{ type: "spring", stiffness: 320, damping: 28 }}
                    />
                  )}
                  <r.Ic size={15} />
                  {r.label}
                </button>
              ))}
            </div>

            <form onSubmit={submit} className="space-y-4" data-testid="login-form">
              <FloatingField
                Icon={Mail}
                type="email"
                label="Email / ID"
                value={email}
                onChange={setEmail}
                testId="login-email"
                required
              />
              <FloatingField
                Icon={Lock}
                type={show ? "text" : "password"}
                label="Password"
                value={pwd}
                onChange={setPwd}
                testId="login-password"
                required
                right={
                  <button
                    type="button"
                    onClick={() => setShow((s) => !s)}
                    className="text-stone-600 hover:text-orange-600 transition"
                    data-testid="login-pwd-toggle"
                  >
                    {show ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                }
              />

              <div className="flex items-center justify-between text-xs">
                <label className="flex items-center gap-2 text-stone-700 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                    className="accent-orange-500"
                  />
                  Remember me
                </label>
                <button type="button" className="text-orange-600 hover:text-orange-600 transition">
                  Forgot password?
                </button>
              </div>

              <AnimatePresence>
                {err && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2"
                    data-testid="login-error"
                  >
                    {err}
                  </motion.div>
                )}
              </AnimatePresence>

              <button
                type="submit"
                disabled={loading}
                data-testid="login-submit"
                className="w-full relative overflow-hidden group inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-gradient-to-r from-orange-500 to-orange-400 text-stone-900 font-semibold transition hover:shadow-[0_0_30px_rgba(249,115,22,0.5)] disabled:opacity-60"
              >
                <span className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                {loading ? (
                  <Loader2 className="animate-spin" size={18} />
                ) : (
                  <>
                    Sign in as {role}
                    <ArrowRight size={16} />
                  </>
                )}
              </button>
            </form>

            {/* Demo helper */}
            <div className="mt-6 p-3 rounded-xl border border-stone-200 bg-white/60 text-xs">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="text-stone-700">Demo · {role}</span>
                <button
                  type="button"
                  onClick={fillDemo}
                  data-testid="login-fill-demo"
                  className="text-orange-600 hover:text-orange-600 font-medium"
                >
                  Auto-fill
                </button>
              </div>
              <div className="font-mono-x text-[11px] text-stone-600">
                {demo[role].email} · {demo[role].password}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

const FloatingField = ({ Icon, label, type, value, onChange, right, required, testId }) => {
  const [focused, setFocused] = useState(false);
  const filled = value.length > 0;
  return (
    <div className="relative">
      <div
        className={`relative portal-input rounded-xl flex items-center transition ${
          focused ? "shadow-[0_0_0_4px_rgba(249,115,22,0.18)]" : ""
        }`}
      >
        <Icon size={16} className={`ml-3.5 ${focused ? "text-orange-600" : "text-stone-600"}`} />
        <input
          required={required}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          data-testid={testId}
          className="w-full bg-transparent px-3 pt-5 pb-2 text-sm outline-none"
        />
        {right && <div className="pr-3">{right}</div>}
        <span
          className={`absolute left-9 pointer-events-none transition-all duration-200 ${
            focused || filled
              ? "top-1.5 text-[10px] uppercase tracking-widest text-orange-600"
              : "top-1/2 -translate-y-1/2 text-sm text-stone-600"
          }`}
        >
          {label}
        </span>
      </div>
    </div>
  );
};
