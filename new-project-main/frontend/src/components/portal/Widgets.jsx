import { motion } from "framer-motion";

export const StatCard = ({ label, value, sub, trend, Icon, color = "orange", delay = 0 }) => {
  const colors = {
    orange: "from-orange-500/25 to-orange-500/0 text-orange-600",
    teal: "from-teal-400/25 to-teal-400/0 text-teal-300",
    purple: "from-purple-400/25 to-purple-400/0 text-purple-600",
    pink: "from-pink-400/25 to-pink-400/0 text-pink-600",
    blue: "from-sky-400/25 to-sky-400/0 text-sky-600",
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ y: -3 }}
      className="relative glass rounded-2xl p-5 overflow-hidden"
    >
      <div className={`absolute -top-12 -right-12 w-40 h-40 rounded-full bg-gradient-to-br ${colors[color]} blur-2xl opacity-70`} />
      <div className="relative flex items-start justify-between">
        <div>
          <div className="text-[11px] uppercase tracking-widest text-stone-600">{label}</div>
          <div className="font-display text-3xl font-semibold mt-2">{value}</div>
          {sub && <div className="text-xs text-stone-500 mt-1">{sub}</div>}
        </div>
        {Icon && (
          <div className={`h-10 w-10 rounded-xl grid place-items-center bg-white/60 border border-stone-200 ${colors[color].split(" ").pop()}`}>
            <Icon size={18} />
          </div>
        )}
      </div>
      {trend !== undefined && (
        <div className={`text-[11px] mt-3 inline-flex items-center gap-1 ${trend >= 0 ? "text-emerald-600" : "text-red-600"}`}>
          {trend >= 0 ? "▲" : "▼"} {Math.abs(trend)}%
          <span className="text-stone-500">vs last month</span>
        </div>
      )}
    </motion.div>
  );
};

export const PanelCard = ({ title, subtitle, action, children, className = "", testId }) => (
  <div className={`glass rounded-2xl p-5 ${className}`} data-testid={testId}>
    {(title || action) && (
      <div className="flex items-start justify-between gap-3 mb-4">
        <div>
          {title && <h3 className="font-display text-lg font-semibold">{title}</h3>}
          {subtitle && <p className="text-xs text-stone-600 mt-0.5">{subtitle}</p>}
        </div>
        {action}
      </div>
    )}
    {children}
  </div>
);
