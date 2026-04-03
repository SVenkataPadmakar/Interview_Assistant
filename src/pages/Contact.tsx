import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Sparkles, Mail, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export default function Contact() {
  return (
    <div className="min-h-screen bg-gradient-hero relative">
      <div className="absolute inset-0 bg-glow pointer-events-none" />
      <div className="container relative z-10 py-20">
        <Button variant="ghost" asChild className="mb-8">
          <Link to="/"><ArrowLeft className="mr-2 h-4 w-4" /> Back</Link>
        </Button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-lg mx-auto"
        >
          <div className="flex items-center gap-2 font-display text-2xl font-bold mb-8 justify-center">
            <Sparkles className="h-7 w-7 text-primary" />
            <span className="text-gradient">PlaceAI</span>
          </div>

          <div className="glass rounded-2xl p-8 shadow-card">
            <h1 className="font-display text-2xl font-bold text-center mb-2">Get in Touch</h1>
            <p className="text-muted-foreground text-center text-sm mb-8">We'd love to hear from you</p>

            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <Label className="text-sm text-muted-foreground">Name</Label>
                <Input placeholder="Your name" className="bg-secondary border-border/60 h-11" />
              </div>
              <div className="space-y-2">
                <Label className="text-sm text-muted-foreground">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input type="email" placeholder="you@email.com" className="pl-10 bg-secondary border-border/60 h-11" />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-sm text-muted-foreground">Message</Label>
                <Textarea placeholder="How can we help?" className="bg-secondary border-border/60 min-h-[120px]" />
              </div>
              <Button className="w-full bg-gradient-primary text-primary-foreground font-semibold h-11 shadow-glow">
                Send Message
              </Button>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
