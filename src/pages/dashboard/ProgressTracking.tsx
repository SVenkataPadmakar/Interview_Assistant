import { motion } from "framer-motion";
import { BarChart3, TrendingUp, Calendar, Target } from "lucide-react";
import { Card } from "@/components/ui/card";

const progressData = [
  { week: "Week 1", score: 45, interviews: 0, problems: 5 },
  { week: "Week 2", score: 52, interviews: 1, problems: 12 },
  { week: "Week 3", score: 58, interviews: 1, problems: 18 },
  { week: "Week 4", score: 65, interviews: 2, problems: 25 },
];

const statsCards = [
  { label: "Mock Interviews", value: "4", icon: "Mic", change: "+2 this week" },
  { label: "Questions Practiced", value: "48", icon: "BookOpen", change: "+12 this week" },
  { label: "Current Score", value: "65%", icon: "Target", change: "+20% total" },
  { label: "Consistency", value: "95%", icon: "Flame", change: "Last 7 days" },
];

export default function ProgressTracking() {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <BarChart3 className="h-8 w-8 text-accent" />
          Progress Tracking
        </h1>
        <p className="text-muted-foreground mt-1">
          Monitor your improvement over time
        </p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statsCards.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <Card className="p-6 glass border-border/50 space-y-3">
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <p className="text-3xl font-bold">{stat.value}</p>
              <p className="text-xs text-primary font-semibold flex items-center gap-1">
                <TrendingUp className="h-3 w-3" /> {stat.change}
              </p>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Chart */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <Card className="p-6 glass border-border/50">
          <h2 className="font-semibold mb-6">Readiness Score Trend</h2>
          <div className="space-y-6">
            {progressData.map((data, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{data.week}</span>
                  <span className="text-sm font-bold text-primary">{data.score}%</span>
                </div>
                <div className="h-8 bg-secondary rounded-lg overflow-hidden relative">
                  <div 
                    className="h-full bg-gradient-primary rounded-lg flex items-center justify-end pr-3 transition-all"
                    style={{ width: `${data.score}%` }}
                  >
                    {data.score > 20 && <span className="text-xs font-semibold text-primary-foreground">{data.score}%</span>}
                  </div>
                </div>
                <div className="flex gap-4 text-xs text-muted-foreground">
                  <span>📝 {data.problems} problems</span>
                  <span>🎤 {data.interviews} interviews</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* Activity Timeline */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <Card className="p-6 glass border-border/50">
          <h2 className="font-semibold mb-4 flex items-center gap-2">
            <Calendar className="h-5 w-5" /> Recent Activity
          </h2>
          <div className="space-y-3">
            {[
              { date: "Today", activity: "Completed mock interview", icon: "🎤" },
              { date: "Yesterday", activity: "Practiced 5 coding problems", icon: "💻" },
              { date: "2 days ago", activity: "Analyzed placement readiness", icon: "📊" },
              { date: "3 days ago", activity: "Built resume profile", icon: "📋" },
              { date: "4 days ago", activity: "Started mock interview series", icon: "🎤" },
            ].map((item, idx) => (
              <div key={idx} className="flex items-start gap-4 p-3 rounded-lg hover:bg-secondary/30 transition-colors">
                <span className="text-2xl flex-shrink-0">{item.icon}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">{item.activity}</p>
                  <p className="text-xs text-muted-foreground">{item.date}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* Goals */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
        <Card className="p-6 glass border-border/50">
          <h2 className="font-semibold mb-4 flex items-center gap-2">
            <Target className="h-5 w-5" /> Your Goals
          </h2>
          <div className="space-y-3">
            {[
              { goal: "Reach 80% readiness score", current: "65%", target: "80%" },
              { goal: "Complete 100 coding problems", current: "48", target: "100" },
              { goal: "Do 10 mock interviews", current: "4", target: "10" },
            ].map((item, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{item.goal}</span>
                  <span className="text-xs text-muted-foreground">{item.current} / {item.target}</span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-success rounded-full transition-all"
                    style={{ width: `${(parseInt(item.current.replace(/\D/g, '')) || 0) / parseInt(item.target.replace(/\D/g, '')) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
