import { motion } from "framer-motion";
import { Brain, TrendingUp, AlertCircle, CheckCircle2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const analysisData = {
  overallReadiness: 65,
  strengths: [
    { skill: "Problem Solving", score: 85 },
    { skill: "Communication", score: 78 },
    { skill: "Team Collaboration", score: 72 },
  ],
  gaps: [
    { skill: "Data Structures", score: 45 },
    { skill: "System Design", score: 38 },
    { skill: "Advanced Algorithms", score: 42 },
  ],
  recommendations: [
    "Focus on DSA fundamentals - Practice 2-3 problems daily",
    "Study system design patterns - LLD/HLD concepts",
    "Build 2-3 portfolio projects showcasing full-stack skills",
    "Participate in tech discussions and group projects",
  ],
};

export default function PlacementAnalysis() {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <Brain className="h-8 w-8 text-info" />
          Placement Analysis
        </h1>
        <p className="text-muted-foreground mt-1">
          Identify your strengths and areas for improvement
        </p>
      </motion.div>

      {/* Overall Readiness */}
      <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
        <Card className="p-8 glass border-border/50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground">Overall Placement Readiness</p>
              <div className="text-5xl font-bold mt-2">{analysisData.overallReadiness}%</div>
            </div>
            <div className="relative h-40 w-40">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="4" className="text-secondary" />
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeDasharray={`${2.827 * analysisData.overallReadiness} 282.7`}
                  className="text-primary transition-all"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center text-2xl font-bold">{analysisData.overallReadiness}%</div>
            </div>
          </div>
          <div className="mt-6 p-4 bg-info/10 border border-info/20 rounded-lg flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-info flex-shrink-0 mt-0.5" />
            <p className="text-sm">You're on track! Focus on the identified gaps to reach 80%+ readiness.</p>
          </div>
        </Card>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Strengths */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card className="p-6 glass border-border/50">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-success" /> Your Strengths
            </h2>
            <div className="space-y-4">
              {analysisData.strengths.map((item, idx) => (
                <div key={idx}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-sm">{item.skill}</span>
                    <span className="text-sm font-semibold text-success">{item.score}%</span>
                  </div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-success to-emerald-500" style={{ width: `${item.score}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Areas to Improve */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card className="p-6 glass border-border/50">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-warning" /> Areas to Improve
            </h2>
            <div className="space-y-4">
              {analysisData.gaps.map((item, idx) => (
                <div key={idx}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-sm">{item.skill}</span>
                    <span className="text-sm font-semibold text-warning">{item.score}%</span>
                  </div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-warning to-orange-500" style={{ width: `${item.score}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Recommendations */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <Card className="p-6 glass border-border/50">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" /> Personalized Recommendations
          </h2>
          <div className="space-y-3">
            {analysisData.recommendations.map((rec, idx) => (
              <div key={idx} className="flex items-start gap-3 p-3 bg-secondary/50 rounded-lg">
                <span className="text-primary font-semibold flex-shrink-0 w-6 text-center">{idx + 1}</span>
                <span className="text-sm">{rec}</span>
              </div>
            ))}
          </div>
          <Button className="mt-6 w-full gap-2 bg-gradient-primary">
            <TrendingUp className="h-4 w-4" /> View Personalized Roadmap
          </Button>
        </Card>
      </motion.div>
    </div>
  );
}
