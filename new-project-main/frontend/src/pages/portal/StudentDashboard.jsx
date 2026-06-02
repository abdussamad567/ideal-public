import { motion } from "framer-motion";
import {
  CalendarCheck2,
  ClipboardList,
  Wallet,
  Trophy,
  Bell,
  BookOpen,
  Clock,
  TrendingUp,
  Download,
  Sparkles,
} from "lucide-react";
import {
  AreaChart,
  Area,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  RadialBarChart,
  RadialBar,
  PolarAngleAxis,
} from "recharts";
import { useAuth } from "../../context/AuthContext";
import { StatCard, PanelCard } from "../../components/portal/Widgets";

const perfData = [
  { m: "Apr", v: 78 }, { m: "May", v: 82 }, { m: "Jun", v: 80 },
  { m: "Jul", v: 85 }, { m: "Aug", v: 88 }, { m: "Sep", v: 90 },
  { m: "Oct", v: 87 }, { m: "Nov", v: 92 }, { m: "Dec", v: 94 },
];

const subjects = [
  { s: "English", p: 92, c: "bg-orange-400" },
  { s: "Hindi", p: 86, c: "bg-amber-400" },
  { s: "Mathematics", p: 88, c: "bg-pink-400" },
  { s: "Science", p: 94, c: "bg-teal-400" },
  { s: "Social Studies", p: 81, c: "bg-sky-400" },
  { s: "Computer", p: 96, c: "bg-purple-400" },
];

const timetable = [
  { time: "08:00", subject: "English", room: "R-12", teacher: "Ms. Verma" },
  { time: "09:00", subject: "Mathematics", room: "R-08", teacher: "Mr. Singh" },
  { time: "10:00", subject: "Break", room: "—", teacher: "" },
  { time: "10:30", subject: "Science", room: "Lab-2", teacher: "Mr. Khan" },
  { time: "11:30", subject: "Hindi", room: "R-12", teacher: "Mrs. Devi" },
  { time: "12:30", subject: "Computer", room: "Lab-1", teacher: "Mr. Yadav" },
];

const assignments = [
  { t: "Algebra worksheet ch.4", due: "Tomorrow", subject: "Math", status: "pending" },
  { t: "Essay: My favourite festival", due: "3 days", subject: "English", status: "pending" },
  { t: "Leaf collection project", due: "1 week", subject: "Science", status: "in-progress" },
];

const announcements = [
  { t: "Annual Sports Day registrations open", d: "10 Feb · Events" },
  { t: "Mid-term exam schedule released", d: "08 Feb · Academic" },
  { t: "Winter holidays extended by 2 days", d: "02 Feb · Notice" },
];

