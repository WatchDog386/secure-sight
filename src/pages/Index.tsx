import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Shield, Activity, Lock, Eye, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-cyber.jpg";

const features = [
  { icon: Shield, title: "Threat Detection", desc: "Real-time intrusion detection powered by intelligent analysis" },
  { icon: Activity, title: "Network Monitoring", desc: "24/7 packet inspection and traffic anomaly detection" },
  { icon: Lock, title: "Vulnerability Scans", desc: "Automated scanning with CVE database integration" },
  { icon: Eye, title: "Live Alerts", desc: "Instant notifications for critical security events" },
];

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center">
        {/* Background */}
        <div className="absolute inset-0">
          <img src={heroImage} alt="Cyber security command center" className="w-full h-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
          <div className="absolute inset-0 grid-bg" />
        </div>

        {/* Scan line effect */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute w-full h-32 bg-gradient-to-b from-transparent via-primary/5 to-transparent animate-scan-line" />
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-muted/50 mb-8">
              <span className="w-2 h-2 rounded-full bg-success animate-pulse-glow" />
              <span className="text-sm font-mono text-muted-foreground tracking-wider uppercase">System Online — All Networks Monitored</span>
            </div>
          </motion.div>

          <motion.h1
            className="text-5xl sm:text-7xl lg:text-8xl font-display font-bold tracking-tight mb-6"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-gradient-cyber glow-text">Intelligent</span>
            <br />
            <span className="text-foreground">Network Security</span>
          </motion.h1>

          <motion.p
            className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 font-body"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Advanced threat detection, real-time monitoring, and intelligent vulnerability analysis for enterprise-grade network security.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <Button
              size="lg"
              onClick={() => navigate("/login")}
              className="text-lg px-10 py-6 font-display tracking-wider bg-primary text-primary-foreground hover:bg-primary/90 glow-box transition-all duration-300 hover:scale-105"
            >
              Explore the System
            </Button>
          </motion.div>

          <motion.div
            className="mt-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            <ChevronDown className="w-6 h-6 text-muted-foreground mx-auto animate-float" />
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-4 relative">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              className="cyber-border rounded-lg p-6 group hover:scale-105 transition-transform duration-300"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
            >
              <f.icon className="w-10 h-10 text-primary mb-4 group-hover:drop-shadow-[0_0_8px_hsl(180,100%,50%,0.5)] transition-all" />
              <h3 className="font-display text-lg font-semibold text-foreground mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-4 text-center">
        <p className="text-sm text-muted-foreground font-mono">© 2026 SecNet Intelligence · Intelligent Network Security Monitoring System</p>
      </footer>
    </div>
  );
};

export default Index;
