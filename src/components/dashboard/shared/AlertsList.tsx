import { useState } from "react";
import { alerts } from "@/lib/mock-data";
import { AlertTriangle, Info, AlertOctagon, Check, Filter } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { motion, AnimatePresence } from "framer-motion";

const iconMap = {
  critical: <AlertOctagon className="w-4 h-4 text-destructive flex-shrink-0" />,
  warning: <AlertTriangle className="w-4 h-4 text-warning flex-shrink-0" />,
  info: <Info className="w-4 h-4 text-primary flex-shrink-0" />,
};

const filterOptions = ["all", "critical", "warning", "info"] as const;

const AlertsList = ({ limit }: { limit?: number }) => {
  const [filter, setFilter] = useState<string>("all");
  const [dismissed, setDismissed] = useState<number[]>([]);

  const filtered = alerts
    .filter((a) => filter === "all" || a.level === filter)
    .filter((a) => !dismissed.includes(a.id))
    .slice(0, limit || alerts.length);

  return (
    <div className="cyber-border rounded-lg p-4 glow-box">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display text-sm font-semibold text-foreground uppercase tracking-wider">Alerts</h3>
        <div className="flex items-center gap-1">
          {filterOptions.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase transition-colors ${
                filter === f ? "bg-primary/20 text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>
      <div className="space-y-2 max-h-80 overflow-y-auto">
        <AnimatePresence>
          {filtered.map((a) => (
            <motion.div
              key={a.id}
              layout
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className={`flex items-start gap-3 p-2.5 rounded-md transition-colors ${
                a.read ? "bg-muted/20" : "bg-muted/40 border-l-2 border-primary/40"
              } hover:bg-muted/50 group`}
            >
              {iconMap[a.level as keyof typeof iconMap]}
              <div className="flex-1 min-w-0">
                <p className="text-sm text-card-foreground leading-tight">{a.message}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-muted-foreground font-mono">{a.time}</span>
                  <Badge variant="outline" className={`text-[9px] px-1 py-0 ${
                    a.level === "critical" ? "border-destructive/30 text-destructive" :
                    a.level === "warning" ? "border-warning/30 text-warning" :
                    "border-primary/30 text-primary"
                  }`}>
                    {a.level}
                  </Badge>
                </div>
              </div>
              <button
                onClick={() => setDismissed([...dismissed, a.id])}
                className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded hover:bg-muted"
                title="Dismiss"
              >
                <Check className="w-3 h-3 text-muted-foreground" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
        {filtered.length === 0 && (
          <p className="text-sm text-muted-foreground text-center py-4 font-mono">No alerts</p>
        )}
      </div>
    </div>
  );
};

export default AlertsList;
