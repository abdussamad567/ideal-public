import { useEffect, useState } from "react";
import { NavLink, Outlet, useNavigate, useLocation, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  CalendarCheck2,
  BookOpen,
  FileText,
  Wallet,
  Bell,
  Settings,
  LogOut,
  Search,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Users,
  Shield,
  ClipboardList,
  BarChart3,
  Trophy,
  IdCard,
  Megaphone,
  CalendarDays,
  School,
  Banknote,
  UserCog,
  Library,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { SCHOOL } from "../../data/school";

const NAV = {
  student: [
    { to: "/portal/student", end: true, label: "Dashboard", Ic: LayoutDashboard },
    { to: "/portal/student/attendance", label: "Attendance", Ic: CalendarCheck2 },
    { to: "/portal/student/timetable", label: "Timetable", Ic: CalendarDays },
    { to: "/portal/student/assignments", label: "Assignments", Ic: ClipboardList },
    { to: "/portal/student/results", label: "Results", Ic: Trophy },
    { to: "/portal/student/library", label: "Study Material", Ic: Library },
    { to: "/portal/student/fees", label: "Fees", Ic: Wallet },
    { to: "/portal/student/id-card", label: "Digital ID", Ic: IdCard },
    { to: "/portal/student/announcements", label: "Announcements", Ic: Megaphone },
  ],
  teacher: [
    { to: "/portal/teacher", end: true, label: "Dashboard", Ic: LayoutDashboard },
    { to: "/portal/teacher/attendance", label: "Mark Attendance", Ic: CalendarCheck2 },
    { to: "/portal/teacher/classes", label: "My Classes", Ic: School },
    { to: "/portal/teacher/assignments", label: "Assignments", Ic: ClipboardList },
    { to: "/portal/teacher/notes", label: "Notes & Material", Ic: FileText },
    { to: "/portal/teacher/results", label: "Results", Ic: BarChart3 },
    { to: "/portal/teacher/announcements", label: "Announcements", Ic: Megaphone },
  ],
  admin: [
    { to: "/portal/admin", end: true, label: "Dashboard", Ic: LayoutDashboard },
    { to: "/portal/admin/students", label: "Students", Ic: GraduationCap },
    { to: "/portal/admin/teachers", label: "Teachers", Ic: Users },
    { to: "/portal/admin/admissions", label: "Admissions", Ic: UserCog },
    { to: "/portal/admin/fees", label: "Fees", Ic: Banknote },
    { to: "/portal/admin/analytics", label: "Analytics", Ic: BarChart3 },
    { to: "/portal/admin/events", label: "Events", Ic: CalendarDays },
    { to: "/portal/admin/cms", label: "CMS", Ic: BookOpen },
  ],
};

const ROLE_BADGE = {
  student: { Ic: GraduationCap, label: "Student" },
  teacher: { Ic: Users, label: "Teacher" },
  admin: { Ic: Shield, label: "Admin" },
};

export const DashboardLayout = () => {
  const { user, logout } = useAuth();
  const nav = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  if (!user) return null;
  const links = NAV[user.role] || [];
  const RoleIc = ROLE_BADGE[user.role].Ic;

  const SidebarContent = ({ onLinkClick }) => (
    <>
      <div className="p-4 flex items-center gap-3 border-b border-stone-200/60 h-16">
        <img src={SCHOOL.logo} alt="IPHS" className="h-9 w-9 rounded-full ring-2 ring-orange-500/40 shrink-0" />
        {!collapsed && (
          <div className="leading-tight overflow-hidden">
            <div className="font-display text-sm font-semibold whitespace-nowrap">Ideal Public</div>
            <div className="text-[10px] uppercase tracking-widest text-orange-600">Smart Campus</div>
          </div>
        )}
      </div>

      <nav className="flex-1 p-3 space-y-1 overflow-y-auto no-scrollbar">
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.end}
            onClick={onLinkClick}
            data-testid={`sidebar-${l.label.toLowerCase().replace(/\s/g, "-")}`}
            className={({ isActive }) =>
              `relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition group ${
                isActive
                  ? "bg-orange-500/15 text-orange-600"
                  : "text-stone-600 hover:text-stone-900 hover:bg-white/60"
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.span
                    layoutId="sidebar-indicator"
                    className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-r-full bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.7)]"
                  />
                )}
                <l.Ic size={17} className="shrink-0" />
                {!collapsed && <span className="whitespace-nowrap">{l.label}</span>}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="p-3 border-t border-stone-200/60">
        <button
          onClick={() => setCollapsed((c) => !c)}
          data-testid="sidebar-collapse-toggle"
          className="hidden md:flex w-full items-center gap-2 px-3 py-2 rounded-lg text-stone-600 hover:bg-white/60 text-xs"
        >
          {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
          {!collapsed && "Collapse"}
        </button>
      </div>
    </>
  );

  return (
    <div data-testid="dashboard-layout" className="min-h-screen portal-bg text-stone-900 flex">
      {/* Desktop sidebar */}
      <motion.aside
        animate={{ width: collapsed ? 76 : 248 }}
        transition={{ duration: 0.25 }}
        className="hidden md:flex flex-col border-r border-stone-200/60 bg-white/70 backdrop-blur-xl sticky top-0 h-screen"
      >
        <SidebarContent />
      </motion.aside>

      {/* Mobile sidebar drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="md:hidden fixed inset-0 bg-stone-900/30 backdrop-blur-sm z-40"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: -260 }}
              animate={{ x: 0 }}
              exit={{ x: -260 }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="md:hidden fixed inset-y-0 left-0 z-50 w-64 flex flex-col bg-[#fbf5ea] border-r border-stone-200/60"
              data-testid="mobile-sidebar"
            >
              <SidebarContent onLinkClick={() => setMobileOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="sticky top-0 z-30 h-16 px-4 lg:px-6 border-b border-stone-200/60 bg-white/70 backdrop-blur-xl flex items-center justify-between">
          <div className="flex items-center gap-3 flex-1 max-w-md">
            <button
              onClick={() => setMobileOpen(true)}
              data-testid="topbar-mobile-menu"
              aria-label="Open menu"
              className="md:hidden h-9 w-9 grid place-items-center rounded-lg border border-stone-200 text-stone-700 hover:bg-white/60"
            >
              <Menu size={16} />
            </button>
            <div className="relative flex-1 hidden sm:block">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-500" />
              <input
                data-testid="topbar-search"
                placeholder="Search students, classes, files…"
                className="w-full portal-input rounded-lg pl-9 pr-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button data-testid="topbar-notif" className="relative h-9 w-9 grid place-items-center rounded-lg border border-stone-200 hover:bg-white/60 transition">
              <Bell size={15} className="text-stone-700" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-orange-400" />
            </button>

            <div className="relative">
              <button
                onClick={() => setProfileOpen((v) => !v)}
                data-testid="topbar-profile"
                className="flex items-center gap-2 pl-1 pr-3 py-1 rounded-full border border-stone-200 hover:bg-white/60 transition"
              >
                <div className="h-7 w-7 rounded-full bg-gradient-to-br from-orange-500 to-orange-300 grid place-items-center text-[11px] font-bold text-stone-900">
                  {user.avatar}
                </div>
                <div className="hidden sm:block text-left leading-tight pr-1">
                  <div className="text-xs font-medium">{user.name}</div>
                  <div className="text-[10px] text-stone-600 flex items-center gap-1">
                    <RoleIc size={9} /> {ROLE_BADGE[user.role].label}
                  </div>
                </div>
              </button>
              <AnimatePresence>
                {profileOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    className="absolute right-0 top-12 w-56 glass-strong rounded-xl p-2 z-40"
                    onMouseLeave={() => setProfileOpen(false)}
                  >
                    <div className="px-3 py-2 border-b border-stone-200/60">
                      <div className="text-sm font-medium">{user.name}</div>
                      <div className="text-[11px] text-stone-600">{user.email}</div>
                    </div>
                    <Link to="/" className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm hover:bg-white/60">
                      <School size={14} /> Public Site
                    </Link>
                    <button className="w-full text-left flex items-center gap-2 px-3 py-2 rounded-lg text-sm hover:bg-white/60">
                      <Settings size={14} /> Settings
                    </button>
                    <button
                      onClick={() => { logout(); nav("/login"); }}
                      data-testid="logout-btn"
                      className="w-full text-left flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-red-600 hover:bg-red-50"
                    >
                      <LogOut size={14} /> Sign out
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        <main className="flex-1 p-5 lg:p-8 overflow-x-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};
