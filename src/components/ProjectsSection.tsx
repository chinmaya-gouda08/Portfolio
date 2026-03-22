import { motion } from "framer-motion";
import { BarChart3, Zap, Car, Users, Leaf, Github, ArrowUpRight } from "lucide-react";

const projects = [
  {
    icon: BarChart3,
    title: "Crime Data Analysis Against Women in India",
    desc: "District and state-level crime trend analysis with interactive Excel dashboard for pattern discovery.",
    tags: ["Excel", "Data Analysis", "Dashboard"],
    github: "https://github.com/chinmaya-gouda08/Crime-against-Women-and-Children-",
  },
  {
    icon: Leaf,
    title: "Renewable Energy Generation Analysis",
    desc: "State-wise analytical study of renewable energy trends using Python and rich visualization techniques.",
    tags: ["Python", "Pandas", "Matplotlib"],
    github: "https://github.com/chinmaya-gouda08/Renewable-Energy-Analysis-in-India-2020-2024-",
  },
  {
    icon: Car,
    title: "EV Sales & Revenue Dashboard",
    desc: "Interactive Power BI dashboard analyzing electric vehicle market trends, sales patterns, and revenue insights.",
    tags: ["Power BI", "Data Visualization"],
    github: "https://github.com/chinmaya-gouda08/EV-Sales-and-Revenue-Analysis",
  },
  {
    icon: Users,
    title: "Customer Churn Prediction",
    desc: "Machine learning classification model predicting telecom customer churn with feature engineering and evaluation.",
    tags: ["Scikit-learn", "ML", "Python"],
    github: "https://github.com/chinmaya-gouda08/Customer-Churn-Prediction",
  },
  {
    icon: Zap,
    title: "Environmental Quiz Application",
    desc: "Java GUI-based desktop quiz system promoting environmental awareness through interactive learning.",
    tags: ["Java", "GUI", "Desktop App"],
    github: "https://github.com/chinmaya-gouda08/Environmental-Awareness-Quiz-Application",
  },
];

const ProjectsSection = () => (
  <section id="projects" className="py-24 bg-card">
    <div className="container">
      <motion.h2
        className="font-display text-3xl md:text-4xl font-bold text-center text-foreground mb-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        My <span className="text-gradient">Projects</span>
      </motion.h2>

      <motion.p
        className="mx-auto -mt-10 mb-10 max-w-2xl text-center text-muted-foreground"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Selected work focused on analytics storytelling, dashboard intelligence, and predictive modeling.
      </motion.p>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p, i) => (
          <motion.div
            key={p.title}
            className="group animated-border lift-hover rounded-xl border border-border bg-background p-6 transition-all"
            style={{ boxShadow: "var(--card-shadow)" }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            whileHover={{ y: -6, boxShadow: "var(--card-shadow-hover)" }}
          >
            <div className="mb-4 flex items-center justify-between">
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 text-primary">
                <p.icon size={20} />
              </div>
              <span className="rounded-full border border-primary/25 bg-primary/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-primary">
                Featured
              </span>
            </div>
            <h3 className="font-display text-base font-semibold text-foreground mb-2">{p.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">{p.desc}</p>
            <div className="flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <span key={t} className="rounded-md bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground transition-colors group-hover:bg-primary/10 group-hover:text-primary">
                  {t}
                </span>
              ))}
            </div>

            <a
              href={p.github}
              target="_blank"
              rel="noreferrer"
              className="nudge-icon mt-5 inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3.5 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
            >
              <Github size={14} /> View on GitHub <ArrowUpRight size={14} />
            </a>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ProjectsSection;
