import { motion } from "framer-motion";
import { GraduationCap, Users, Zap } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-24">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-primary text-sm font-semibold tracking-wider uppercase">
              About
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-3 mb-6">
              Built for Students, <span className="text-gradient">by Innovation</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              PlaceAI is a GenAI-driven placement intelligence platform designed specifically 
              for engineering students. We combine cutting-edge AI with deep understanding 
              of the campus placement process to give you an unfair advantage.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              From resume optimization to mock interviews, every feature is crafted to help 
              you transition from classroom to career with confidence.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid gap-5"
          >
            {[
              { icon: GraduationCap, title: "Student-Centric", desc: "Designed around real placement processes at top engineering colleges." },
              { icon: Zap, title: "AI-First Approach", desc: "Every analysis and recommendation is powered by state-of-the-art GenAI." },
              { icon: Users, title: "Career-Ready", desc: "Preparing you not just for interviews, but for a successful tech career." },
            ].map((item) => (
              <div
                key={item.title}
                className="glass rounded-xl p-5 flex gap-4 items-start hover:border-primary/30 transition-colors"
              >
                <div className="h-10 w-10 shrink-0 rounded-lg bg-primary/10 flex items-center justify-center">
                  <item.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-display font-semibold mb-1">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
