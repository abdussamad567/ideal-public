import { motion } from "framer-motion";
import {
  Users,
  GraduationCap,
  Banknote,
  TrendingUp,
  ArrowUpRight,
  Activity,
  Shield,
  Filter,
} from "lucide-react";
import {
  LineChart,
  Line,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { useAuth } from "../../context/AuthContext";
import { StatCard, PanelCard } from "../../components/portal/Widgets";

const enroll = [
  { m: "Apr", s: 1402 },
  { m: "May", s: 1418 },
  { m: "Jun", s: 1441 },
  { m: "Jul", s: 1462 },
  { m: "Aug", s: 1478 },
  { m: "Sep", s: 1489 },
  { m: "Oct", s: 1501 },
  { m: "Nov", s: 1514 },
  { m: "Dec", s: 1527 },
];

const distribution = [
  { name: "Foundation", value: 380, c: "#f97316" },
  { name: "Primary", value: 620, c: "#fb923c" },
  { name: "Upper Primary", value: 527, c: "#fbbf24" },
];

const activity = [
  { type: "Admission", txt: "12 new admissions confirmed today", t: "Just now" },
  { type: "Fee", txt: "Fee reminder sent to 84 parents", t: "2h ago" },
  { type: "Faculty", txt: "Ms. Sharma marked leave (15 Feb)", t: "5h ago" },
  { type: "Result", txt: "Mid-term results published for VIII A", t: "Yesterday" },
  { type: "Event", txt: "Sports day registration opened", t: "Yesterday" },
];

const students = [
  { id: "IPHS-074", name: "Aarav Sharma", cls: "VII A", attendance: "94%", fees: "Paid" },
  { id: "IPHS-091", name: "Diya Patel", cls: "VIII B", attendance: "88%", fees: "Due" },
  { id: "IPHS-118", name: "Reyansh Kumar", cls: "VI A", attendance: "92%", fees: "Paid" },
  { id: "IPHS-132", name: "Anika Verma", cls: "VII B", attendance: "97%", fees: "Paid" },
  { id: "IPHS-156", name: "Vihaan Singh", cls: "V A", attendance: "85%", fees: "Due" },
];

export default function AdminDashboard() {
  const { user } = useAuth();
  return (
    <div data-testid="admin-dashboard" className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-orange-500/30 bg-orange-500/10 text-[11px] uppercase tracking-widest text-orange-600">
            <Shield size={12} /> Admin Control
          </div>
          <h1 className="font-display text-3xl lg:text-4xl font-semibold mt-3">
            School at a glance.
          </h1>
          <p className="text-sm text-stone-600 mt-1">{user.designation} · Real-time campus overview</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="px-3 py-2 rounded-lg border border-stone-300 text-xs text-stone-700 hover:border-orange-500/40 hover:bg-orange-500/5 transition inline-flex items-center gap-1.5">
            <Filter size={13} /> This term
          </button>
          <button className="px-4 py-2 rounded-lg bg-orange-500 text-stone-900 text-sm font-semibold hover:shadow-[0_0_20px_rgba(249,115,22,0.4)] transition inline-flex items-center gap-1.5">
            Export <ArrowUpRight size={14} />
          </button>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Students" value="1,527" sub="Active enrolment" trend={5} Icon={GraduationCap} color="orange" />
        <StatCard label="Faculty" value="82" sub="Across 6 depts" trend={2} Icon={Users} color="teal" delay={0.05} />
        <StatCard label="Fee Collection" value="₹ 84.2L" sub="This quarter" trend={12} Icon={Banknote} color="purple" delay={0.1} />
        <StatCard label="Avg. Attendance" value="91.4%" sub="School-wide" trend={1} Icon={TrendingUp} color="pink" delay={0.15} />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <PanelCard
          title="Enrolment Growth"
          subtitle="Monthly student count"
          className="lg:col-span-2"
        >
          <div className="h-72 -mx-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={enroll}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(28,25,23,0.08)" vertical={false} />
                <XAxis dataKey="m" tick={{ fill: "#57534e", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#57534e", fontSize: 11 }} axisLine={false} tickLine={false} domain={[1380, 1540]} />
                <Tooltip contentStyle={{ background: "#ffffff", border: "1px solid rgba(28,25,23,0.12)", borderRadius: 10, color: "#1c1917", boxShadow: "0 8px 24px rgba(0,0,0,0.08)" }} />
                <Line type="monotone" dataKey="s" stroke="#f97316" strokeWidth={2.5} dot={{ fill: "#f97316", r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </PanelCard>

        <PanelCard title="Stage Distribution" subtitle="1527 students">
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={distribution} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80} paddingAngle={4}>
                  {distribution.map((d) => <Cell key={d.name} fill={d.c} stroke="#fff" />)}
                </Pie>
                <Tooltip contentStyle={{ background: "#ffffff", border: "1px solid rgba(28,25,23,0.12)", borderRadius: 10, color: "#1c1917", boxShadow: "0 8px 24px rgba(0,0,0,0.08)" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-1.5 mt-2">
            {distribution.map((d) => (
              <div key={d.name} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full" style={{ background: d.c }} />
                  <span className="text-stone-700">{d.name}</span>
                </span>
                <span className="font-mono-x text-stone-600">{d.value}</span>
              </div>
            ))}
          </div>
        </PanelCard>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <PanelCard
          title="Recent Students"
          subtitle="Most active this week"
          className="lg:col-span-2"
          action={<button className="text-xs text-orange-600 hover:text-orange-600">View all →</button>}
        >
          <div className="overflow-x-auto -mx-2">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-[10px] uppercase tracking-widest text-stone-500">
                  <th className="text-left font-medium px-2 py-2">ID</th>
                  <th className="text-left font-medium px-2 py-2">Name</th>
                  <th className="text-left font-medium px-2 py-2">Class</th>
                  <th className="text-left font-medium px-2 py-2">Attendance</th>
                  <th className="text-left font-medium px-2 py-2">Fees</th>
                </tr>
              </thead>
              <tbody>
                {students.map((s, i) => (
                  <motion.tr
                    key={s.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.04 }}
                    className="border-t border-stone-200/60 hover:bg-white/60 transition"
                  >
                    <td className="px-2 py-3 font-mono-x text-xs text-stone-600">{s.id}</td>
                    <td className="px-2 py-3 font-medium">{s.name}</td>
                    <td className="px-2 py-3 text-stone-700">{s.cls}</td>
                    <td className="px-2 py-3 text-stone-700">{s.attendance}</td>
                    <td className="px-2 py-3">
                      <span className={`text-[10px] uppercase tracking-widest px-2 py-1 rounded-full border ${
                        s.fees === "Paid" ? "border-emerald-400/30 text-emerald-600" : "border-amber-400/30 text-amber-600"
                      }`}>{s.fees}</span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </PanelCard>

        <PanelCard title="Activity Log" subtitle="Live feed">
          <div className="space-y-3 max-h-[380px] overflow-y-auto no-scrollbar">
            {activity.map((a, i) => (
              <div key={i} className="flex gap-3">
                <div className="relative">
                  <div className="h-8 w-8 rounded-lg bg-orange-500/10 grid place-items-center text-orange-600">
                    <Activity size={13} />
                  </div>
                  {i < activity.length - 1 && (
                    <span className="absolute left-1/2 -translate-x-1/2 top-9 w-px h-full bg-white/60" />
                  )}
                </div>
                <div className="pb-3 min-w-0">
                  <div className="text-[10px] uppercase tracking-widest text-orange-600">{a.type}</div>
                  <div className="text-sm text-stone-800 mt-0.5">{a.txt}</div>
                  <div className="text-[10px] text-stone-500 mt-0.5">{a.t}</div>
                </div>
              </div>
            ))}
          </div>
        </PanelCard>
      </div>
    </div>
  );
}
