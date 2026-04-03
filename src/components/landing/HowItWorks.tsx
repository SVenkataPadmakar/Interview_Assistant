import { motion } from "framer-motion";
import { Upload, Brain, BarChart3, Rocket } from "lucide-react";

const steps = [
  {
    icon: Upload,
    title: "Upload or Build Resume",
    desc: "Upload your existing resume or create one from scratch using our AI-powered builder.",
  },
  {
    icon: Brain,
    title: "AI Analyzes & Scores",
    desc: "Our GenAI engine scans your profile, identifies gaps, and generates a readiness score.",
  },
  {
    icon: BarChart3,
    title: "Practice & Improve",
    desc: "Take company-specific mock interviews, get feedback, and follow your personalized roadmap.",
  },
  {
    icon: Rocket,
    title: "Get Placed",
    desc: "Walk into interviews confident, prepared, and with an ATS-optimized resume in hand.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-secondary/30">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-wider uppercase">
            How It Works
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 mb-4">
            Four Steps to{" "}
            <span className="text-gradient">Placement Success</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-16 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-primary/0 via-primary/40 to-primary/0" />

          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="text-center"
            >
              <div className="relative mx-auto mb-6">
                <div className="h-16 w-16 mx-auto rounded-2xl bg-gradient-primary flex items-center justify-center shadow-glow">
                  <s.icon className="h-7 w-7 text-primary-foreground" />
                </div>
                <span className="absolute -top-2 -right-2 h-7 w-7 rounded-full bg-accent text-accent-foreground text-xs font-bold flex items-center justify-center">
                  {i + 1}
                </span>
              </div>
              <h3 className="font-display font-semibold text-lg mb-2">{s.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
