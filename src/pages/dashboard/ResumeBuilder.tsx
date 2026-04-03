import { motion } from "framer-motion";
import { FileText, Plus, Download, Share2, Zap, Loader } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { useState, useEffect } from "react";
import { canvaAPI } from "@/lib/api";

interface ResumeData {
  fullName: string;
  email: string;
  phone: string;
  summary: string;
  experience: Array<{ company: string; position: string; duration: string; description: string }>;
  education: Array<{ school: string; degree: string; field: string; year: string }>;
  skills: string[];
}

const resumeTemplates = {
  techEngineer: {
    fullName: "John Doe",
    email: "john@example.com",
    phone: "+1 (555) 000-0000",
    summary: "Experienced Software Engineer with 5+ years of expertise in full-stack development, cloud architecture, and building scalable systems. Passionate about clean code and innovative solutions.",
    experience: [
      {
        company: "Tech Company Inc",
        position: "Senior Software Engineer",
        duration: "2022 - Present",
        description: "Led development of microservices architecture serving 1M+ users. Mentored team of 5 engineers. Improved system performance by 40%.",
      },
      {
        company: "StartUp XYZ",
        position: "Full Stack Developer",
        duration: "2020 - 2022",
        description: "Built and deployed 3 production applications using React and Node.js. Reduced API response time by 60% through optimization.",
      },
    ],
    education: [
      { school: "State University", degree: "B.Tech", field: "Computer Science", year: "2020" },
      { school: "Online Academy", degree: "Certification", field: "AWS Solutions Architect", year: "2021" },
    ],
    skills: ["JavaScript", "React", "Node.js", "Python", "AWS", "Docker", "Kubernetes", "PostgreSQL", "System Design"],
  },
  dataScientist: {
    fullName: "Jane Smith",
    email: "jane@example.com",
    phone: "+1 (555) 111-1111",
    summary: "Data Scientist with 4+ years of experience in machine learning, data analysis, and business intelligence. Proven track record of delivering data-driven solutions.",
    experience: [
      {
        company: "Analytics Corp",
        position: "Senior Data Scientist",
        duration: "2021 - Present",
        description: "Developed ML models that improved customer retention by 25%. Built data pipelines processing 50GB+ daily data.",
      },
      {
        company: "Finance Solutions",
        position: "Junior Data Analyst",
        duration: "2019 - 2021",
        description: "Created dashboards and reports for executive team. Automated data processes saving 20 hours/week.",
      },
    ],
    education: [
      { school: "Tech Institute", degree: "M.Tech", field: "Data Science", year: "2019" },
      { school: "University", degree: "B.Sc", field: "Mathematics", year: "2017" },
    ],
    skills: ["Python", "SQL", "Machine Learning", "TensorFlow", "Pandas", "Tableau", "Statistics", "Deep Learning", "Apache Spark"],
  },
  productManager: {
    fullName: "Alex Johnson",
    email: "alex@example.com",
    phone: "+1 (555) 222-2222",
    summary: "Product Manager with 6+ years of experience driving product strategy and cross-functional collaboration. Successfully launched 5+ products generating $10M+ revenue.",
    experience: [
      {
        company: "Tech Giant",
        position: "Senior Product Manager",
        duration: "2021 - Present",
        description: "Own $50M revenue product line. Increased user engagement by 45% through data-driven feature prioritization.",
      },
      {
        company: "Growth Startup",
        position: "Product Manager",
        duration: "2018 - 2021",
        description: "Led product roadmap and partnerships. Scaled user base from 10K to 500K in 2 years.",
      },
    ],
    education: [
      { school: "Business School", degree: "MBA", field: "Management", year: "2018" },
      { school: "University", degree: "B.Com", field: "Commerce", year: "2015" },
    ],
    skills: ["Product Strategy", "Data Analysis", "Leadership", "Agile", "Customer Research", "Analytics", "Cross-functional Leadership"],
  },
};

