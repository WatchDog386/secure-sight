import { intrusionEvents } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Eye, FileText, Clock } from "lucide-react";
import { motion } from "framer-motion";

const severityIcon: Record<string, string> = {
  critical: "🔴",
  high: "🟠",
  medium: "🟡",
  low: "🟢",
};

const AnalystMonitoringPanel = () => {
  const activeEvents = intrusionEvents.filter((e) => e.status === "active" || e.status === "investigating");

  return (
    <div className="cyber-border rounded-lg p-5 glow-box">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <Eye className="w-5 h-5 text-primary" />
          <h3 className="font-display text-sm font-semibold text-foreground uppercase tracking-wider">Live Monitoring</h3>
          <span className="w-2 h-2 rounded-full bg-success animate-pulse-glow" />
        </div>
        <Badge variant="outline" className="text-[10px] border-destructive/30 text-destructive">
          {activeEvents.length} Active Threats
        </Badge>
      </div>

      <div className="space-y-3">
        {intrusionEvents.map((event, i) => (
          <motion.div
            key={event.id}
            className={`p-3 rounded-lg border transition-all ${
              event.status === "active"
                ? "border-destructive/30 bg-destructive/5"
                : event.status === "investigating"
                ? "border-warning/30 bg-warning/5"
                : "border-border bg-muted/10"
            }`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm">{severityIcon[event.severity]}</span>
                  <span className="text-sm font-medium text-card-foreground">{event.type}</span>
                  <Badge variant="outline" className={`text-[10px] ${
                    event.status === "active" ? "border-destructive/30 text-destructive" :
                    event.status === "mitigated" ? "border-success/30 text-success" :
                    "border-warning/30 text-warning"
                  }`}>
                    {event.status}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground mt-1">{event.details}</p>
                <div className="flex items-center gap-3 mt-2 text-[10px] font-mono text-muted-foreground">
                  <span>Source: {event.source}</span>
                  <span className="flex items-center gap-0.5"><Clock className="w-3 h-3" /> {event.timestamp}</span>
                </div>
              </div>
            </div>
            {(event.status === "active" || event.status === "investigating") && (
              <div className="flex gap-2 mt-3 pt-2 border-t border-border/50">
                <Button size="sm" className="text-[10px] h-6 bg-primary text-primary-foreground hover:bg-primary/90">Investigate</Button>
                <Button size="sm" variant="outline" className="text-[10px] h-6 border-border">
                  <FileText className="w-3 h-3 mr-1" /> Report
                </Button>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default AnalystMonitoringPanel;
