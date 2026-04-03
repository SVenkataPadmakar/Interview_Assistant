import { motion } from "framer-motion";
import { Route as RouteIcon, CheckCircle2, Circle, Target } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const roadmapPhases = [
  {
    id: 1,
    phase: "Foundation",
    duration: "Week 1-2",
    status: "completed",
    tasks: [
      { task: "Review DSA fundamentals", completed: true },
      { task: "Study coding paradigms", completed: true },
      { task: "Practice basic array problems", completed: true },
    ],
  },
  {
    id: 2,
    phase: "Core Skills",
    duration: "Week 3-4",
    status: "in-progress",
    tasks: [
      { task: "Solve 20+ DSA problems", completed: true },
      { task: "Learn system design basics", completed: false },
      { task: "Build 1 mini project", completed: false },
    ],
  },
  {
    id: 3,
    phase: "Advanced Topics",
    duration: "Week 5-6",
    status: "pending",
    tasks: [
      { task: "Study advanced algorithms", completed: false },
      { task: "Learn DBMS concepts", completed: false },
      { task: "Practice LLD/HLD design", completed: false },
    ],
  },
  {
    id: 4,
    phase: "Mock Interviews",
    duration: "Week 7-8",
    status: "pending",
    tasks: [
      { task: "5 technical mock interviews", completed: false },
      { task: "5 behavioral mock interviews", completed: false },
      { task: "Interview with top companies", completed: false },
    ],
  },
];

export default function PersonalizedRoadmap() {
  const completionPercentage = (
    (roadmapPhases.flatMap(p => p.tasks).filter(t => t.completed).length / 
     roadmapPhases.flatMap(p => p.tasks).length) * 100
  ).toFixed(0);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <RouteIcon className="h-8 w-8 text-info" />
          Personalized Roadmap
        </h1>
        <p className="text-muted-foreground mt-1">
          Your customized 8-week placement preparation journey
        </p>
      </motion.div>

      {/* Overall Progress */}
      <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
        <Card className="p-6 glass border-border/50">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-muted-foreground">Overall Progress</p>
              <p className="text-3xl font-bold mt-2">{completionPercentage}%</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-primary">{roadmapPhases.filter(p => p.status === 'completed').length}/{roadmapPhases.length}</p>
              <p className="text-muted-foreground text-sm">Phases Completed</p>
            </div>
          </div>
          <div className="h-3 bg-secondary rounded-full overflow-hidden">
            <div className="h-full bg-gradient-primary transition-all" style={{ width: `${completionPercentage}%` }} />
          </div>
        </Card>
      </motion.div>

      {/* Roadmap Timeline */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <div className="space-y-6">
          {roadmapPhases.map((phase, idx) => (
            <div key={phase.id} className="relative">
              {/* Timeline connector */}
              {idx !== roadmapPhases.length - 1 && (
                <div className={`absolute left-6 top-20 w-0.5 h-32 ${
                  phase.status === 'completed' ? 'bg-success' : phase.status === 'in-progress' ? 'bg-primary' : 'bg-secondary'
                }`} />
              )}

              <div className="flex gap-4">
                {/* Timeline dot */}
                <div className="flex flex-col items-center pt-1">
                  {phase.status === 'completed' ? (
                    <CheckCircle2 className="h-12 w-12 text-success flex-shrink-0" />
                  ) : phase.status === 'in-progress' ? (
                    <div className="h-12 w-12 rounded-full border-4 border-primary bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <div className="h-4 w-4 rounded-full bg-primary" />
                    </div>
                  ) : (
                    <Circle className="h-12 w-12 text-muted-foreground flex-shrink-0" />
                  )}
                </div>

                {/* Phase content */}
                <Card className="flex-1 p-6 glass border-border/50">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold">{phase.phase}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{phase.duration}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      phase.status === 'completed' ? 'bg-success/20 text-success' :
                      phase.status === 'in-progress' ? 'bg-primary/20 text-primary' :
                      'bg-muted text-muted-foreground'
                    }`}>
                      {phase.status.charAt(0).toUpperCase() + phase.status.slice(1)}
                    </span>
                  </div>

                  <div className="space-y-2">
                    {phase.tasks.map((item, i) => (
                      <div key={i} className="flex items-center gap-3 p-2 rounded-lg hover:bg-secondary/30 transition-colors">
                        <input
                          type="checkbox"
                          checked={item.completed}
                          readOnly
                          className="w-5 h-5 rounded accent-primary cursor-pointer"
                        />
                        <span className={`text-sm ${item.completed ? 'line-through text-muted-foreground' : ''}`}>
                          {item.task}
                        </span>
                      </div>
                    ))}
                  </div>

                  {phase.status === 'in-progress' && (
                    <Button variant="outline" size="sm" className="mt-4 gap-2">
                      <Target className="h-4 w-4" /> Continue Learning
                    </Button>
                  )}
                </Card>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Resources */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <Card className="p-6 glass border-border/50">
          <h2 className="font-semibold mb-4">Recommended Resources</h2>
          <div className="space-y-3">
            <div className="p-3 bg-secondary/50 rounded-lg">
              <p className="text-sm font-medium">LeetCode</p>
              <p className="text-xs text-muted-foreground mt-1">Practice 20+ problems from the "DSA Crash Course" list</p>
            </div>
            <div className="p-3 bg-secondary/50 rounded-lg">
              <p className="text-sm font-medium">System Design Primer</p>
              <p className="text-xs text-muted-foreground mt-1">Study fundamental system design patterns</p>
            </div>
            <div className="p-3 bg-secondary/50 rounded-lg">
              <p className="text-sm font-medium">Project Building</p>
              <p className="text-xs text-muted-foreground mt-1">Create a full-stack project showcasing your skills</p>
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