export default function ResumeBuilder() {
  const [resumeData, setResumeData] = useState<ResumeData>({
    fullName: "",
    email: "",
    phone: "",
    summary: "",
    experience: [{ company: "", position: "", duration: "", description: "" }],
    education: [{ school: "", degree: "", field: "", year: "" }],
    skills: [],
  });

  const [skillInput, setSkillInput] = useState("");
  const [showTemplates, setShowTemplates] = useState(false);
  const [canvaTemplates, setCanvaTemplates] = useState<any[]>([]);
  const [loadingCanva, setLoadingCanva] = useState(false);
  const [activeTab, setActiveTab] = useState<"built-in" | "canva">("built-in");

  const fetchCanvaTemplates = async () => {
    setLoadingCanva(true);
    try {
      const templates = await canvaAPI.getTemplates();
      setCanvaTemplates(templates.templates || []);
    } catch (error) {
      console.error("Failed to fetch Canva templates:", error);
    } finally {
      setLoadingCanva(false);
    }
  };

  const useCanvaTemplate = async (templateId: string) => {
    try {
      const design = await canvaAPI.createDesign(templateId);
      // Redirect to Canva editor
      if (design.url) {
        window.open(design.url, "_blank");
      }
    } catch (error) {
      console.error("Failed to create Canva design:", error);
    }
  };

  const applyTemplate = (template: ResumeData) => {
    setResumeData(template);
    setShowTemplates(false);
  };

  const addExperience = () => {
    setResumeData({
      ...resumeData,
      experience: [...resumeData.experience, { company: "", position: "", duration: "", description: "" }],
    });
  };

  const addEducation = () => {
    setResumeData({
      ...resumeData,
      education: [...resumeData.education, { school: "", degree: "", field: "", year: "" }],
    });
  };

  const addSkill = () => {
    if (skillInput.trim()) {
      setResumeData({
        ...resumeData,
        skills: [...resumeData.skills, skillInput.trim()],
      });
      setSkillInput("");
    }
  };

  const removeSkill = (index: number) => {
    setResumeData({
      ...resumeData,
      skills: resumeData.skills.filter((_, i) => i !== index),
    });
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-2">
              <FileText className="h-8 w-8 text-primary" />
              AI Resume Builder
            </h1>
            <p className="text-muted-foreground mt-1">
              Create an ATS-optimized resume with AI-powered suggestions
            </p>
          </div>
          <div className="flex gap-3">
            <Button onClick={() => setShowTemplates(!showTemplates)} variant="outline" className="gap-2">
              <Zap className="h-4 w-4" /> Templates
            </Button>
            <Button variant="outline" className="gap-2">
              <Download className="h-4 w-4" /> Download
            </Button>
            <Button className="gap-2 bg-gradient-primary">
              <Share2 className="h-4 w-4" /> Share
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Templates Section */}
      {showTemplates && (
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
          <Card className="p-6 glass border-border/50">
            <div className="flex gap-4 mb-4 border-b border-border/30">
              <button
                onClick={() => setActiveTab("built-in")}
                className={`pb-2 px-4 font-semibold transition-colors ${
                  activeTab === "built-in"
                    ? "text-primary border-b-2 border-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Built-in Templates
              </button>
              <button
                onClick={() => {
                  setActiveTab("canva");
                  if (canvaTemplates.length === 0) {
                    fetchCanvaTemplates();
                  }
                }}
                className={`pb-2 px-4 font-semibold transition-colors flex items-center gap-2 ${
                  activeTab === "canva"
                    ? "text-primary border-b-2 border-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <span>🎨 Canva Templates</span>
                {loadingCanva && <Loader className="h-4 w-4 animate-spin" />}
              </button>
            </div>

            {/* Built-in Templates */}
            {activeTab === "built-in" && (
              <div className="grid md:grid-cols-3 gap-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  onClick={() => applyTemplate(resumeTemplates.techEngineer)}
                  className="p-4 rounded-lg border-2 border-primary/30 hover:border-primary/60 bg-secondary/30 hover:bg-secondary/50 transition-all text-left"
                >
                  <p className="font-semibold text-primary">💻 Tech Engineer</p>
                  <p className="text-xs text-muted-foreground mt-2">Pre-filled with software engineering experience and skills</p>
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  onClick={() => applyTemplate(resumeTemplates.dataScientist)}
                  className="p-4 rounded-lg border-2 border-info/30 hover:border-info/60 bg-secondary/30 hover:bg-secondary/50 transition-all text-left"
                >
                  <p className="font-semibold text-info">📊 Data Scientist</p>
                  <p className="text-xs text-muted-foreground mt-2">Pre-filled with data science projects and ML skills</p>
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  onClick={() => applyTemplate(resumeTemplates.productManager)}
                  className="p-4 rounded-lg border-2 border-accent/30 hover:border-accent/60 bg-secondary/30 hover:bg-secondary/50 transition-all text-left"
                >
                  <p className="font-semibold text-accent">🎯 Product Manager</p>
                  <p className="text-xs text-muted-foreground mt-2">Pre-filled with product management experience</p>
                </motion.button>
              </div>
            )}

            {/* Canva Templates */}
            {activeTab === "canva" && (
              <div>
                {loadingCanva ? (
                  <div className="flex items-center justify-center py-8">
                    <Loader className="h-8 w-8 animate-spin text-primary" />
                    <span className="ml-2 text-muted-foreground">Loading Canva templates...</span>
                  </div>
                ) : canvaTemplates.length > 0 ? (
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {canvaTemplates.slice(0, 6).map((template: any) => (
                      <motion.div
                        key={template.id}
                        whileHover={{ scale: 1.02 }}
                        className="p-4 rounded-lg border border-primary/20 hover:border-primary/60 bg-secondary/30 hover:bg-secondary/50 transition-all cursor-pointer group"
                        onClick={() => useCanvaTemplate(template.id)}
                      >
                        <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 rounded mb-3 flex items-center justify-center group-hover:from-primary/30 group-hover:to-accent/30 transition-colors">
                          {template.thumbnail_url ? (
                            <img
                              src={template.thumbnail_url}
                              alt={template.title}
                              className="w-full h-full object-cover rounded"
                            />
                          ) : (
                            <FileText className="h-8 w-8 text-primary/50" />
                          )}
                        </div>
                        <p className="font-semibold text-sm line-clamp-2">{template.title || "Resume Template"}</p>
                        <p className="text-xs text-muted-foreground mt-1">By {template.creator?.name || "Canva"}</p>
                        <Button size="sm" className="w-full mt-3 gap-2 bg-gradient-primary">
                          Use Template
                        </Button>
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <p className="mb-2">No Canva templates available</p>
                    <p className="text-xs">Add your Canva API key to backend .env to access templates</p>
                  </div>
                )}
              </div>
            )}
          </Card>
        </motion.div>
      )}

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Editor */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-2 space-y-6"
        >
          {/* Personal Info */}
          <Card className="p-6 glass border-border/50">
            <h2 className="text-lg font-semibold mb-4">Personal Information</h2>
            <div className="space-y-4">
              <div>
                <Label>Full Name</Label>
                <Input
                  value={resumeData.fullName}
                  onChange={(e) => setResumeData({ ...resumeData, fullName: e.target.value })}
                  placeholder="John Doe"
                  className="mt-2"
                />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label>Email</Label>
                  <Input value={resumeData.email} onChange={(e) => setResumeData({ ...resumeData, email: e.target.value })} placeholder="john@example.com" className="mt-2" />
                </div>
                <div>
                  <Label>Phone</Label>
                  <Input value={resumeData.phone} onChange={(e) => setResumeData({ ...resumeData, phone: e.target.value })} placeholder="+1 (555) 000-0000" className="mt-2" />
                </div>
              </div>
              <div>
                <Label>Professional Summary</Label>
                <Textarea value={resumeData.summary} onChange={(e) => setResumeData({ ...resumeData, summary: e.target.value })} placeholder="Brief summary of your professional background..." className="mt-2" rows={3} />
              </div>
            </div>
          </Card>

          {/* Experience */}
          <Card className="p-6 glass border-border/50">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">Experience</h2>
              <Button size="sm" variant="outline" onClick={addExperience} className="gap-2">
                <Plus className="h-4 w-4" /> Add
              </Button>
            </div>
            <div className="space-y-4">
              {resumeData.experience.map((exp, idx) => (
                <div key={idx} className="space-y-3 p-4 border rounded-lg border-border/30">
                  <div className="grid md:grid-cols-2 gap-4">
                    <Input placeholder="Company" value={exp.company} onChange={(e) => {
                      const newExp = [...resumeData.experience];
                      newExp[idx].company = e.target.value;
                      setResumeData({ ...resumeData, experience: newExp });
                    }} />
                    <Input placeholder="Position" value={exp.position} onChange={(e) => {
                      const newExp = [...resumeData.experience];
                      newExp[idx].position = e.target.value;
                      setResumeData({ ...resumeData, experience: newExp });
                    }} />
                  </div>
                  <Input placeholder="Duration (e.g., Jan 2020 - Present)" value={exp.duration} onChange={(e) => {
                    const newExp = [...resumeData.experience];
                    newExp[idx].duration = e.target.value;
                    setResumeData({ ...resumeData, experience: newExp });
                  }} />
                  <Textarea placeholder="Job description and achievements..." value={exp.description} onChange={(e) => {
                    const newExp = [...resumeData.experience];
                    newExp[idx].description = e.target.value;
                    setResumeData({ ...resumeData, experience: newExp });
                  }} rows={3} />
                </div>
              ))}
            </div>
          </Card>

          {/* Education */}
          <Card className="p-6 glass border-border/50">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">Education</h2>
              <Button size="sm" variant="outline" onClick={addEducation} className="gap-2">
                <Plus className="h-4 w-4" /> Add
              </Button>
            </div>
            <div className="space-y-4">
              {resumeData.education.map((edu, idx) => (
                <div key={idx} className="space-y-3 p-4 border rounded-lg border-border/30">
                  <div className="grid md:grid-cols-2 gap-4">
                    <Input placeholder="School/University" value={edu.school} onChange={(e) => {
                      const newEdu = [...resumeData.education];
                      newEdu[idx].school = e.target.value;
                      setResumeData({ ...resumeData, education: newEdu });
                    }} />
                    <Input placeholder="Year" value={edu.year} onChange={(e) => {
                      const newEdu = [...resumeData.education];
                      newEdu[idx].year = e.target.value;
                      setResumeData({ ...resumeData, education: newEdu });
                    }} />
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <Input placeholder="Degree" value={edu.degree} onChange={(e) => {
                      const newEdu = [...resumeData.education];
                      newEdu[idx].degree = e.target.value;
                      setResumeData({ ...resumeData, education: newEdu });
                    }} />
                    <Input placeholder="Field/Major" value={edu.field} onChange={(e) => {
                      const newEdu = [...resumeData.education];
                      newEdu[idx].field = e.target.value;
                      setResumeData({ ...resumeData, education: newEdu });
                    }} />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Skills */}
          <Card className="p-6 glass border-border/50">
            <h2 className="text-lg font-semibold mb-4">Skills</h2>
            <div className="space-y-4">
              <div className="flex gap-2">
                <Input value={skillInput} onChange={(e) => setSkillInput(e.target.value)} placeholder="Enter a skill (e.g., JavaScript, React, Python)" onKeyPress={(e) => e.key === "Enter" && addSkill()} />
                <Button onClick={addSkill} className="gap-2">
                  <Plus className="h-4 w-4" /> Add
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {resumeData.skills.map((skill, idx) => (
                  <button
                    key={idx}
                    onClick={() => removeSkill(idx)}
                    className="px-3 py-1 bg-primary/10 text-primary hover:bg-primary/20 rounded-full text-sm transition-colors"
                  >
                    {skill} ×
                  </button>
                ))}
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Preview */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
          <Card className="p-6 glass border-border/50 sticky top-6">
            <h2 className="font-semibold mb-4">Preview</h2>
            <div className="space-y-4 text-sm">
              {resumeData.fullName && <div className="font-bold text-base">{resumeData.fullName}</div>}
              {resumeData.email && <div className="text-muted-foreground">{resumeData.email}</div>}
              {resumeData.phone && <div className="text-muted-foreground">{resumeData.phone}</div>}
              {resumeData.summary && <div className="text-xs leading-relaxed italic">{resumeData.summary}</div>}
              
              {resumeData.experience.some(e => e.company) && (
                <div>
                  <div className="font-semibold mt-3">Experience</div>
                  {resumeData.experience.map((exp, i) => exp.company && (
                    <div key={i} className="text-xs mt-2">
                      <div className="font-semibold">{exp.position}</div>
                      <div className="text-muted-foreground">{exp.company}</div>
                    </div>
                  ))}
                </div>
              )}

              {resumeData.education.some(e => e.school) && (
                <div>
                  <div className="font-semibold mt-3">Education</div>
                  {resumeData.education.map((edu, i) => edu.school && (
                    <div key={i} className="text-xs mt-2">
                      <div className="font-semibold">{edu.degree}</div>
                      <div className="text-muted-foreground">{edu.school}</div>
                    </div>
                  ))}
                </div>
              )}

              {resumeData.skills.length > 0 && (
                <div>
                  <div className="font-semibold mt-3">Skills</div>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {resumeData.skills.map((skill, i) => (
                      <span key={i} className="text-xs bg-primary/10 px-2 py-1 rounded">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
