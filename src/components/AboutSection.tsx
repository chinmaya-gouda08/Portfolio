import { motion } from "framer-motion";
import { MapPin, GraduationCap, Briefcase, Code2 } from "lucide-react";

const facts = [
  { icon: MapPin, label: "Location", value: "Odisha, India" },
  { icon: GraduationCap, label: "Education", value: "B.Tech IT, LPU (2023–Present) • CGPA 7.98" },
  { icon: Briefcase, label: "Status", value: "Aspiring Data Analyst & ML Enthusiast" },
  { icon: Code2, label: "Coding", value: "200+ Problems Solved" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const AboutSection = () => (
  <section id="about" className="py-24 bg-card">
    <div className="container">
      <motion.h2
        className="font-display text-3xl md:text-4xl font-bold text-center text-foreground mb-5"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        About <span className="text-gradient">Me</span>
      </motion.h2>

      <motion.p
        className="mx-auto mb-14 max-w-2xl text-center text-sm md:text-base text-muted-foreground"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Passionate about transforming raw data into practical insights that support smarter decisions.
      </motion.p>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Quick Facts */}
        <div className="grid sm:grid-cols-2 gap-4">
          {facts.map((f, i) => (
            <motion.div
              key={f.label}
              className="glass-card lift-hover animated-border rounded-xl p-5 group"
              style={{ boxShadow: "var(--card-shadow)" }}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary transition-transform group-hover:scale-110">
                <f.icon size={20} />
              </div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">{f.label}</p>
              <p className="mt-1 text-sm font-semibold leading-relaxed text-foreground">{f.value}</p>
            </motion.div>
          ))}
        </div>

        {/* About Text */}
        <motion.div
          className="rounded-2xl border border-border bg-background/70 p-6 md:p-7"
          style={{ boxShadow: "var(--card-shadow)" }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <p className="text-muted-foreground leading-relaxed mb-4 text-[15px] md:text-base">
            I'm an Information Technology undergraduate at Lovely Professional University with a strong interest in turning complex datasets into meaningful stories. What started as curiosity about data has evolved into a focused journey in analytics and machine learning.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-4 text-[15px] md:text-base">
            I enjoy working with real-world datasets, building predictive models, creating interactive dashboards, and discovering patterns that support better decisions. My toolkit includes Python, SQL, Power BI, and modern ML workflows.
          </p>
          <p className="text-muted-foreground leading-relaxed text-[15px] md:text-base">
            Alongside analytics, I consistently practice coding on LeetCode, GeeksforGeeks, and HackerRank to sharpen problem-solving and implementation quality. I believe in combining technical rigor with clear communication to deliver impactful, data-driven outcomes.
          </p>
        </motion.div>
      </div>
    </div>
  </section>
);

export default AboutSection;
