import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Linkedin, Github, Send, Clock3, Briefcase } from "lucide-react";
import emailjs from "@emailjs/browser";

const info = [
  { icon: Mail, label: "chinmayakumaar8888@gmail.com", href: "mailto:chinmayakumaar8888@gmail.com", value: "Email" },
  { icon: Phone, label: "+91 9861488655", href: "tel:+919861488655", value: "Phone" },
  { icon: Linkedin, label: "linkedin.com/in/chinmaya08", href: "https://linkedin.com/in/chinmaya08", value: "LinkedIn" },
  { icon: Github, label: "github.com/chinmaya-gouda08", href: "https://github.com/chinmaya-gouda08", value: "GitHub" },
  { icon: MapPin, label: "Odisha, India", href: "#", value: "Location" },
];

const ContactSection = () => {
  const recipientEmail = "chinmayakumaar8888@gmail.com";
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSending, setIsSending] = useState(false);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = "Valid email required";
    if (!form.message.trim()) e.message = "Message is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      if (!serviceId || !templateId || !publicKey) {
        alert("Email service is not configured yet. Add VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY.");
        return;
      }

      try {
        setIsSending(true);
        await emailjs.send(
          serviceId,
          templateId,
          {
            to_email: recipientEmail,
            from_name: form.name,
            from_email: form.email,
            message: form.message,
          },
          { publicKey }
        );

        alert("Message sent successfully.");
        setForm({ name: "", email: "", message: "" });
      } catch {
        alert("Failed to send message. Please try again.");
      } finally {
        setIsSending(false);
      }
    }
  };

  return (
    <section id="contact" className="py-24">
      <div className="container">
        <motion.h2
          className="font-display text-3xl md:text-4xl font-bold text-center text-foreground mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Get In <span className="text-gradient">Touch</span>
        </motion.h2>

        <motion.p
          className="mx-auto -mt-10 mb-10 max-w-2xl text-center text-muted-foreground"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          Looking for help with data analysis, dashboards, or ML prototypes? Let's discuss your ideas and build something valuable.
        </motion.p>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-muted-foreground mb-6 leading-relaxed">
              I'm always open to discussing data analytics opportunities, collaborative projects, or just connecting over shared interests in tech and ML.
            </p>

            <div className="mb-7 grid grid-cols-2 gap-3">
              <div className="animated-border rounded-xl border border-border bg-card p-4" style={{ boxShadow: "var(--card-shadow)" }}>
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-primary">
                  <Clock3 size={14} /> Response
                </p>
                <p className="mt-1 text-sm font-semibold text-foreground">Within 24 hours</p>
              </div>
              <div className="animated-border rounded-xl border border-border bg-card p-4" style={{ boxShadow: "var(--card-shadow)" }}>
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-primary">
                  <Briefcase size={14} /> Open To
                </p>
                <p className="mt-1 text-sm font-semibold text-foreground">Internships & Projects</p>
              </div>
            </div>

            <div className="space-y-4">
              {info.map((i) => (
                <a
                  key={i.label}
                  href={i.href}
                  target="_blank"
                  rel="noreferrer"
                  className="nudge-icon lift-hover flex items-center justify-between gap-3 rounded-xl border border-border bg-card px-4 py-3 text-sm text-muted-foreground hover:border-primary hover:bg-secondary/60 hover:text-primary transition-colors"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-primary/10 text-primary">
                      <i.icon size={16} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wide text-primary/90">{i.value}</p>
                      <p className="truncate">{i.label}</p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-primary">Open</span>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            className="animated-border rounded-xl border border-border bg-card p-6 space-y-4"
            style={{ boxShadow: "var(--card-shadow)" }}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div>
              <h3 className="font-display text-xl font-semibold text-foreground">Send a Message</h3>
              <p className="mt-1 text-sm text-muted-foreground">Share your requirement and I will get back with the next steps.</p>
            </div>
            <div>
              <input
                type="text"
                placeholder="Your Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
              {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name}</p>}
            </div>
            <div>
              <input
                type="email"
                placeholder="Your Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
              {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email}</p>}
            </div>
            <div>
              <textarea
                rows={4}
                placeholder="Your Message"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
              />
              {errors.message && <p className="mt-1 text-xs text-destructive">{errors.message}</p>}
            </div>
            <button
              type="submit"
              disabled={isSending}
              className="nudge-icon glow-hover inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90 transition w-full justify-center"
            >
              <Send size={16} /> {isSending ? "Sending..." : "Send Message"}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
