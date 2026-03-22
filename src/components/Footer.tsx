import { Github, Linkedin, Mail } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border bg-card py-8">
    <div className="container flex flex-col sm:flex-row items-center justify-between gap-4">
      <div className="text-center sm:text-left">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Chinmay Gouda. All rights reserved.
        </p>
        <p className="text-xs text-muted-foreground/80">Built with data passion, design clarity, and continuous learning.</p>
      </div>
      <div className="flex items-center gap-4">
        <a href="https://github.com/chinmaya-gouda08" target="_blank" rel="noreferrer" className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background text-muted-foreground hover:border-primary hover:text-primary transition-colors">
          <Github size={18} />
        </a>
        <a href="https://linkedin.com/in/chinmaya08" target="_blank" rel="noreferrer" className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background text-muted-foreground hover:border-primary hover:text-primary transition-colors">
          <Linkedin size={18} />
        </a>
        <a href="mailto:chinmayakumaar8888@gmail.com" className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background text-muted-foreground hover:border-primary hover:text-primary transition-colors">
          <Mail size={18} />
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
