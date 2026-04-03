import { motion } from "framer-motion";
import { Construction } from "lucide-react";

export default function PlaceholderPage({ title }: { title: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center min-h-[60vh] text-center"
    >
      <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
        <Construction className="h-8 w-8 text-primary" />
      </div>
      <h1 className="font-display text-2xl font-bold mb-2">{title}</h1>
      <p className="text-muted-foreground max-w-md">
        This feature is coming soon. We're building something amazing with GenAI to help you ace your placements.
      </p>
    </motion.div>
  );
}
