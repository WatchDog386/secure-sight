import { systemConfig } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Settings, RefreshCw, Power, Server } from "lucide-react";
import { motion } from "framer-motion";

const AdminSystemConfig = () => (
  <div className="cyber-border rounded-lg p-5 glow-box">
    <div className="flex items-center justify-between mb-5">
      <div className="flex items-center gap-2">
        <Settings className="w-5 h-5 text-primary" />
        <h3 className="font-display text-sm font-semibold text-foreground uppercase tracking-wider">System Configuration</h3>
      </div>
      <Button size="sm" variant="outline" className="text-xs h-7 border-border gap-1">
        <RefreshCw className="w-3 h-3" /> Refresh
      </Button>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {systemConfig.map((config, i) => (
        <motion.div
          key={config.id}
          className="p-3 rounded-lg bg-muted/20 border border-border/50 hover:bg-muted/30 transition-colors group"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.08 }}
        >
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-2 mb-2">
              <Server className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm font-medium text-card-foreground">{config.name}</span>
            </div>
            <Badge variant="outline" className={`text-[9px] ${
              config.status === "active" ? "border-success/30 text-success" :
              config.status === "warning" ? "border-warning/30 text-warning" :
              "border-destructive/30 text-destructive"
            }`}>
              {config.status}
            </Badge>
          </div>
          <p className="text-xs text-primary font-mono mb-1">{config.value}</p>
          <p className="text-[10px] text-muted-foreground font-mono">Updated: {config.lastUpdated}</p>
          <div className="flex gap-1.5 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button size="sm" variant="outline" className="text-[10px] h-6 px-2 border-border">Configure</Button>
            <Button size="sm" variant="outline" className="text-[10px] h-6 px-2 border-border">
              <Power className="w-3 h-3" />
            </Button>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
);

export default AdminSystemConfig;
