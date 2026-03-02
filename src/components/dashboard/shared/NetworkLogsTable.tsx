import { networkLogs } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";

const NetworkLogsTable = ({ limit }: { limit?: number }) => {
  const [statusFilter, setStatusFilter] = useState("all");

  const filtered = networkLogs
    .filter((l) => statusFilter === "all" || l.status === statusFilter)
    .slice(0, limit || networkLogs.length);

  return (
    <div className="cyber-border rounded-lg p-4 glow-box overflow-x-auto">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display text-sm font-semibold text-foreground uppercase tracking-wider">Network Logs</h3>
        <div className="flex items-center gap-1">
          {["all", "allowed", "blocked", "flagged"].map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase transition-colors ${
                statusFilter === s ? "bg-primary/20 text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-muted-foreground font-mono text-xs uppercase tracking-wider">
            <th className="pb-3 pr-3">Time</th>
            <th className="pb-3 pr-3">Source</th>
            <th className="pb-3 pr-3 hidden sm:table-cell">Dest</th>
            <th className="pb-3 pr-3 hidden md:table-cell">Protocol</th>
            <th className="pb-3 pr-3 hidden lg:table-cell">Bytes</th>
            <th className="pb-3">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {filtered.map((l) => (
            <tr key={l.id} className="hover:bg-muted/30 transition-colors">
              <td className="py-2 pr-3 font-mono text-xs text-muted-foreground">{l.timestamp.split(" ")[1]}</td>
              <td className="py-2 pr-3 font-mono text-xs text-card-foreground">{l.source}</td>
              <td className="py-2 pr-3 font-mono text-xs text-muted-foreground hidden sm:table-cell">{l.dest}</td>
              <td className="py-2 pr-3 hidden md:table-cell">
                <Badge variant="outline" className="text-[10px] border-primary/30 text-primary">{l.protocol}</Badge>
              </td>
              <td className="py-2 pr-3 font-mono text-xs text-muted-foreground hidden lg:table-cell">{l.bytes.toLocaleString()}</td>
              <td className="py-2">
                <Badge variant="outline" className={`text-[10px] ${
                  l.status === "allowed" ? "border-success/30 text-success" :
                  l.status === "blocked" ? "border-destructive/30 text-destructive" :
                  "border-warning/30 text-warning"
                }`}>
                  {l.status}
                </Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default NetworkLogsTable;
