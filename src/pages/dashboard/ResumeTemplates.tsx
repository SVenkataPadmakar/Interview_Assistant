import { motion } from "framer-motion";
import { FileText, Copy, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const templates = [
  {
    id: 1,
    name: "Classic Professional",
    description: "Clean and traditional format, perfect for corporate roles",
    preview: "John Doe\njohn@example.com | (555) 000-0000\n\nPROFESSIONAL SUMMARY\n[Your summary]\n\nEXPERIENCE\n[Your experience]",
  },
  {
    id: 2,
    name: "Modern Tech",
    description: "Contemporary design optimized for tech companies",
    preview: "John Doe\njohn@example.com | (555) 000-0000 | linkedin.com/in/johndoe\n\nABOUT\n[Your summary]\n\nEXPERIENCE\n[Your experience]",
  },
  {
    id: 3,
    name: "Minimalist",
    description: "Simple and focused, ATS-friendly format",
    preview: "JOHN DOE\njohn@example.com • (555) 000-0000\n\nSUMMARY\n[Your summary]\n\nEXPERIENCE\n[Your experience]",
  },
  {
    id: 4,
    name: "Project-Focused",
    description: "Highlights projects and achievements prominently",
    preview: "John Doe | Software Engineer\njohn@example.com\n\nKEY PROJECTS\n[Your projects]\n\nEXPERIENCE\n[Your experience]",
  },
  {
    id: 5,
    name: "Skills-First",
    description: "Emphasizes technical skills and expertise",
    preview: "John Doe\njohn@example.com | (555) 000-0000\n\nTECHNICAL SKILLS\n[List skills]\n\nEXPERIENCE\n[Your experience]",
  },
  {
    id: 6,
    name: "Academic",
    description: "Perfect for recent graduates and academic backgrounds",
    preview: "John Doe\njohn@example.com | (555) 000-0000\n\nEDUCATION\nB.Tech in Computer Science\n\nEXPERIENCE\n[Your experience]",
  },
];

export default function ResumeTemplates() {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <FileText className="h-8 w-8 text-primary" />
          Resume Templates
        </h1>
        <p className="text-muted-foreground mt-1">
          Choose from professionally designed templates to get started
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {templates.map((template, idx) => (
          <motion.div
            key={template.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <Card className="glass border-border/50 overflow-hidden hover:border-primary/30 transition-colors group">
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="font-semibold text-lg">{template.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{template.description}</p>
                </div>

                <div className="p-3 bg-secondary/50 rounded-lg text-xs font-mono text-muted-foreground line-clamp-5 whitespace-pre-wrap">
                  {template.preview}
                </div>

                <div className="flex gap-2 pt-2">
                  <Button size="sm" variant="outline" className="flex-1 gap-2">
                    <Eye className="h-4 w-4" /> Preview
                  </Button>
                  <Button size="sm" className="flex-1 gap-2 bg-gradient-primary">
                    <Copy className="h-4 w-4" /> Use
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
