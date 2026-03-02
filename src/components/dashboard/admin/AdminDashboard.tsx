import { motion } from "framer-motion";
import { Shield, AlertTriangle, Activity, Bug, Users, Server, Globe } from "lucide-react";
import StatsGrid from "@/components/dashboard/shared/StatsGrid";
import TrafficChart from "@/components/dashboard/shared/TrafficChart";
import AlertsList from "@/components/dashboard/shared/AlertsList";
import SecurityScoreWidget from "@/components/dashboard/shared/SecurityScoreWidget";
import AdminUserManagement from "@/components/dashboard/admin/AdminUserManagement";
import AdminIntrusionLogs from "@/components/dashboard/admin/AdminIntrusionLogs";
import AdminVulnerabilityScans from "@/components/dashboard/admin/AdminVulnerabilityScans";
import AdminSystemConfig from "@/components/dashboard/admin/AdminSystemConfig";
import NetworkLogsTable from "@/components/dashboard/shared/NetworkLogsTable";

const adminStats = [
  { label: "Active Threats", value: "3", icon: AlertTriangle, color: "text-destructive", trend: "12% from yesterday", trendUp: false },
  { label: "Packets Analyzed", value: "1.2M", icon: Activity, color: "text-primary", trend: "8% increase", trendUp: true },
  { label: "Vulnerabilities", value: "7", icon: Bug, color: "text-warning", trend: "2 new found", trendUp: false },
  { label: "Systems Protected", value: "48", icon: Shield, color: "text-success", trend: "All online", trendUp: true },
];

interface AdminDashboardProps {
  subPage?: string;
}

const AdminDashboard = ({ subPage }: AdminDashboardProps) => {
  const renderContent = () => {
    switch (subPage) {
      case "users":
        return <AdminUserManagement />;
      case "intrusions":
        return <AdminIntrusionLogs />;
      case "vulnerabilities":
        return <AdminVulnerabilityScans />;
      case "system":
        return <AdminSystemConfig />;
      default:
        return (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2"><TrafficChart /></div>
              <SecurityScoreWidget />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2"><AdminIntrusionLogs /></div>
              <AlertsList limit={5} />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <AdminVulnerabilityScans />
              <AdminSystemConfig />
            </div>
            <AdminUserManagement />
            <NetworkLogsTable />
          </>
        );
    }
  };

  return (
    <motion.div className="space-y-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
      <StatsGrid stats={adminStats} />
      {renderContent()}
    </motion.div>
  );
};

export default AdminDashboard;
