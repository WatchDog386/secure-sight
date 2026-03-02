import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Shield, UserCog, Search, User } from "lucide-react";
import { useAuth, UserRole } from "@/lib/auth-context";

const roles: { role: UserRole; label: string; desc: string; icon: typeof Shield }[] = [
  { role: "admin", label: "Administrator", desc: "Full system control, user management, and configuration", icon: UserCog },
  { role: "analyst", label: "Security Analyst", desc: "Monitoring, alerts, vulnerability reports, and analysis", icon: Search },
  { role: "user", label: "Normal User", desc: "Personal activity overview and basic alert notifications", icon: User },
];

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = (role: UserRole) => {
    login(role);
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-background grid-bg flex items-center justify-center p-4">
      <motion.div
        className="w-full max-w-lg"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="text-center mb-10">
          <Shield className="w-12 h-12 text-primary mx-auto mb-4 glow-text" />
          <h1 className="text-3xl font-display font-bold text-foreground mb-2">SecNet Access</h1>
          <p className="text-muted-foreground">Select your role to access the monitoring system</p>
        </div>

        <div className="space-y-4">
          {roles.map((r, i) => (
            <motion.button
              key={r.role}
              onClick={() => handleLogin(r.role)}
              className="w-full cyber-border rounded-lg p-5 flex items-center gap-4 text-left group hover:scale-[1.02] transition-all duration-300 cursor-pointer"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + i * 0.15 }}
              whileHover={{ x: 8 }}
            >
              <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                <r.icon className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="font-display font-semibold text-foreground">{r.label}</h3>
                <p className="text-sm text-muted-foreground">{r.desc}</p>
              </div>
              <div className="w-2 h-2 rounded-full bg-success animate-pulse-glow" />
            </motion.button>
          ))}
        </div>

        <p className="text-center text-xs text-muted-foreground mt-8 font-mono">
          Demo mode — No credentials required
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
