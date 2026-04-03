import { motion } from "framer-motion";
import { FileText, Shield, Brain, Mic, Route, BarChart3, Target, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const quickActions = [
  { icon: FileText, title: "Build Resume", desc: "Create an ATS-optimized resume", to: "/dashboard/resume-builder", color: "text-primary" },
  { icon: Shield, title: "Scan Resume", desc: "Get your ATS compatibility score", to: "/dashboard/ats-scanner", color: "text-success" },
  { icon: Mic, title: "Mock Interview", desc: "Practice company-specific Q&A", to: "/dashboard/interview", color: "text-accent" },
  { icon: Brain, title: "Analyze Skills", desc: "Identify your strengths & gaps", to: "/dashboard/analysis", color: "text-warning" },
  { icon: Route, title: "View Roadmap", desc: "Your personalized prep plan", to: "/dashboard/roadmap", color: "text-info" },
  { icon: BarChart3, title: "Track Progress", desc: "See how you're improving", to: "/dashboard/progress", color: "text-primary" },
];

const stats = [
  { label: "Resume Score", value: "—", icon: FileText },
  { label: "ATS Score", value: "—", icon: Shield },
  { label: "Interviews Done", value: "0", icon: Mic },
  { label: "Readiness", value: "—", icon: Target },
];

export default function DashboardHome() {
  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl sm:text-3xl font-bold flex items-center gap-2">
          <Sparkles className="h-7 w-7 text-primary" />
          Welcome to PlaceAI
        </h1>
        <p className="text-muted-foreground mt-1">
          Your AI-powered placement preparation hub. Start by building your resume.
        </p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="glass rounded-xl p-5"
          >
            <s.icon className="h-5 w-5 text-primary mb-2" />
            <p className="text-2xl font-bold font-display">{s.value}</p>
            <p className="text-xs text-muted-foreground">{s.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="font-display font-semibold text-lg mb-4">Quick Actions</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {quickActions.map((a, i) => (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.06 }}
            >
              <Link
                to={a.to}
                className="block glass rounded-xl p-5 hover:border-primary/30 transition-all group"
              >
                <a.icon className={`h-8 w-8 ${a.color} mb-3 group-hover:scale-110 transition-transform`} />
                <h3 className="font-display font-semibold">{a.title}</h3>
                <p className="text-muted-foreground text-sm">{a.desc}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
