import { motion } from "framer-motion";
import { Code2, Database, Layers, Zap } from "lucide-react";
import { Section } from "./Section";

const highlights = [
  { icon: Layers, title: "Full Stack", text: "End-to-end web apps with React, Next.js, Node & Express." },
  { icon: Database, title: "Backend & APIs", text: "Scalable REST APIs, auth, MongoDB & relational design." },
  { icon: Zap, title: "Performance", text: "Caching, query tuning & response time improvements up to 30%." },
  { icon: Code2, title: "Problem Solving", text: "DSA-driven thinking with user-focused product mindset." },
];

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title={<>Engineer who ships <span className="text-gradient">production-ready</span> software.</>}
    >
      <div className="grid gap-8 md:grid-cols-5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="md:col-span-3 glass-strong rounded-2xl p-7 text-foreground/85 leading-relaxed"
        >
          <p>
           
          Software Engineering student with strong foundations in Data Structures, Algorithms, Object-Oriented Programming, System Design, and Scalable Backend Development. Experienced in building distributed systems, REST APIs, microservices, AI-powered applications, and cloud-based solutions. Passionate about solving large-scale engineering problems with focus on performance optimization, reliability, scalability, and system efficiency.
          </p>
          <p className="mt-4">
            I care deeply about performance optimization, clean database design, and
            writing maintainable code. From query tuning to caching strategy, I ship
            features that hold up under real-world usage — with a strong eye for the
            user experience on the other side of the API.
          </p>
          <div className="mt-6 flex flex-wrap gap-2 font-mono text-xs">
            {["Node.js", "Express.js", "MongoDB", "React.js", "Next.js", "REST APIs"].map((t) => (
              <span key={t} className="rounded-full glass px-3 py-1 text-muted-foreground">
                {t}
              </span>
            ))}
          </div>
        </motion.div>

        <div className="md:col-span-2 grid grid-cols-2 gap-3">
          {highlights.map((h, i) => (
            <motion.div
              key={h.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass rounded-2xl p-4 hover-lift"
            >
              <div className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-primary text-primary-foreground">
                <h.icon className="h-4 w-4" />
              </div>
              <div className="mt-3 font-display font-semibold">{h.title}</div>
              <div className="text-xs text-muted-foreground mt-1">{h.text}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
