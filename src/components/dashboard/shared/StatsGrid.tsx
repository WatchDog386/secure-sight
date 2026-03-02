import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string;
  icon: LucideIcon;
  color: string;
  trend?: string;
  trendUp?: boolean;
}

const StatCard = ({ label, value, icon: Icon, color, trend, trendUp }: StatCardProps) => (
  <div className="cyber-border rounded-lg p-4 glow-box">
    <div className="flex items-center justify-between mb-2">
      <Icon className={`w-5 h-5 ${color}`} />
      <span className={`text-2xl font-display font-bold ${color}`}>{value}</span>
    </div>
    <p className="text-xs text-muted-foreground font-mono uppercase tracking-wider">{label}</p>
    {trend && (
      <p className={`text-xs mt-1 font-mono ${trendUp ? "text-success" : "text-destructive"}`}>
        {trendUp ? "↑" : "↓"} {trend}
      </p>
    )}
  </div>
);

interface StatsGridProps {
  stats: StatCardProps[];
}

const StatsGrid = ({ stats }: StatsGridProps) => (
  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
    {stats.map((s, i) => (
      <motion.div
        key={s.label}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: i * 0.1 }}
      >
        <StatCard {...s} />
      </motion.div>
    ))}
  </div>
);

export default StatsGrid;