export default function StudentDashboard() {
  const { user } = useAuth();
  return (
    <div data-testid="student-dashboard" className="space-y-6">
      {/* Greeting */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-orange-500/30 bg-orange-500/10 text-[11px] uppercase tracking-widest text-orange-600">
            <Sparkles size={12} /> Good morning
          </div>
          <h1 className="font-display text-3xl lg:text-4xl font-semibold mt-3">
            Hi, {user.name.split(" ")[0]} <span className="text-orange-600">👋</span>
          </h1>
          <p className="text-sm text-stone-600 mt-1">
            {user.class} · Roll No {user.rollNo}
          </p>
        </div>
        <div className="text-xs text-stone-500 font-mono-x">
          {new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
        </div>
      </div>

      {/* Stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Attendance" value="94%" sub="183 of 195 days" trend={2} Icon={CalendarCheck2} color="orange" delay={0} />
        <StatCard label="Avg. Marks" value="88.4" sub="Term 2" trend={4} Icon={TrendingUp} color="teal" delay={0.05} />
        <StatCard label="Pending Tasks" value="3" sub="Due this week" Icon={ClipboardList} color="purple" delay={0.1} />
        <StatCard label="Fees Status" value="Paid" sub="Next due 15 Mar" Icon={Wallet} color="pink" delay={0.15} />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Performance chart */}
        <PanelCard
          title="Performance"
          subtitle="Monthly average · current academic year"
          className="lg:col-span-2"
          testId="performance-chart"
          action={
            <button className="text-xs text-orange-600 hover:text-orange-600 inline-flex items-center gap-1">
              Report <Download size={12} />
            </button>
          }
        >
          <div className="h-60 -mx-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={perfData}>
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f97316" stopOpacity={0.55} />
                    <stop offset="100%" stopColor="#f97316" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="m" tick={{ fill: "#57534e", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#57534e", fontSize: 11 }} axisLine={false} tickLine={false} domain={[60, 100]} />
                <Tooltip contentStyle={{ background: "#ffffff", border: "1px solid rgba(28,25,23,0.12)", borderRadius: 10, color: "#1c1917", boxShadow: "0 8px 24px rgba(0,0,0,0.08)" }} />
                <Area type="monotone" dataKey="v" stroke="#f97316" strokeWidth={2} fill="url(#g1)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </PanelCard>

        {/* Radial attendance */}
        <PanelCard title="Attendance" subtitle="This term">
          <div className="h-60 relative">
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart innerRadius="70%" outerRadius="100%" data={[{ name: "Att", value: 94, fill: "#f97316" }]} startAngle={90} endAngle={-270}>
                <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                <RadialBar background={{ fill: "rgba(28,25,23,0.06)" }} dataKey="value" cornerRadius={10} />
              </RadialBarChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 grid place-items-center pointer-events-none">
              <div className="text-center">
                <div className="font-display text-4xl text-orange-600">94%</div>
                <div className="text-[10px] uppercase tracking-widest text-stone-600">Present</div>
              </div>
            </div>
          </div>
        </PanelCard>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Today's timetable */}
        <PanelCard title="Today's Timetable" subtitle="Mon · 6 periods" className="lg:col-span-2">
          <div className="space-y-2">
            {timetable.map((row, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className={`grid grid-cols-12 items-center gap-3 px-3 py-2.5 rounded-lg border ${
                  row.subject === "Break" ? "border-dashed border-stone-200 text-stone-500" : "border-stone-200 hover:border-orange-500/40 hover:bg-orange-500/5 transition"
                }`}
              >
                <div className="col-span-2 font-mono-x text-xs text-orange-600 flex items-center gap-1">
                  <Clock size={11} /> {row.time}
                </div>
                <div className="col-span-5 font-medium text-sm">{row.subject}</div>
                <div className="col-span-2 text-xs text-stone-600">{row.room}</div>
                <div className="col-span-3 text-xs text-stone-500 text-right">{row.teacher}</div>
              </motion.div>
            ))}
          </div>
        </PanelCard>

        {/* Subjects progress */}
        <PanelCard title="Subject Progress" subtitle="Term 2">
          <div className="space-y-3">
            {subjects.map((s) => (
              <div key={s.s}>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-stone-700">{s.s}</span>
                  <span className="text-stone-600 font-mono-x">{s.p}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-white/60 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${s.p}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className={`h-full ${s.c} rounded-full`}
                  />
                </div>
              </div>
            ))}
          </div>
        </PanelCard>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Assignments */}
        <PanelCard
          title="Upcoming Assignments"
          subtitle="3 pending"
          className="lg:col-span-2"
          action={<button className="text-xs text-orange-600 hover:text-orange-600">View all</button>}
        >
          <div className="space-y-2">
            {assignments.map((a, i) => (
              <div key={i} className="flex items-center justify-between px-3 py-3 rounded-lg border border-stone-200 hover:bg-white/60 transition">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-lg bg-orange-500/10 grid place-items-center text-orange-600">
                    <ClipboardList size={15} />
                  </div>
                  <div>
                    <div className="text-sm font-medium">{a.t}</div>
                    <div className="text-[11px] text-stone-500 mt-0.5">{a.subject} · due in {a.due}</div>
                  </div>
                </div>
                <span className={`text-[10px] uppercase tracking-widest px-2 py-1 rounded-full border ${
                  a.status === "pending" ? "border-amber-400/30 text-amber-600" : "border-sky-400/30 text-sky-600"
                }`}>{a.status}</span>
              </div>
            ))}
          </div>
        </PanelCard>

        {/* Announcements */}
        <PanelCard title="Announcements" subtitle="Latest">
          <div className="space-y-3">
            {announcements.map((a, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="h-8 w-8 rounded-lg bg-white/60 border border-stone-200 grid place-items-center text-orange-600 shrink-0">
                  <Bell size={13} />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-medium leading-snug">{a.t}</div>
                  <div className="text-[11px] text-stone-500 mt-0.5">{a.d}</div>
                </div>
              </div>
            ))}
          </div>
        </PanelCard>
      </div>
    </div>
  );
}
