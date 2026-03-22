import { motion } from "framer-motion";
import { Star, Award, Code2, Sparkles, BadgeCheck, GraduationCap, CalendarDays, ExternalLink } from "lucide-react";

const items = [
  { icon: Star, title: "5-Star Java Rating", sub: "HackerRank", highlight: "Top Skill" },
  { icon: Award, title: "3-Star Python Rating", sub: "HackerRank", highlight: "Verified" },
  { icon: Code2, title: "200+ Coding Problems", sub: "LeetCode • GFG • HackerRank", highlight: "Consistent" },
];

const certs = [
  { title: "Generative AI Workshop", org: "Outlook", year: "2026", icon: Sparkles, link: "https://drive.google.com/file/d/11q7qzSQ86QwpPPDp3l2MQBGlBBPwK2jq/view?usp=sharing" },
  { title: "Cloud Computing Certification", org: "NPTEL", year: "2025", icon: BadgeCheck, link: "https://drive.google.com/file/d/12kTbwHutyCLoM7TUmze3Pv0AbQ4OBest/view?usp=sharing" },
  { title: "Java GUI Development", org: "Lovely Professional University", year: "2025", icon: GraduationCap, link: "https://drive.google.com/file/d/1O8w0BwzVy0n7B44FG_FBBtqh5uOGvw4y/view?usp=sharing" },
];

const AchievementsSection = () => (
  <section id="achievements" className="py-24">
    <div className="container">
      <motion.h2
        className="font-display text-3xl md:text-4xl font-bold text-center text-foreground mb-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Achievements & <span className="text-gradient">Certifications</span>
      </motion.h2>

      <motion.p
        className="mx-auto mb-10 max-w-2xl text-center text-muted-foreground"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        A snapshot of my competitive coding consistency and certified learning journey across AI, cloud, and software development.
      </motion.p>

      {/* Achievements */}
      <div className="grid sm:grid-cols-3 gap-6 mb-16">
        {items.map((a, i) => (
          <motion.div
            key={a.title}
            className="animated-border lift-hover rounded-xl border border-border bg-card p-6 text-center transition-all"
            style={{ boxShadow: "var(--card-shadow)" }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            whileHover={{ y: -4, boxShadow: "var(--card-shadow-hover)" }}
          >
            <p className="mb-3 inline-flex rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-primary">
              {a.highlight}
            </p>
            <div className="mx-auto mb-3 inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary">
              <a.icon size={22} />
            </div>
            <h3 className="font-display text-base font-semibold text-foreground">{a.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{a.sub}</p>
          </motion.div>
        ))}
      </div>

      {/* Certifications */}
      <div className="grid sm:grid-cols-3 gap-6">
        {certs.map((c, i) => (
          <motion.a
            href={c.link}
            target="_blank"
            rel="noopener noreferrer"
            key={c.title}
            className="animated-border lift-hover rounded-xl border border-border bg-card p-6 transition-all cursor-pointer group hover:border-primary/30"
            style={{ boxShadow: "var(--card-shadow)" }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            whileHover={{ y: -4 }}
          >
            <div className="mb-3 flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">Certificate</p>
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors">
                <c.icon size={16} />
              </div>
            </div>
            <h3 className="font-display text-base font-semibold text-foreground group-hover:text-primary transition-colors">{c.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{c.org}</p>
            <div className="mt-3 flex items-center justify-between">
              <p className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                <CalendarDays size={13} /> {c.year}
              </p>
              <ExternalLink size={13} className="text-muted-foreground group-hover:text-primary transition-colors" />
            </div>
          </motion.a>
        ))}
      </div>
    </div>
  </section>
);

export default AchievementsSection;
