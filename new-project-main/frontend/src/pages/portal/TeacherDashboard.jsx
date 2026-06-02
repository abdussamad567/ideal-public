import { motion } from "framer-motion";
import {
  Users,
  ClipboardList,
  CalendarCheck2,
  FileText,
  CheckCircle2,
  Upload,
  TrendingUp,
  GraduationCap,
} from "lucide-react";
import {
  BarChart,
  Bar,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { useAuth } from "../../context/AuthContext";
import { StatCard, PanelCard } from "../../components/portal/Widgets";

const classWise = [
  { c: "VI A", avg: 82 },
  { c: "VI B", avg: 78 },
  { c: "VII A", avg: 86 },
  { c: "VII B", avg: 84 },
  { c: "VIII A", avg: 88 },
  { c: "VIII B", avg: 81 },
];

const todayClasses = [
  { time: "08:00", class: "VII A", subject: "English", room: "R-12" },
  { time: "09:00", class: "VII B", subject: "English", room: "R-14" },
  { time: "11:30", class: "VIII A", subject: "Literature", room: "R-21" },
  { time: "13:30", class: "VI A", subject: "Grammar", room: "R-08" },
];

const recent = [
  { who: "Asha Kumari", what: "submitted Essay assignment", when: "2m ago" },
  { who: "Rohit Singh", what: "marked attendance late", when: "12m ago" },
  { who: "Priya Devi", what: "uploaded project file", when: "1h ago" },
  { who: "Karan Yadav", what: "queried about exam date", when: "3h ago" },
];

export default function TeacherDashboard() {
  const { user } = useAuth();
  return (
    <div data-testid="teacher-dashboard" className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-orange-500/30 bg-orange-500/10 text-[11px] uppercase tracking-widest text-orange-600">
            <GraduationCap size={12} /> Faculty Portal
          </div>
          <h1 className="font-display text-3xl lg:text-4xl font-semibold mt-3">
            Welcome, {user.name} <span className="text-orange-600">.</span>
          </h1>
          <p className="text-sm text-stone-600 mt-1">{user.subject} · {user.dept} Department</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 rounded-lg bg-orange-500 text-stone-900 text-sm font-semibold hover:shadow-[0_0_20px_rgba(249,115,22,0.4)] transition">
            + Mark Attendance
          </button>
          <button className="px-4 py-2 rounded-lg border border-stone-300 text-sm text-stone-800 hover:border-orange-500/40 hover:bg-orange-500/5 transition">
            <Upload size={13} className="inline mr-1.5" /> Upload Notes
          </button>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="My Students" value="184" sub="Across 4 sections" Icon={Users} color="orange" />
        <StatCard label="Classes Today" value="4" sub="Next: 11:30 · VIII A" Icon={CalendarCheck2} color="teal" delay={0.05} />
        <StatCard label="Pending Reviews" value="12" sub="Assignments" Icon={ClipboardList} color="pink" delay={0.1} />
        <StatCard label="Class Avg." value="84.2" sub="Term 2" trend={3} Icon={TrendingUp} color="purple" delay={0.15} />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <PanelCard
          title="Class-wise Performance"
          subtitle="Average marks across sections"
          className="lg:col-span-2"
        >
          <div className="h-64 -mx-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={classWise}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(28,25,23,0.08)" vertical={false} />
                <XAxis dataKey="c" tick={{ fill: "#57534e", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#57534e", fontSize: 11 }} axisLine={false} tickLine={false} domain={[60, 100]} />
                <Tooltip cursor={{ fill: "rgba(249,115,22,0.08)" }} contentStyle={{ background: "#ffffff", border: "1px solid rgba(28,25,23,0.12)", borderRadius: 10, color: "#1c1917", boxShadow: "0 8px 24px rgba(0,0,0,0.08)" }} />
                <Bar dataKey="avg" fill="#f97316" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </PanelCard>

        <PanelCard title="Today's Classes" subtitle="4 periods">
          <div className="space-y-2">
            {todayClasses.map((c, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="px-3 py-2.5 rounded-lg border border-stone-200 hover:border-orange-500/40 hover:bg-orange-500/5 transition flex items-center justify-between"
              >
                <div>
                  <div className="text-xs font-mono-x text-orange-600">{c.time}</div>
                  <div className="text-sm font-medium mt-0.5">{c.class}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs">{c.subject}</div>
                  <div className="text-[10px] text-stone-500">{c.room}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </PanelCard>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <PanelCard
          title="Recent Activity"
          subtitle="Live feed"
        >
          <ul className="space-y-3">
            {recent.map((r, i) => (
              <li key={i} className="flex items-start gap-3 border-b border-stone-200/60 last:border-0 pb-3 last:pb-0">
                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-orange-500 to-orange-300 grid place-items-center text-[11px] font-bold text-stone-900 shrink-0">
                  {r.who.split(" ").map((p) => p[0]).join("")}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm">
                    <span className="font-medium">{r.who}</span>{" "}
                    <span className="text-stone-600">{r.what}</span>
                  </div>
                  <div className="text-[11px] text-stone-500 mt-0.5">{r.when}</div>
                </div>
                <CheckCircle2 size={14} className="text-emerald-600 mt-1.5 shrink-0" />
              </li>
            ))}
          </ul>
        </PanelCard>

        <PanelCard title="Quick Actions" subtitle="Manage your workflow">
          <div className="grid grid-cols-2 gap-3">
            {[
              { t: "Take Attendance", Ic: CalendarCheck2 },
              { t: "New Assignment", Ic: ClipboardList },
              { t: "Upload Notes", Ic: FileText },
              { t: "Publish Result", Ic: TrendingUp },
            ].map((a) => (
              <button
                key={a.t}
                className="group p-5 rounded-xl border border-stone-200 bg-white/60 hover:bg-orange-500/5 hover:border-orange-500/40 transition text-left"
              >
                <a.Ic size={20} className="text-orange-600 group-hover:scale-110 transition-transform" />
                <div className="font-medium mt-3 text-sm">{a.t}</div>
                <div className="text-[10px] text-stone-500 mt-1">→ Click to start</div>
              </button>
            ))}
          </div>
        </PanelCard>
      </div>
    </div>
  );
}
