import { securityScore } from "@/lib/mock-data";
import { motion } from "framer-motion";

const SecurityScoreWidget = () => {
  const score = securityScore.overall;
  const scoreColor = score >= 80 ? "text-success" : score >= 60 ? "text-warning" : "text-destructive";
  const circumference = 2 * Math.PI * 45;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="cyber-border rounded-lg p-4 glow-box">
      <h3 className="font-display text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">Security Score</h3>
      <div className="flex items-center gap-6">
        <div className="relative w-28 h-28 flex-shrink-0">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="45" fill="none" stroke="hsl(200,30%,18%)" strokeWidth="6" />
            <motion.circle
              cx="50" cy="50" r="45" fill="none"
              stroke={score >= 80 ? "hsl(150,80%,45%)" : score >= 60 ? "hsl(40,95%,55%)" : "hsl(0,80%,55%)"}
              strokeWidth="6" strokeLinecap="round"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: offset }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className={`text-2xl font-display font-bold ${scoreColor}`}>{score}</span>
          </div>
        </div>
        <div className="flex-1 space-y-2">
          {securityScore.categories.map((cat) => (
            <div key={cat.name} className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground w-20 font-mono">{cat.name}</span>
              <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                <motion.div
                  className={`h-full rounded-full ${
                    cat.score >= 80 ? "bg-success" : cat.score >= 60 ? "bg-warning" : "bg-destructive"
                  }`}
                  initial={{ width: 0 }}
                  animate={{ width: `${cat.score}%` }}
                  transition={{ duration: 1, delay: 0.3 }}
                />
              </div>
              <span className="text-xs font-mono text-muted-foreground w-8 text-right">{cat.score}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SecurityScoreWidget;
