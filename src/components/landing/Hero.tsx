import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Brain, FileText, Target } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero">
      {/* Glow effect */}
      <div className="absolute inset-0 bg-glow pointer-events-none" />
      
      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(hsl(200,100%,55%) 1px, transparent 1px), linear-gradient(90deg, hsl(200,100%,55%) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="container relative z-10 pt-24 pb-16">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-primary text-sm font-medium mb-8">
              <Brain className="h-4 w-4" />
              AI-Powered Placement Intelligence
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight tracking-tight mb-6"
          >
            Ace Your Placements with{" "}
            <span className="text-gradient">GenAI Intelligence</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
          >
            Analyze your placement readiness, generate ATS-optimized resumes,
            practice company-specific interviews, and get AI-powered feedback —
            all in one platform.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button
              size="lg"
              asChild
              className="bg-gradient-primary text-primary-foreground font-semibold shadow-glow text-base px-8 h-12"
            >
              <Link to="/signup">
                Start Free <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="border-border/60 text-foreground hover:bg-secondary text-base px-8 h-12"
            >
              <a href="#features">See Features</a>
            </Button>
          </motion.div>

          {/* Floating stat cards */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-16 max-w-3xl mx-auto"
          >
            {[
              { icon: FileText, label: "AI Resume Builder", value: "ATS-Optimized" },
              { icon: Target, label: "Mock Interviews", value: "Company-Specific" },
              { icon: Brain, label: "Smart Analysis", value: "Real-Time Feedback" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                className="glass rounded-xl p-4 shadow-card hover:border-primary/30 transition-colors"
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <stat.icon className="h-8 w-8 text-primary mb-2 mx-auto" />
                <p className="text-xs text-muted-foreground">{stat.label}</p>
                <p className="font-display font-semibold text-sm">{stat.value}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
