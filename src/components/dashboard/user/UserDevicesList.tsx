import { personalDevices } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Monitor, Smartphone, Laptop, HelpCircle, Trash2, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

const deviceIcons: Record<string, typeof Monitor> = {
  "MacBook": Laptop,
  "iPhone": Smartphone,
  "Windows": Monitor,
  "Unknown": HelpCircle,
};

const getDeviceIcon = (name: string) => {
  const key = Object.keys(deviceIcons).find((k) => name.includes(k)) || "Unknown";
  const Icon = deviceIcons[key];
  return <Icon className="w-5 h-5 text-muted-foreground" />;
};

const UserDevicesList = () => (
  <div className="cyber-border rounded-lg p-5 glow-box">
    <div className="flex items-center justify-between mb-5">
      <div className="flex items-center gap-2">
        <Monitor className="w-5 h-5 text-primary" />
        <h3 className="font-display text-sm font-semibold text-foreground uppercase tracking-wider">My Devices</h3>
      </div>
      <Badge variant="outline" className="text-[10px] border-primary/30 text-primary">
        {personalDevices.length} devices
      </Badge>
    </div>

    <div className="space-y-3">
      {personalDevices.map((device, i) => (
        <motion.div
          key={device.id}
          className={`p-3 rounded-lg border transition-colors group ${
            device.status === "current"
              ? "border-primary/30 bg-primary/5"
              : device.status === "suspicious"
              ? "border-destructive/30 bg-destructive/5"
              : "border-border bg-muted/10"
          }`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
        >
          <div className="flex items-center gap-3">
            {getDeviceIcon(device.name)}
            <div className="flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-sm font-medium text-card-foreground">{device.name}</span>
                {device.status === "current" && (
                  <Badge variant="outline" className="text-[9px] border-success/30 text-success px-1 py-0">Current Session</Badge>
                )}
                {device.status === "suspicious" && (
                  <Badge variant="outline" className="text-[9px] border-destructive/30 text-destructive px-1 py-0">Suspicious</Badge>
                )}
                {device.status === "trusted" && (
                  <Badge variant="outline" className="text-[9px] border-primary/30 text-primary px-1 py-0">Trusted</Badge>
                )}
              </div>
              <div className="flex items-center gap-3 text-[10px] font-mono text-muted-foreground mt-0.5">
                <span>IP: {device.ip}</span>
                <span>{device.lastSeen}</span>
              </div>
            </div>
            <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              {device.status === "suspicious" && (
                <Button size="sm" variant="outline" className="text-[10px] h-6 px-2 border-success/30 text-success">
                  <ShieldCheck className="w-3 h-3 mr-1" /> Trust
                </Button>
              )}
              {device.status !== "current" && (
                <button className="p-1 rounded hover:bg-muted transition-colors" title="Remove device">
                  <Trash2 className="w-3.5 h-3.5 text-muted-foreground hover:text-destructive" />
                </button>
              )}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
);

export default UserDevicesList;
