import { motion } from "framer-motion";
import {
  BarChart3,
  BrainCircuit,
  Code2,
  Database,
  Lightbulb,
  Wrench,
  type LucideIcon,
} from "lucide-react";

type SkillCategory = {
  title: string;
  icon: LucideIcon;
  level: number;
  skills: string[];
};

const categories: SkillCategory[] = [
  { title: "Programming", icon: Code2, level: 88, skills: ["Python", "Java", "C++", "SQL"] },
  { title: "Data Analysis", icon: Database, level: 90, skills: ["Pandas", "NumPy", "Excel", "Power Query"] },
  { title: "Visualization", icon: BarChart3, level: 85, skills: ["Power BI", "Matplotlib", "Seaborn"] },
  {
    title: "Machine Learning",
    icon: BrainCircuit,
    level: 82,
    skills: ["Scikit-learn", "Feature Engineering", "Model Evaluation", "Predictive Modeling"],
  },
  { title: "Tools", icon: Wrench, level: 84, skills: ["Git", "GitHub", "Linux", "MySQL"] },
  {
    title: "Soft Skills",
    icon: Lightbulb,
    level: 92,
    skills: ["Problem Solving", "Quick Learner", "Adaptability", "Analytical Thinking"],
  },
];

const SkillsSection = () => (
  <section id="skills" className="py-24">
    <div className="container">
      <motion.h2
        className="font-display text-3xl md:text-4xl font-bold text-center text-foreground mb-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        My <span className="text-gradient">Skills</span>
      </motion.h2>

      <motion.p
        className="mx-auto -mt-10 mb-10 max-w-2xl text-center text-muted-foreground"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        A practical stack across analytics, machine learning, visualization, and software fundamentals.
      </motion.p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat, i) => (
          <motion.div
            key={cat.title}
            className="animated-border lift-hover rounded-xl bg-card p-6 border border-border hover:border-primary/40 transition-all"
            style={{ boxShadow: "var(--card-shadow)" }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            whileHover={{ y: -4, boxShadow: "var(--card-shadow-hover)" }}
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <cat.icon size={19} />
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground">{cat.title}</h3>
              </div>
              <span className="text-sm font-semibold text-primary">{cat.level}%</span>
            </div>

            <div className="mb-5">
              <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                <motion.div
                  className="h-full rounded-full bg-primary"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${cat.level}%` }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 + 0.2, duration: 0.8, ease: "easeOut" }}
                />
              </div>
              <p className="mt-2 text-xs text-muted-foreground">Proficiency known: {cat.level}%</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {cat.skills.map((s) => (
                <span
                  key={s}
                  className="rounded-md bg-secondary px-3 py-1.5 text-xs font-medium text-secondary-foreground transition-colors hover:bg-primary/10 hover:text-primary"
                >
                  {s}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default SkillsSection;
