import { useAuth } from "@/lib/auth-context";
import { Navigate, useLocation } from "react-router-dom";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import AdminDashboard from "@/components/dashboard/admin/AdminDashboard";
import AnalystDashboard from "@/components/dashboard/analyst/AnalystDashboard";
import UserDashboard from "@/components/dashboard/user/UserDashboard";

const Dashboard = () => {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) return <Navigate to="/login" replace />;

  // Extract sub-page from path: /dashboard/users → "users"
  const pathParts = location.pathname.split("/").filter(Boolean);
  const subPage = pathParts.length > 1 ? pathParts[1] : undefined;

  return (
    <div className="min-h-screen bg-background grid-bg">
      <DashboardHeader />
      <main className="max-w-7xl mx-auto px-4 py-6">
        {user.role === "admin" && <AdminDashboard subPage={subPage} />}
        {user.role === "analyst" && <AnalystDashboard subPage={subPage} />}
        {user.role === "user" && <UserDashboard subPage={subPage} />}
      </main>
    </div>
  );
};

export default Dashboard;
