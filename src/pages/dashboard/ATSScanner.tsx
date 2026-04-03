import { motion } from "framer-motion";
import { Shield, AlertCircle, CheckCircle2, Upload, TrendingUp, File } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useState, useRef } from "react";
import { useToast } from "@/hooks/use-toast";

type ScanIssue = {
  type: "warning" | "success";
  text: string;
  icon: typeof AlertCircle | typeof CheckCircle2;
};

type ScanResult = {
  score: number;
  grade: "A" | "B" | "C" | "D";
  issues: ScanIssue[];
  suggestions: string[];
};

const LINK_ONLY_REGEX = /^https?:\/\//i;

export default function ATSScanner() {
  const [resumeText, setResumeText] = useState("");
  const [fileName, setFileName] = useState("");
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const sanitizeExtractedText = (raw: string) => {
    return raw
      .replace(/[^\x09\x0A\x0D\x20-\x7E]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  };

  const extractPdfText = async (file: File) => {
    const pdfjs = await import("pdfjs-dist");
    pdfjs.GlobalWorkerOptions.workerSrc = new URL(
      "pdfjs-dist/build/pdf.worker.min.mjs",
      import.meta.url,
    ).toString();

    const data = await file.arrayBuffer();
    const pdf = await pdfjs.getDocument({ data }).promise;

    const pages: string[] = [];
    for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
      const page = await pdf.getPage(pageNumber);
      const textContent = await page.getTextContent();
      const pageText = textContent.items
        .map((item: any) => ("str" in item ? item.str : ""))
        .join(" ");
      pages.push(pageText);
    }

    return sanitizeExtractedText(pages.join(" "));
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setScanResult(null);
    setFileName(file.name);

    try {
      let content = "";

      if (file.type === "application/pdf" || /\.pdf$/i.test(file.name)) {
        content = await extractPdfText(file);
      } else if (file.type.includes("text") || /\.(txt|md|rtf)$/i.test(file.name)) {
        content = sanitizeExtractedText(await file.text());
      } else if (/\.(doc|docx)$/i.test(file.name)) {
        setResumeText("");
        toast({
          title: "DOC/DOCX not supported yet",
          description: "Please copy-paste your resume text or upload a PDF/TXT file.",
          variant: "destructive",
        });
        return;
      } else {
        setResumeText("");
        toast({
          title: "Unsupported format",
          description: "Use PDF or TXT file, or paste resume text directly.",
          variant: "destructive",
        });
        return;
      }

      if (content.length < 120) {
        setResumeText("");
        toast({
          title: "Could not read enough resume text",
          description: "Please upload a clearer PDF/TXT file or paste resume text manually.",
          variant: "destructive",
        });
        return;
      }

      setResumeText(content);
      toast({
        title: "Resume loaded",
        description: `${file.name} is ready for scanning.`,
      });
    } catch {
      setResumeText("");
      toast({
        title: "Upload failed",
        description: "Could not extract text from this file. Try another PDF/TXT or paste text directly.",
        variant: "destructive",
      });
    }
  };

  const performScan = () => {
    const normalized = resumeText.trim();
    if (!normalized) return;

    if (LINK_ONLY_REGEX.test(normalized)) {
      toast({
        title: "Link detected",
        description: "Paste the resume content instead of a URL. The scanner analyzes text, not web links.",
        variant: "destructive",
      });
      return;
    }

    if (normalized.length < 120) {
      toast({
        title: "Not enough content",
        description: "Please provide more resume text to get an accurate ATS score.",
        variant: "destructive",
      });
      return;
    }
    
    setIsScanning(true);
    setTimeout(() => {
      const keywords = normalized.toLowerCase();
      const hasJobTitle = /intern|engineer|developer|analyst|manager|specialist|sde|software/.test(keywords);
      const hasSkills = /python|java|javascript|typescript|react|node|sql|aws|azure|docker|kubernetes|html|css/.test(keywords);
      const hasExperience = /years|experience|project|managed|led|developed|built|implemented|improved/.test(keywords);
      const hasEducation = /education|degree|university|college|bachelor|master|btech|cgpa|gpa/.test(keywords);
      const hasSections = /summary|experience|projects|education|skills/.test(keywords);
      
      const score = Math.min(
        100,
        (hasJobTitle ? 20 : 0) +
          (hasSkills ? 30 : 0) +
          (hasExperience ? 25 : 0) +
          (hasEducation ? 20 : 0) +
          (hasSections ? 5 : 0)
      );

      const issues: ScanIssue[] = [];
      if (!hasJobTitle) issues.push({ type: "warning", text: "Add clear job titles and roles", icon: AlertCircle });
      if (!hasSkills) issues.push({ type: "warning", text: "Include technical skills section", icon: AlertCircle });
      if (!hasExperience) issues.push({ type: "warning", text: "Quantify achievements and impact", icon: AlertCircle });
      if (!hasEducation) issues.push({ type: "warning", text: "Include education details", icon: AlertCircle });
      if (!hasSections) issues.push({ type: "warning", text: "Use standard sections like Summary, Experience, Education, Skills", icon: AlertCircle });
      if (hasJobTitle) issues.push({ type: "success", text: "Clear job titles present", icon: CheckCircle2 });
      if (hasSkills) issues.push({ type: "success", text: "Technical skills included", icon: CheckCircle2 });
      if (hasExperience) issues.push({ type: "success", text: "Experience quantified", icon: CheckCircle2 });
      if (hasEducation) issues.push({ type: "success", text: "Education section present", icon: CheckCircle2 });

      setScanResult({
        score,
        grade: score >= 80 ? "A" : score >= 70 ? "B" : score >= 60 ? "C" : "D",
        issues,
        suggestions: [
          "Use standard section headings: Summary, Experience, Education, Skills",
          "Avoid tables, graphics, and unusual formatting",
          "Use standard fonts and single-column layout",
          "Include keywords from job descriptions",
          "Use action verbs to start bullet points",
          "Quantify achievements with numbers and metrics",
        ],
      });
      setIsScanning(false);
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <Shield className="h-8 w-8 text-success" />
          ATS Resume Scanner
        </h1>
        <p className="text-muted-foreground mt-1">
          Check your resume's compatibility with Applicant Tracking Systems
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Input */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-2">
          <Card className="p-6 glass border-border/50">
            <label className="block font-semibold mb-3">Paste Your Resume or Upload File</label>
            
            {/* File Upload Input */}
            <input
              ref={fileInputRef}
              type="file"
              accept=".txt,.pdf,.docx,.doc"
              onChange={handleFileUpload}
              className="hidden"
            />
            
            {/* Upload Area */}
            <div className="mb-4 p-4 border-2 border-dashed border-primary/30 rounded-lg hover:border-primary/60 transition-colors cursor-pointer"
              onClick={() => fileInputRef.current?.click()}
            >
              <div className="flex flex-col items-center justify-center py-6 text-center">
                <File className="h-12 w-12 text-primary/50 mb-3" />
                <p className="font-semibold text-muted-foreground mb-1">
                  {fileName ? `📄 ${fileName}` : "Click to upload or drag & drop"}
                </p>
                <p className="text-xs text-muted-foreground">
                  {fileName ? "Loaded successfully" : "Supported: TXT, PDF, DOCX"}
                </p>
              </div>
            </div>

            <Textarea
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              placeholder="Or paste your resume text here..."
              className="min-h-48 resize-none"
            />
            <div className="flex gap-3 mt-4">
              <Button onClick={performScan} disabled={!resumeText.trim() || isScanning} className="gap-2 bg-gradient-primary">
                <Shield className="h-4 w-4" /> {isScanning ? "Scanning..." : "Scan Resume"}
              </Button>
              <Button 
                onClick={() => fileInputRef.current?.click()} 
                variant="outline" 
                className="gap-2"
              >
                <Upload className="h-4 w-4" /> Upload File
              </Button>
            </div>
          </Card>
        </motion.div>

        {/* Score Display */}
        {scanResult && (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="lg:col-span-1">
            <Card className="p-6 glass border-border/50 text-center">
              {fileName && (
                <div className="mb-4 p-3 bg-primary/10 rounded-lg border border-primary/20">
                  <p className="text-xs text-primary font-semibold">📄 {fileName}</p>
                </div>
              )}
              <div className="text-4xl font-bold text-primary mb-2">{scanResult.score}</div>
              <div className="text-5xl font-bold text-gradient mb-4">{scanResult.grade}</div>
              <p className="text-sm text-muted-foreground">ATS Compatibility Score</p>
              <div className="w-full bg-secondary rounded-full h-2 mt-4 overflow-hidden">
                <div className="bg-gradient-primary h-full transition-all" style={{ width: `${scanResult.score}%` }} />
              </div>
            </Card>
          </motion.div>
        )}
      </div>

      {/* Results */}
      {scanResult && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          {/* Issues & Wins */}
          <Card className="p-6 glass border-border/50">
            <h2 className="font-semibold mb-4">Scan Results</h2>
            <div className="space-y-3">
              {scanResult.issues.map((issue: any, idx: number) => (
                <div key={idx} className="flex items-start gap-3 p-3 rounded-lg bg-secondary/50">
                  <issue.icon className={`h-5 w-5 flex-shrink-0 mt-0.5 ${issue.type === "success" ? "text-success" : "text-warning"}`} />
                  <span className="text-sm">{issue.text}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Suggestions */}
          <Card className="p-6 glass border-border/50">
            <h2 className="font-semibold mb-4 flex items-center gap-2">
              <TrendingUp className="h-5 w-5" /> Improvement Tips
            </h2>
            <ul className="space-y-2">
              {scanResult.suggestions.map((suggestion: string, idx: number) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-muted-foreground">
                  <span className="text-primary font-semibold flex-shrink-0">•</span>
                  {suggestion}
                </li>
              ))}
            </ul>
          </Card>
        </motion.div>
      )}

      {/* Initial State */}
      {!scanResult && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
          <Card className="p-12 glass border-border/50 text-center">
            <Shield className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
            <p className="text-muted-foreground">Paste your resume above to get started with ATS compatibility check</p>
          </Card>
        </motion.div>
      )}
    </div>
  );
}
