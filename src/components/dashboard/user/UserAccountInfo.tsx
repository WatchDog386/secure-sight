import { useAuth } from "@/lib/auth-context";
import { Shield, Mail, Building, Clock, Key, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const UserAccountInfo = () => {
  const { user } = useAuth();
  if (!user) return null;

  const accountDetails = [
    { icon: Mail, label: "Email", value: user.email },
    { icon: Building, label: "Department", value: "Engineering" },
    { icon: Clock, label: "Last Login", value: "2026-03-02 10:30" },
    { icon: Key, label: "MFA Status", value: "Enabled" },
    { icon: Shield, label: "Access Level", value: "Standard" },
  ];

  return (
    <div className="cyber-border rounded-lg p-5 glow-box">
      <div className="flex items-center justify-between mb-5">
        <h3 className="font-display text-sm font-semibold text-foreground uppercase tracking-wider">Account Information</h3>
        <Badge variant="outline" className="text-[10px] border-success/30 text-success gap-1">
          <CheckCircle className="w-3 h-3" /> Verified
        </Badge>
      </div>

      <div className="flex items-center gap-4 mb-5 p-3 rounded-lg bg-muted/20 border border-border/50">
        <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
          <span className="text-lg font-display font-bold text-primary">{user.name.charAt(0)}</span>
        </div>
        <div>
          <p className="text-sm font-medium text-card-foreground">{user.name}</p>
          <p className="text-xs text-muted-foreground">Standard User Account</p>
        </div>
      </div>

      <div className="space-y-3">
        {accountDetails.map((detail) => (
          <div key={detail.label} className="flex items-center gap-3 py-2 border-b border-border/30 last:border-0">
            <detail.icon className="w-4 h-4 text-muted-foreground flex-shrink-0" />
            <span className="text-xs text-muted-foreground font-mono w-24">{detail.label}</span>
            <span className="text-sm text-card-foreground">{detail.value}</span>
          </div>
        ))}
      </div>

      <div className="flex gap-2 mt-5">
        <Button size="sm" variant="outline" className="text-xs h-8 border-border flex-1">Change Password</Button>
        <Button size="sm" variant="outline" className="text-xs h-8 border-border flex-1">Edit Profile</Button>
      </div>
    </div>
  );
};

export default UserAccountInfo;
