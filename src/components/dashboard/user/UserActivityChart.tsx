import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { userActivity } from "@/lib/mock-data";
import { Activity } from "lucide-react";

const UserActivityChart = () => (
  <div className="cyber-border rounded-lg p-4 glow-box">
    <div className="flex items-center gap-2 mb-4">
      <Activity className="w-5 h-5 text-primary" />
      <h3 className="font-display text-sm font-semibold text-foreground uppercase tracking-wider">My Activity (This Week)</h3>
    </div>
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={userActivity}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(200,30%,18%)" />
          <XAxis dataKey="date" stroke="hsl(210,20%,55%)" fontSize={10} fontFamily="JetBrains Mono" />
          <YAxis stroke="hsl(210,20%,55%)" fontSize={10} fontFamily="JetBrains Mono" />
          <Tooltip
            contentStyle={{ background: "hsl(220,20%,10%)", border: "1px solid hsl(200,30%,18%)", borderRadius: 8, fontFamily: "JetBrains Mono", fontSize: 11 }}
          />
          <Legend wrapperStyle={{ fontFamily: "Rajdhani", fontSize: 11 }} />
          <Bar dataKey="logins" fill="hsl(180,100%,50%)" radius={[4, 4, 0, 0]} barSize={14} name="Logins" />
          <Bar dataKey="requests" fill="hsl(160,100%,40%)" radius={[4, 4, 0, 0]} barSize={14} name="Requests" />
          <Bar dataKey="alerts" fill="hsl(40,95%,55%)" radius={[4, 4, 0, 0]} barSize={14} name="Alerts" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  </div>
);

export default UserActivityChart;
