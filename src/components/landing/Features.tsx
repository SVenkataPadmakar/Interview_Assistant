import { motion } from "framer-motion";
import {
  FileText, Brain, Target, BarChart3, Route, Shield,
  Mic, Sparkles, ClipboardCheck
} from "lucide-react";

const features = [
  {
    icon: FileText,
    title: "AI Resume Builder",
    desc: "Generate ATS-friendly resumes with AI-crafted summaries, bullet points, and role-specific content.",
  },
  {
    icon: Shield,
    title: "ATS Scanner & Scoring",
    desc: "Scan your resume against job descriptions. Get keyword matches, formatting tips, and improvement suggestions.",
  },
  {
    icon: Brain,
    title: "Placement Readiness",
    desc: "Analyze your skills, projects, and experience to get a comprehensive readiness score.",
  },
  {
    icon: Target,
    title: "Company-Specific Questions",
    desc: "Generate interview questions tailored to specific companies and roles using GenAI.",
  },
  {
    icon: Mic,
    title: "Mock Interview Simulator",
    desc: "Practice with AI-generated questions and receive detailed feedback on your answers.",
  },
  {
    icon: ClipboardCheck,
    title: "Answer Optimization",
    desc: "Get AI-powered suggestions to strengthen and polish your interview responses.",
  },
  {
    icon: Route,
    title: "Personalized Roadmap",
    desc: "Receive a custom preparation plan based on your skill gaps and target companies.",
  },
  {
    icon: BarChart3,
    title: "Progress Dashboard",
    desc: "Track your improvement over time with visual analytics and performance insights.",
  },
  {
    icon: Sparkles,
    title: "Skill Gap Analysis",
    desc: "Identify exactly what skills you need to develop for your dream placement.",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function Features() {
  return (
    <section id="features" className="py-24 relative">
      <div className="absolute inset-0 bg-glow pointer-events-none opacity-50" />
      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-wider uppercase">
            Features
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 mb-4">
            Everything You Need to{" "}
            <span className="text-gradient">Get Placed</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            A comprehensive AI-powered toolkit designed specifically for CSE
            students preparing for campus placements.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {features.map((f) => (
            <motion.div
              key={f.title}
              variants={item}
              className="group glass rounded-xl p-6 hover:border-primary/30 transition-all duration-300"
              whileHover={{ y: -4 }}
            >
              <div className="h-11 w-11 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <f.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-display font-semibold text-lg mb-2">{f.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
