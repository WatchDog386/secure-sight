import { motion } from "framer-motion";
import { User, Bell, Activity, Shield } from "lucide-react";
import StatsGrid from "@/components/dashboard/shared/StatsGrid";
import AlertsList from "@/components/dashboard/shared/AlertsList";
import SecurityScoreWidget from "@/components/dashboard/shared/SecurityScoreWidget";
import UserActivityChart from "@/components/dashboard/user/UserActivityChart";
import UserDevicesList from "@/components/dashboard/user/UserDevicesList";
import UserAccountInfo from "@/components/dashboard/user/UserAccountInfo";
import NetworkLogsTable from "@/components/dashboard/shared/NetworkLogsTable";

const userStats = [
  { label: "My Alerts", value: "2", icon: Bell, color: "text-warning" },
  { label: "Sessions Today", value: "3", icon: User, color: "text-primary" },
  { label: "Requests Made", value: "142", icon: Activity, color: "text-primary" },
  { label: "Security Level", value: "Good", icon: Shield, color: "text-success" },
];

interface UserDashboardProps {
  subPage?: string;
}

const UserDashboard = ({ subPage }: UserDashboardProps) => {
  const renderContent = () => {
    switch (subPage) {
      case "activity":
        return (
          <>
            <UserActivityChart />
            <NetworkLogsTable limit={6} />
          </>
        );
      case "devices":
        return (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <UserDevicesList />
            <UserAccountInfo />
          </div>
        );
      default:
        return (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <UserActivityChart />
              <SecurityScoreWidget />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <AlertsList limit={4} />
              <UserDevicesList />
            </div>
            <UserAccountInfo />
          </>
        );
    }
  };

  return (
    <motion.div className="space-y-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
      <StatsGrid stats={userStats} />
      {renderContent()}
    </motion.div>
  );
};

export default UserDashboard;
