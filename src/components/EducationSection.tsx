import { motion } from "framer-motion";
import { GraduationCap, BookOpen, CalendarDays } from "lucide-react";

const educationDetails = [
  {
    institution: "Lovely Professional University",
    location: "Phagwara, Punjab",
    degree: "Bachelor of Technology – Information Technology",
    score: "CGPA: 7.98",
    period: "2023 – Present",
    icon: GraduationCap,
    highlight: "Current"
  },
  {
    institution: "R.C.M Science Higher Secondary School",
    location: "Ganjam, Odisha",
    degree: "Intermediate",
    score: "Percentage: 88.5",
    period: "2021 – 2022",
    icon: BookOpen,
  },
  {
    institution: "Saraswati Sishu Vidya Mandir",
    location: "Ganjam, Odisha",
    degree: "Matriculation",
    score: "Percentage: 85.83",
    period: "2019 – 2020",
    icon: BookOpen,
  }
];

const EducationSection = () => (
  <section id="education" className="py-24 bg-card/50">
    <div className="container">
      <motion.h2
        className="font-display text-3xl md:text-4xl font-bold text-center text-foreground mb-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        My <span className="text-gradient">Education</span>
      </motion.h2>

      <div className="max-w-4xl mx-auto space-y-8">
        {educationDetails.map((edu, i) => (
          <motion.div
            key={i}
            className="group relative flex gap-6 pb-8 border-b border-border last:border-0 last:pb-0"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
          >
            <div className="flex flex-col items-center">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary shadow-[0_0_15px_rgba(255,255,255,0.05)] group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                <edu.icon size={24} />
              </div>
            </div>

            <div className="flex-1 pb-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                <h3 className="font-display text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {edu.institution}
                </h3>
                {edu.highlight && (
                   <span className="mt-2 md:mt-0 inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary border border-primary/20 w-fit">
                    {edu.highlight}
                  </span>
                )}
              </div>
              
              <p className="text-base font-medium text-foreground/80 mb-1">
                {edu.degree}
              </p>
              
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground mt-3">
                <p className="inline-flex items-center gap-1.5">
                  <CalendarDays size={14} /> {edu.period}
                </p>
                <span className="hidden sm:inline text-border">•</span>
                <p>{edu.location}</p>
                <span className="hidden sm:inline text-border">•</span>
                <p className="font-semibold text-foreground/70">{edu.score}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default EducationSection;
