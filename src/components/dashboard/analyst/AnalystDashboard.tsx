import { motion } from "framer-motion";
import { Eye, AlertTriangle, Activity, Shield } from "lucide-react";
import StatsGrid from "@/components/dashboard/shared/StatsGrid";
import TrafficChart from "@/components/dashboard/shared/TrafficChart";
import AlertsList from "@/components/dashboard/shared/AlertsList";
import SecurityScoreWidget from "@/components/dashboard/shared/SecurityScoreWidget";
import NetworkLogsTable from "@/components/dashboard/shared/NetworkLogsTable";
import AnalystMonitoringPanel from "@/components/dashboard/analyst/AnalystMonitoringPanel";
import AnalystThreatAnalysis from "@/components/dashboard/analyst/AnalystThreatAnalysis";
import AnalystVulnerabilityReport from "@/components/dashboard/analyst/AnalystVulnerabilityReport";

const analystStats = [
  { label: "Active Monitors", value: "12", icon: Eye, color: "text-primary", trend: "All healthy", trendUp: true },
  { label: "Open Alerts", value: "8", icon: AlertTriangle, color: "text-warning", trend: "3 critical", trendUp: false },
  { label: "Traffic Volume", value: "2.4 TB", icon: Activity, color: "text-primary", trend: "15% increase", trendUp: true },
  { label: "Threats Blocked", value: "156", icon: Shield, color: "text-success", trend: "Today", trendUp: true },
];

interface AnalystDashboardProps {
  subPage?: string;
}

const AnalystDashboard = ({ subPage }: AnalystDashboardProps) => {
  const renderContent = () => {
    switch (subPage) {
      case "monitoring":
        return (
          <>
            <AnalystMonitoringPanel />
            <NetworkLogsTable />
          </>
        );
      case "alerts":
        return <AlertsList />;
      case "reports":
        return (
          <>
            <AnalystVulnerabilityReport />
            <AnalystThreatAnalysis />
          </>
        );
      default:
        return (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2"><TrafficChart /></div>
              <SecurityScoreWidget />
            </div>
            <AnalystMonitoringPanel />
            <AnalystThreatAnalysis />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <AlertsList limit={5} />
              <AnalystVulnerabilityReport />
            </div>
            <NetworkLogsTable />
          </>
        );
    }
  };

  return (
    <motion.div className="space-y-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
      <StatsGrid stats={analystStats} />
      {renderContent()}
    </motion.div>
  );
};

export default AnalystDashboard;
