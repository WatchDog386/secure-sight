import { useAuth } from "@/lib/auth-context";
import { useNavigate, useLocation } from "react-router-dom";
import { Shield, LogOut, Bell, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const roleBadgeMap = {
  admin: "Administrator",
  analyst: "Security Analyst",
  user: "User",
};

interface NavItem {
  label: string;
  path: string;
}

const roleNavItems: Record<string, NavItem[]> = {
  admin: [
    { label: "Overview", path: "/dashboard" },
    { label: "Users", path: "/dashboard/users" },
    { label: "Intrusions", path: "/dashboard/intrusions" },
    { label: "Vulnerabilities", path: "/dashboard/vulnerabilities" },
    { label: "System", path: "/dashboard/system" },
  ],
  analyst: [
    { label: "Overview", path: "/dashboard" },
    { label: "Monitoring", path: "/dashboard/monitoring" },
    { label: "Alerts", path: "/dashboard/alerts" },
    { label: "Reports", path: "/dashboard/reports" },
  ],
  user: [
    { label: "Overview", path: "/dashboard" },
    { label: "My Activity", path: "/dashboard/activity" },
    { label: "Devices", path: "/dashboard/devices" },
  ],
};

const DashboardHeader = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  if (!user) return null;

  const navItems = roleNavItems[user.role] || [];

  return (
    <header className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Shield className="w-7 h-7 text-primary" />
          <div>
            <h1 className="font-display text-lg font-bold text-foreground leading-tight">SecNet Dashboard</h1>
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">{user.name}</span>
              <Badge variant="outline" className="text-[10px] border-primary/30 text-primary px-1.5 py-0">
                {roleBadgeMap[user.role]}
              </Badge>
            </div>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`px-3 py-1.5 rounded-md text-sm font-body transition-colors ${
                location.pathname === item.path
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="relative text-muted-foreground hover:text-foreground">
            <Bell className="w-5 h-5" />
            <span className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-destructive rounded-full border-2 border-card" />
          </Button>
          <Button variant="ghost" size="sm" onClick={handleLogout} className="text-muted-foreground hover:text-foreground gap-2">
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Logout</span>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-muted-foreground"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            className="md:hidden border-t border-border bg-card px-4 py-2"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
          >
            {navItems.map((item) => (
              <button
                key={item.path}
                onClick={() => { navigate(item.path); setMobileOpen(false); }}
                className={`block w-full text-left px-3 py-2 rounded-md text-sm font-body transition-colors ${
                  location.pathname === item.path
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {item.label}
              </button>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default DashboardHeader;
