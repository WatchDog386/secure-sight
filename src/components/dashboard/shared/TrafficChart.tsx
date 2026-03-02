import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { trafficData } from "@/lib/mock-data";

const TrafficChart = () => (
  <div className="cyber-border rounded-lg p-4 glow-box">
    <h3 className="font-display text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">Network Traffic Overview</h3>
    <div className="h-72">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={trafficData}>
          <defs>
            <linearGradient id="inGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(180,100%,50%)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(180,100%,50%)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="outGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(160,100%,40%)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(160,100%,40%)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="threatGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(0,80%,55%)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(0,80%,55%)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(200,30%,18%)" />
          <XAxis dataKey="time" stroke="hsl(210,20%,55%)" fontSize={10} fontFamily="JetBrains Mono" />
          <YAxis stroke="hsl(210,20%,55%)" fontSize={10} fontFamily="JetBrains Mono" />
          <Tooltip
            contentStyle={{ background: "hsl(220,20%,10%)", border: "1px solid hsl(200,30%,18%)", borderRadius: 8, fontFamily: "JetBrains Mono", fontSize: 11 }}
            labelStyle={{ color: "hsl(180,100%,50%)" }}
          />
          <Legend wrapperStyle={{ fontFamily: "Rajdhani", fontSize: 12 }} />
          <Area type="monotone" dataKey="inbound" stroke="hsl(180,100%,50%)" fill="url(#inGrad)" strokeWidth={2} name="Inbound" />
          <Area type="monotone" dataKey="outbound" stroke="hsl(160,100%,40%)" fill="url(#outGrad)" strokeWidth={2} name="Outbound" />
          <Area type="monotone" dataKey="threats" stroke="hsl(0,80%,55%)" fill="url(#threatGrad)" strokeWidth={2} name="Threats" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  </div>
);

export default TrafficChart;
