import { motion } from "framer-motion";
import { Mic, Play, RotateCcw, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useState } from "react";

const questions = [
  {
    id: 1,
    category: "Technical",
    question: "Explain the difference between REST and GraphQL APIs",
    difficulty: "Intermediate",
  },
  {
    id: 2,
    category: "Behavioral",
    question: "Tell me about a time you faced a challenging project deadline",
    difficulty: "Beginner",
  },
  {
    id: 3,
    category: "Technical",
    question: "What is the time complexity of quicksort and why?",
    difficulty: "Intermediate",
  },
  {
    id: 4,
    category: "Behavioral",
    question: "How do you handle conflicts with team members?",
    difficulty: "Beginner",
  },
  {
    id: 5,
    category: "Technical",
    question: "Design a URL shortener system with high traffic",
    difficulty: "Advanced",
  },
];

export default function MockInterview() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [started, setStarted] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [responses, setResponses] = useState<Record<number, boolean>>({});

  const currentQuestion = questions[currentIndex];

  const handleStart = () => setStarted(true);
  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCompleted(true);
    }
  };
  const handlePrevious = () => {
    if (currentIndex > 0) setCurrentIndex(currentIndex - 1);
  };

  const markAnswered = (id: number) => {
    setResponses({ ...responses, [id]: true });
  };

  const correctAnswers = Object.keys(responses).length;
  const totalScore = Math.round((correctAnswers / questions.length) * 100);

  if (completed) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
          <Card className="p-12 glass border-border/50 text-center">
            <CheckCircle2 className="h-20 w-20 text-success mx-auto mb-4" />
            <h1 className="text-3xl font-bold mb-2">Interview Complete!</h1>
            <p className="text-muted-foreground mb-6">Great practice session.</p>
            
            <div className="bg-secondary/50 rounded-xl p-6 mb-6 inline-block">
              <div className="text-5xl font-bold text-primary">{totalScore}%</div>
              <p className="text-sm text-muted-foreground mt-2">Questions Answered</p>
            </div>

            <div className="space-y-3 mt-8">
              <Button onClick={() => {
                setCurrentIndex(0);
                setStarted(false);
                setCompleted(false);
                setResponses({});
              }} className="w-full gap-2 bg-gradient-primary">
                <RotateCcw className="h-4 w-4" /> Try Again
              </Button>
              <Button variant="outline" className="w-full">View Detailed Feedback</Button>
            </div>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <Mic className="h-8 w-8 text-accent" />
          Mock Interview Simulator
        </h1>
        <p className="text-muted-foreground mt-1">
          Practice answering common interview questions
        </p>
      </motion.div>

      {!started ? (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
          <Card className="p-12 glass border-border/50 text-center space-y-6">
            <Mic className="h-20 w-20 text-accent mx-auto opacity-50" />
            <div>
              <h2 className="text-2xl font-bold mb-2">Ready to Practice?</h2>
              <p className="text-muted-foreground">
                You'll be asked {questions.length} questions covering technical and behavioral topics
              </p>
            </div>
            <Button onClick={handleStart} className="gap-2 bg-gradient-primary">
              <Play className="h-4 w-4" /> Start Interview
            </Button>
          </Card>
        </motion.div>
      ) : (
        <>
          {/* Progress */}
          <Card className="p-4 glass border-border/50">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium">Question {currentIndex + 1} of {questions.length}</span>
              <span className="text-xs text-muted-foreground">{Math.round((currentIndex / questions.length) * 100)}% Complete</span>
            </div>
            <div className="h-2 bg-secondary rounded-full overflow-hidden">
              <div className="h-full bg-gradient-primary transition-all" style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }} />
            </div>
          </Card>

          {/* Question */}
          <motion.div key={currentIndex} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Card className="p-8 glass border-border/50 space-y-4">
              <div className="flex gap-3">
                <div className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-semibold">
                  {currentQuestion.category}
                </div>
                <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  currentQuestion.difficulty === "Beginner" ? "bg-success/10 text-success" :
                  currentQuestion.difficulty === "Intermediate" ? "bg-warning/10 text-warning" :
                  "bg-destructive/10 text-destructive"
                }`}>
                  {currentQuestion.difficulty}
                </div>
              </div>

              <h2 className="text-2xl font-bold">{currentQuestion.question}</h2>

              <div className="bg-secondary/50 rounded-xl p-6 border-l-4 border-primary/30 flex items-start gap-4">
                <Mic className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div className="text-sm text-muted-foreground">
                  Take a moment to think, then speak your answer aloud. You can provide as much detail as you'd like.
                </div>
              </div>

              <div className="space-y-3">
                <Button onClick={() => markAnswered(currentQuestion.id)} variant="outline" className="w-full gap-2">
                  <CheckCircle2 className="h-4 w-4" /> Mark as Answered
                </Button>
                <div className="text-xs text-muted-foreground text-center">
                  Typically spend 1-2 minutes on your response
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Navigation */}
          <div className="flex gap-3">
            <Button onClick={handlePrevious} disabled={currentIndex === 0} variant="outline" className="flex-1">
              Previous
            </Button>
            <Button onClick={handleNext} className="flex-1 gap-2 bg-gradient-primary">
              {currentIndex === questions.length - 1 ? "Finish" : "Next"}
            </Button>
          </div>

          {/* Question List */}
          <Card className="p-6 glass border-border/50">
            <h3 className="font-semibold mb-3">Questions</h3>
            <div className="grid grid-cols-5 gap-2">
              {questions.map((q, idx) => (
                <button
                  key={q.id}
                  onClick={() => setCurrentIndex(idx)}
                  className={`p-3 rounded-lg font-semi bold text-sm transition-all ${
                    currentIndex === idx
                      ? "bg-primary text-primary-foreground"
                      : responses[q.id]
                      ? "bg-success/20 text-success hover:bg-success/30"
                      : "bg-secondary hover:bg-secondary/80"
                  }`}
                >
                  {idx + 1}
                </button>
              ))}
            </div>
          </Card>
        </>
      )}
    </div>
  );
}
