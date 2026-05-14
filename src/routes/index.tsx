import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Projects } from "@/components/portfolio/Projects";
import { Certifications } from "@/components/portfolio/Certifications";
import { Education } from "@/components/portfolio/Education";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Harshitha Vakkalagadda — Software Engineering Student" },
      {
        name: "description",
        content:
          "Portfolio of Harshitha Vakkalagadda — Full Stack Developer building scalable web applications and AI-powered solutions with React, Next.js, Node.js & MongoDB.",
      },
      { property: "og:title", content: "Harshitha Vakkalagadda — Full Stack Developer" },
      {
        property: "og:description",
        content:
          "Scalable web apps, REST APIs, and AI integrations. React, Next.js, Node.js, MongoDB.",
      },
    ],
  }),
});

function Index() {
  return (
    <main className="relative min-h-screen">
      <Nav />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Certifications />
      <Education />
      <Contact />
      <Footer />
    </main>
  );
}
