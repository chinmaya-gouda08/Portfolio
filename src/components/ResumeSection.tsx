import { motion } from "framer-motion";
import { FileText } from "lucide-react";

const resumeViewUrl = "https://drive.google.com/file/d/1L7Q8o68TeABCBwaaKEkg0VUtPpziGMHi/view";
const resumeDownloadUrl = "https://drive.google.com/uc?export=download&id=1L7Q8o68TeABCBwaaKEkg0VUtPpziGMHi";

const ResumeSection = () => (
  <section id="resume" className="py-24 bg-card">
    <div className="container max-w-2xl text-center">
      <motion.div
        className="animated-border rounded-2xl border border-border bg-background/70 p-8"
        style={{ boxShadow: "var(--card-shadow)" }}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="mx-auto mb-6 inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary">
          <FileText size={28} />
        </div>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
          Download My <span className="text-gradient">Resume</span>
        </h2>
        <p className="text-muted-foreground mb-8">
          A detailed overview of my education, technical skills, projects, and achievements — all in one document.
        </p>
        <div className="mb-6 flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="rounded-full border border-border bg-card px-3 py-1.5 text-muted-foreground">Updated 2026</span>
          <span className="rounded-full border border-border bg-card px-3 py-1.5 text-muted-foreground">ATS Friendly</span>
          <span className="rounded-full border border-border bg-card px-3 py-1.5 text-muted-foreground">Data + ML Focus</span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href={resumeViewUrl}
            target="_blank"
            rel="noreferrer"
            className="nudge-icon inline-flex items-center gap-2 rounded-lg border border-border bg-background px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <FileText size={16} /> View Resume
          </a>
          <a
            href={resumeDownloadUrl}
            className="nudge-icon glow-hover inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90 transition"
          >
            <FileText size={16} /> Download Resume
          </a>
        </div>
      </motion.div>
    </div>
  </section>
);

export default ResumeSection;
