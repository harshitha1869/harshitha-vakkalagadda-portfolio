import { motion } from "framer-motion";
import { Award, GitBranch, Sparkles, Users } from "lucide-react";
import { Section } from "./Section";

const items = [
  { icon: Award, title: "Java Foundation", org: "Infosys Springboard" },
  { icon: Sparkles, title: "GenAI Powered Data Analytics", org: "TATA Forage" },
  { icon: GitBranch, title: "Open Source Contributor", org: "Community Collaborator" },
  { icon: Users, title: "CodessCafe Mentee", org: "Selected among 1000+ applicants" },
  { icon: Award, title: "Python Essentials 1", org: "Cisco Networking Academy" },
{ icon: Award, title: "Introduction to Data Science", org: "Cisco Networking Academy" },
{ icon: Award, title: "Introduction to Modern AI", org: "Cisco Networking Academy" },

];

export function Certifications() {
  return (
    <Section
      id="certs"
      eyebrow="Certifications & Achievements"
      title={<>Recognized <span className="text-gradient">milestones</span>.</>}
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((it, i) => (
          <motion.div
            key={it.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="glass rounded-2xl p-5 hover-lift"
          >
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-primary text-primary-foreground">
              <it.icon className="h-5 w-5" />
            </div>
            <div className="mt-4 font-display font-semibold leading-tight">{it.title}</div>
            <div className="mt-1 text-sm text-muted-foreground">{it.org}</div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
