import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { Section } from "./Section";

type Project = {
  title: string;
  tagline: string;
  description: string;
  features: string[];
  stack: string[];
  github?: string;
  demo?: string;
  accent: string;
};

const projects: Project[] = [
  {
    title: "ML-based Crop Stress Prediction",
    tagline: "Full-stack ML platform",
    description:
      "Built and deployed a full-stack ML-powered application for crop stress prediction with real-time user interactions.",
    features: [
      "Scalable backend APIs",
      "Real-time prediction workflows",
      "Responsive frontend UI",
      "30% faster backend response time",
    ],
    stack: ["React.js", "Node.js", "Flask", "MongoDB", "REST APIs"],
    github: "https://github.com/harshitha1869",
    demo: "https://cropstress.onrender.com/",
    accent: "from-emerald-400/30 to-cyan-400/30",
  },
  {
    title: "Sensai — AI Career Coach",
    tagline: "AI-powered career guidance",
    description:
      "AI-powered career guidance platform with authentication and personalized workflows.",
    features: [
      "Scalable backend APIs",
      "AI service integrations",
      "Database optimization",
      "Responsive UI components",
    ],
    stack: ["Next.js", "Node.js", "PostgreSQL", "Prisma", "REST APIs"],
    github: "https://github.com/harshitha1869",
    demo: "#",
    accent: "from-violet-400/30 to-fuchsia-400/30",
  },
  {
    title: "InterviewFlux",
    tagline: "Interview scheduling platform",
    description:
      "Interview scheduling platform with secure APIs and workflow management.",
    features: [
      "JWT authentication",
      "Scheduling workflows",
      "Query optimization",
      "Responsive frontend modules",
    ],
    stack: ["Spring Boot", "Java", "PostgreSQL", "Angular"],
    github: "https://github.com/harshitha1869",
    demo: "#",
    accent: "from-sky-400/30 to-indigo-400/30",
  },
];

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Selected Work"
      title={<>Projects that <span className="text-gradient">shipped</span>.</>}
      subtitle="A few systems I designed end-to-end — from data layer to UI."
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <motion.article
            key={p.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="group relative glass-strong rounded-3xl overflow-hidden hover-lift flex flex-col"
          >
            <div className={`relative h-44 overflow-hidden bg-gradient-to-br ${p.accent}`}>
              <div className="absolute inset-0 grid-bg opacity-60" />
              <div className="absolute inset-0 flex items-end p-5">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-widest text-foreground/70">
                    {p.tagline}
                  </div>
                  <div className="mt-1 font-display text-xl font-semibold">{p.title}</div>
                </div>
              </div>
              <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-primary/30 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>

            <div className="flex flex-col flex-1 p-6">
              <p className="text-sm text-foreground/80">{p.description}</p>

              <ul className="mt-4 space-y-1.5 text-sm">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2 text-muted-foreground">
                    <span className="mt-2 h-1 w-1 rounded-full bg-primary shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {p.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-md bg-white/[0.04] border border-white/5 px-2 py-1 text-[11px] font-mono text-muted-foreground"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex gap-2 pt-4 border-t border-white/5">
                {p.github && (
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg glass px-3 py-2 text-xs hover:text-primary transition-colors"
                  >
                    <Github className="h-3.5 w-3.5" /> Code
                  </a>
                )}
                {p.demo && (
                  <a
                    href={p.demo}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-primary px-3 py-2 text-xs text-primary-foreground hover:glow transition-all"
                  >
                    <ExternalLink className="h-3.5 w-3.5" /> Live demo
                  </a>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
