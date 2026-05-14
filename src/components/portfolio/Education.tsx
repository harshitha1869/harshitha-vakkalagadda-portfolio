import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { Section } from "./Section";

export function Education() {
  return (
    <Section
      id="education"
      eyebrow="Education"
      title={<>Academic <span className="text-gradient">foundation</span>.</>}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="glass-strong rounded-2xl p-7 flex flex-col md:flex-row md:items-center gap-6"
      >
        <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground glow shrink-0">
          <GraduationCap className="h-6 w-6" />
        </div>
        <div className="flex-1">
          <div className="font-display text-xl font-semibold">
            Shri Vishnu Engineering College For Women
          </div>
          <div className="text-muted-foreground text-sm mt-1">
            Bachelor of Technology · Information Technology
          </div>
          <div className="mt-2 font-mono text-xs text-muted-foreground">2023 — 2027</div>
        </div>
        <div className="text-left md:text-right">
          <div className="font-mono text-xs uppercase tracking-widest text-primary">GPA</div>
          <div className="font-display text-3xl font-bold text-gradient">9.41<span className="text-foreground/40 text-lg">/10</span></div>
        </div>
      </motion.div>
    </Section>
  );
}
