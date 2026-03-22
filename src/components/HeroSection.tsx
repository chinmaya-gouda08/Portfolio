import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, BrainCircuit, ChartNoAxesCombined, Mail, Sparkles } from "lucide-react";
import gsap from "gsap";
import profileImg from "@/assets/profile.jpg";

const HeroSection = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const imageWrapRef = useRef<HTMLDivElement | null>(null);
  const targetName = "Chinmaya Gouda";
  const [typedName, setTypedName] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timeoutId: number;

    if (!isDeleting && typedName.length < targetName.length) {
      timeoutId = window.setTimeout(() => {
        setTypedName(targetName.slice(0, typedName.length + 1));
      }, 90);
    } else if (!isDeleting && typedName.length === targetName.length) {
      timeoutId = window.setTimeout(() => setIsDeleting(true), 1400);
    } else if (isDeleting && typedName.length > 0) {
      timeoutId = window.setTimeout(() => {
        setTypedName(targetName.slice(0, typedName.length - 1));
      }, 45);
    } else {
      timeoutId = window.setTimeout(() => setIsDeleting(false), 300);
    }

    return () => window.clearTimeout(timeoutId);
  }, [typedName, isDeleting]);

  const [firstNamePart, ...restNameParts] = typedName.split(" ");
  const secondNamePart = restNameParts.join(" ");

  useEffect(() => {
    if (!sectionRef.current || !imageWrapRef.current) return;

    const sectionEl = sectionRef.current;
    const imageEl = imageWrapRef.current;

    const introTl = gsap.timeline({ defaults: { ease: "power3.out" } });
    introTl
      .fromTo(
        imageEl,
        { y: 24, opacity: 0, rotate: -4 },
        { y: 0, opacity: 1, rotate: 0, duration: 1 }
      )
      .fromTo(
        ".hero-chip",
        { y: 10, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, stagger: 0.08 },
        "-=0.55"
      );

    const onMouseMove = (event: MouseEvent) => {
      const rect = sectionEl.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;

      gsap.to(imageEl, {
        x: x * 18,
        y: y * 18,
        rotateY: x * 8,
        rotateX: y * -8,
        transformPerspective: 900,
        transformOrigin: "center center",
        duration: 0.45,
        ease: "power2.out",
      });
    };

    const onMouseLeave = () => {
      gsap.to(imageEl, { x: 0, y: 0, rotateX: 0, rotateY: 0, duration: 0.6, ease: "power3.out" });
    };

    sectionEl.addEventListener("mousemove", onMouseMove);
    sectionEl.addEventListener("mouseleave", onMouseLeave);

    return () => {
      sectionEl.removeEventListener("mousemove", onMouseMove);
      sectionEl.removeEventListener("mouseleave", onMouseLeave);
      introTl.kill();
    };
  }, []);

  return (
  <section ref={sectionRef} id="home" className="relative min-h-screen flex items-center overflow-hidden hero-bg data-grid">
    {/* Gradient orbs */}
    <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-primary/20 blur-3xl animate-float" />
    <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-primary/10 blur-3xl animate-float" style={{ animationDelay: "3s" }} />
    <div className="absolute top-1/2 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/10 blur-[120px]" />

    <div className="container relative z-10 pt-28 pb-16">
      <div className="grid lg:grid-cols-5 gap-12 items-center">
        {/* Text */}
        <motion.div
          className="lg:col-span-3"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="hero-chip mb-5 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">
            <Sparkles size={14} /> Data Storytelling + Practical ML
          </div>

          <p className="text-sm font-semibold tracking-widest uppercase text-primary mb-3">Hello, I'm</p>
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-foreground min-h-[6.5rem] md:min-h-[8rem] lg:min-h-[9rem]">
            <span className="text-gradient">
              {firstNamePart}
              {!secondNamePart && <span className="ml-1 inline-block text-primary animate-pulse">|</span>}
            </span>
            <br />
            <span className="text-gradient">
              {secondNamePart}
              {secondNamePart && <span className="ml-1 inline-block text-primary animate-pulse">|</span>}
            </span>
          </h1>
          <p className="mt-3 text-lg font-semibold text-primary">Data Analyst &amp; Machine Learning Enthusiast</p>
          <p className="mt-4 max-w-2xl text-muted-foreground leading-relaxed text-[15px] md:text-base">
            I turn messy data into clear insights through analytics, dashboards, and practical ML models that help teams make faster decisions.
          </p>

          <div className="mt-5 flex flex-wrap gap-2 text-xs">
            <span className="hero-chip rounded-full border border-border bg-card px-3 py-1.5 text-muted-foreground">Python + SQL</span>
            <span className="hero-chip rounded-full border border-border bg-card px-3 py-1.5 text-muted-foreground">Power BI Dashboards</span>
            <span className="hero-chip rounded-full border border-border bg-card px-3 py-1.5 text-muted-foreground">ML Prototyping</span>
            <span className="hero-chip rounded-full border border-border bg-card px-3 py-1.5 text-muted-foreground">Feature Engineering</span>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#projects" className="hero-chip nudge-icon glow-hover inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90 transition">
              <ArrowDown size={16} /> View Projects
            </a>
            <a href="#contact" className="hero-chip nudge-icon lift-hover inline-flex items-center gap-2 rounded-lg border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground hover:border-primary transition">
              <Mail size={16} /> Contact
            </a>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            <div className="hero-chip rounded-xl border border-border bg-card/80 p-3" style={{ boxShadow: "var(--card-shadow)" }}>
              <p className="text-xs text-muted-foreground">Projects</p>
              <p className="mt-1 text-lg font-display font-bold text-foreground">5+</p>
            </div>
            <div className="hero-chip rounded-xl border border-border bg-card/80 p-3" style={{ boxShadow: "var(--card-shadow)" }}>
              <p className="text-xs text-muted-foreground">Coding Problems</p>
              <p className="mt-1 text-lg font-display font-bold text-foreground">200+</p>
            </div>
            <div className="hero-chip rounded-xl border border-border bg-card/80 p-3" style={{ boxShadow: "var(--card-shadow)" }}>
              <p className="text-xs text-muted-foreground">Focus Area</p>
              <p className="mt-1 text-sm font-semibold text-foreground">Analytics + ML</p>
            </div>
          </div>
        </motion.div>

        {/* Image */}
        <motion.div
          className="flex justify-center lg:justify-end lg:col-span-2"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div ref={imageWrapRef} className="relative rounded-full will-change-transform circular-hover">
            <div className="absolute -inset-6 rounded-full bg-primary/15 blur-3xl" />
            <div className="absolute -inset-2 rounded-full border-2 border-primary/20" />
            <img
              src={profileImg}
              alt="Chinmay Gouda"
              className="relative w-80 h-80 md:w-96 md:h-96 lg:w-[30rem] lg:h-[30rem] rounded-full object-cover object-top border-4 border-primary/25 shadow-2xl bg-white dark:bg-card"
            />

            <div className="hero-chip absolute -left-6 top-12 hidden rounded-xl border border-border bg-card/90 px-3 py-2 text-xs font-semibold text-foreground shadow-lg backdrop-blur md:block">
              <span className="inline-flex items-center gap-1 text-primary"><ChartNoAxesCombined size={14} /> Dashboard Builder</span>
            </div>
            <div className="hero-chip absolute -right-2 bottom-14 hidden rounded-xl border border-border bg-card/90 px-3 py-2 text-xs font-semibold text-foreground shadow-lg backdrop-blur md:block">
              <span className="inline-flex items-center gap-1 text-primary"><BrainCircuit size={14} /> ML Explorer</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
  );
};

export default HeroSection;
