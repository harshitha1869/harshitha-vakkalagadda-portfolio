import { motion } from "framer-motion";
import {
  Boxes, Cloud, Code, Cpu, Database, Gauge, Layout, Sparkles,
} from "lucide-react";
import { Section } from "./Section";

const groups = [
  { icon: Code, title: "Languages", items: ["JavaScript", "Python", "Java", "SQL"] },
  { icon: Layout, title: "Frontend", items: ["HTML5", "CSS3", "React.js", "Next.js", "EJS", "Responsive UI"] },
  { icon: Boxes, title: "Backend", items: ["Node.js", "Express.js", "REST APIs", "Authentication", "API Integrations"] },
  { icon: Database, title: "Databases", items: ["MongoDB", "PostgreSQL", "MySQL", "Prisma"] },
  { icon: Cloud, title: "Cloud & Tools", items: ["AWS", "Git", "GitHub", "GitHub Actions", "Postman", "CI/CD"] },
  { icon: Cpu, title: "Core CS", items: ["DSA", "OOP", "DBMS", "SDLC"] },
  { icon: Gauge, title: "Systems", items: ["Distributed Systems", "Scalability","Service-Oriented Architecture","Authentication"] },
  { icon: Sparkles, title: "AI / ML", items: ["Machine Learning", "AI Integrations", "ChatGPT API", "GitHub Copilot"] },
];

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title={<>The <span className="text-gradient">stack</span> I build with.</>}
      subtitle="A curated toolkit honed across full-stack projects, APIs, and AI integrations."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {groups.map((g, i) => (
          <motion.div
            key={g.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: (i % 4) * 0.06 }}
            className="group relative glass rounded-2xl p-5 hover-lift overflow-hidden"
          >
            <div className="absolute inset-x-0 -top-16 h-32 bg-gradient-primary opacity-0 blur-3xl transition-opacity group-hover:opacity-30" />
            <div className="relative flex items-center gap-3">
              <div className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-primary text-primary-foreground">
                <g.icon className="h-4 w-4" />
              </div>
              <h3 className="font-display font-semibold">{g.title}</h3>
            </div>
            <ul className="relative mt-4 flex flex-wrap gap-1.5">
              {g.items.map((it) => (
                <li
                  key={it}
                  className="rounded-md bg-white/[0.04] border border-white/5 px-2 py-1 text-xs font-mono text-muted-foreground"
                >
                  {it}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
