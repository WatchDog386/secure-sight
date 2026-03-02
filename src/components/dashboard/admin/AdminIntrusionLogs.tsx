import { useState } from "react";
import { intrusionEvents } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp, Shield, AlertTriangle } from "lucide-react";

const severityColor: Record<string, string> = {
  critical: "bg-destructive/20 text-destructive border-destructive/30",
  high: "bg-warning/20 text-warning border-warning/30",
  medium: "bg-primary/20 text-primary border-primary/30",
  low: "bg-success/20 text-success border-success/30",
};

const statusColor: Record<string, string> = {
  active: "border-destructive/30 text-destructive",
  mitigated: "border-success/30 text-success",
  investigating: "border-warning/30 text-warning",
};

const AdminIntrusionLogs = () => {
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [severityFilter, setSeverityFilter] = useState("all");

  const filtered = intrusionEvents.filter(
    (e) => severityFilter === "all" || e.severity === severityFilter
  );

  return (
    <div className="cyber-border rounded-lg p-5 glow-box">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-5 gap-3">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-destructive" />
          <h3 className="font-display text-sm font-semibold text-foreground uppercase tracking-wider">Intrusion Detection Logs</h3>
        </div>
        <div className="flex items-center gap-1">
          {["all", "critical", "high", "medium"].map((s) => (
            <button
              key={s}
              onClick={() => setSeverityFilter(s)}
              className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase transition-colors ${
                severityFilter === s ? "bg-primary/20 text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        {filtered.map((event, i) => (
          <motion.div
            key={event.id}
            className="border border-border rounded-lg overflow-hidden bg-muted/10 hover:bg-muted/20 transition-colors"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <button
              onClick={() => setExpandedId(expandedId === event.id ? null : event.id)}
              className="w-full p-3 flex items-center gap-3 text-left"
            >
              <div className="flex-1 flex flex-wrap items-center gap-2">
                <span className="text-sm font-medium text-card-foreground">{event.type}</span>
                <Badge variant="outline" className={`text-[10px] ${severityColor[event.severity]}`}>
                  {event.severity}
                </Badge>
                <Badge variant="outline" className={`text-[10px] ${statusColor[event.status]}`}>
                  {event.status}
                </Badge>
              </div>
              <span className="text-xs font-mono text-muted-foreground hidden sm:inline">{event.source}</span>
              {expandedId === event.id ? (
                <ChevronUp className="w-4 h-4 text-muted-foreground flex-shrink-0" />
              ) : (
                <ChevronDown className="w-4 h-4 text-muted-foreground flex-shrink-0" />
              )}
            </button>
            <AnimatePresence>
              {expandedId === event.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="border-t border-border"
                >
                  <div className="p-3 space-y-2">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                      <div>
                        <span className="text-muted-foreground font-mono">Source IP</span>
                        <p className="text-card-foreground font-mono mt-0.5">{event.source}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground font-mono">Timestamp</span>
                        <p className="text-card-foreground font-mono mt-0.5">{event.timestamp}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground font-mono">Status</span>
                        <p className="text-card-foreground capitalize mt-0.5">{event.status}</p>
                      </div>
                    </div>
                    <div className="text-xs">
                      <span className="text-muted-foreground font-mono">Details</span>
                      <p className="text-card-foreground mt-0.5">{event.details}</p>
                    </div>
                    <div className="flex gap-2 pt-1">
                      <Button size="sm" className="text-xs h-7 bg-primary text-primary-foreground hover:bg-primary/90">
                        <Shield className="w-3 h-3 mr-1" /> Mitigate
                      </Button>
                      <Button size="sm" variant="outline" className="text-xs h-7 border-border">
                        Block Source
                      </Button>
                      <Button size="sm" variant="outline" className="text-xs h-7 border-border">
                        View Details
                      </Button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default AdminIntrusionLogs;
