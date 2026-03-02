import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";
import { threatDistribution, protocolDistribution } from "@/lib/mock-data";

const AnalystThreatAnalysis = () => (
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
    {/* Threat Distribution Pie */}
    <div className="cyber-border rounded-lg p-4 glow-box">
      <h3 className="font-display text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">Threat Distribution</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={threatDistribution}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={80}
              innerRadius={45}
              strokeWidth={2}
              stroke="hsl(220,20%,8%)"
            >
              {threatDistribution.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{ background: "hsl(220,20%,10%)", border: "1px solid hsl(200,30%,18%)", borderRadius: 8, fontFamily: "JetBrains Mono", fontSize: 11 }}
            />
            <Legend wrapperStyle={{ fontFamily: "Rajdhani", fontSize: 11 }} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>

    {/* Protocol Bar Chart */}
    <div className="cyber-border rounded-lg p-4 glow-box">
      <h3 className="font-display text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">Protocol Analysis</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={protocolDistribution} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(200,30%,18%)" horizontal={false} />
            <XAxis type="number" stroke="hsl(210,20%,55%)" fontSize={10} fontFamily="JetBrains Mono" />
            <YAxis type="category" dataKey="name" stroke="hsl(210,20%,55%)" fontSize={10} fontFamily="JetBrains Mono" width={50} />
            <Tooltip
              contentStyle={{ background: "hsl(220,20%,10%)", border: "1px solid hsl(200,30%,18%)", borderRadius: 8, fontFamily: "JetBrains Mono", fontSize: 11 }}
            />
            <Bar dataKey="value" fill="hsl(180,100%,50%)" radius={[0, 4, 4, 0]} barSize={16} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  </div>
);

export default AnalystThreatAnalysis;
