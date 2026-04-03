import { motion } from "framer-motion";
import { Sparkles, ArrowUp, ArrowDown, AlertCircle, CheckCircle2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const feedbackData = [
  {
    id: 1,
    question: "Tell me about your biggest achievement",
    rating: 8,
    feedback: "Great use of specific metrics! You quantified your impact well, which makes it more compelling.",
    suggestions: [
      "Add more context about the business impact",
      "Mention the tools/technologies you used",
    ],
  },
  {
    id: 2,
    question: "How do you handle pressure?",
    rating: 6,
    feedback: "Good answer, but try to be more specific with examples. Provide concrete situations from your experience.",
    suggestions: [
      "Include a real project example with timeline constraints",
      "Explain how you prioritized tasks",
    ],
  },
  {
    id: 3,
    question: "Why do you want to join our company?",
    rating: 7,
    feedback: "Good research shown. You could strengthen this by mentioning how your skills align with their recent projects.",
    suggestions: [
      "Reference a recent project or milestone of the company",
      "Connect your experience to their product roadmap",
    ],
  },
];

export default function AIFeedback() {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <Sparkles className="h-8 w-8 text-accent" />
          AI Interview Feedback
        </h1>
        <p className="text-muted-foreground mt-1">
          Personalised feedback on your interview responses
        </p>
      </motion.div>

      {/* Overall Score */}
      <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
        <Card className="p-6 glass border-border/50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground">Average Performance Score</p>
              <div className="text-4xl font-bold mt-2">7.0</div>
              <p className="text-sm text-muted-foreground mt-2">Based on {feedbackData.length} responses</p>
            </div>
            <div className="text-5xl font-bold text-gradient">7/10</div>
          </div>
        </Card>
      </motion.div>

      {/* Feedback Items */}
      <div className="space-y-4">
        {feedbackData.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <Card className="p-6 glass border-border/50 space-y-4">
              {/* Question & Rating */}
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="font-semibold">{item.question}</h3>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="flex gap-1">
                      {Array.from({ length: 10 }).map((_, i) => (
                        <div
                          key={i}
                          className={`h-2 w-2 rounded-full ${i < item.rating ? "bg-primary" : "bg-secondary"}`}
                        />
                      ))}
                    </div>
                    <span className="text-sm font-semibold ml-2">{item.rating}/10</span>
                  </div>
                </div>
                {item.rating >= 7 ? (
                  <CheckCircle2 className="h-6 w-6 text-success flex-shrink-0" />
                ) : (
                  <AlertCircle className="h-6 w-6 text-warning flex-shrink-0" />
                )}
              </div>

              {/* Feedback */}
              <div className="p-4 bg-secondary/50 rounded-lg border-l-4 border-primary/30">
                <p className="text-sm">{item.feedback}</p>
              </div>

              {/* Suggestions */}
              <div>
                <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
                  <ArrowUp className="h-4 w-4 text-accent" /> Areas to Improve
                </h4>
                <ul className="space-y-2">
                  {item.suggestions.map((suggestion, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                      <span className="text-accent font-semibold flex-shrink-0">•</span>
                      {suggestion}
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Summary & Next Steps */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <Card className="p-6 glass border-border/50">
          <h2 className="font-semibold mb-4 flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-accent" /> Next Steps
          </h2>
          <ul className="space-y-2 mb-6">
            <li className="flex items-start gap-3">
              <span className="text-accent font-semibold flex-shrink-0">1</span>
              <span className="text-sm">Review the suggestions above and practice refining your answers</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-accent font-semibold flex-shrink-0">2</span>
              <span className="text-sm">Do another mock interview to practice incorporating the feedback</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-accent font-semibold flex-shrink-0">3</span>
              <span className="text-sm">Schedule a mock interview with a mentor for personalized guidance</span>
            </li>
          </ul>
          <Button className="w-full gap-2 bg-gradient-primary">
            <Sparkles className="h-4 w-4" /> Do Another Mock Interview
          </Button>
        </Card>
      </motion.div>
    </div>
  );
}
