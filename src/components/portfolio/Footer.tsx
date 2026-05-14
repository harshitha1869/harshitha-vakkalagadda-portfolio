import { Github, Linkedin, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-10">
      <div className="mx-auto max-w-6xl px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          Designed & Developed by{" "}
          <span className="text-gradient font-medium">Harshitha Vakkalagadda</span>
        </p>
        <div className="flex items-center gap-2">
          {[
            { Icon: Github, href: "https://github.com/harshitha1869", label: "GitHub" },
            { Icon: Linkedin, href: "https://www.linkedin.com/in/vakkalagadda-harshitha-4b0330297", label: "LinkedIn" },
            { Icon: Mail, href: "mailto:har280606@gmail.com", label: "Email" },
          ].map(({ Icon, href, label }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="grid h-9 w-9 place-items-center rounded-lg glass text-muted-foreground hover:text-primary hover:glow transition-all"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
