import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/lib/projects";
import { linkedinUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Resume — Tuấn Kiệt Đỗ Lê",
  description: "Resume of Tuấn Kiệt Đỗ Lê, a UIT software engineering student seeking full-stack internships.",
  alternates: { canonical: "/resume" },
};

const skillGroups = [
  { label: "Languages", skills: "TypeScript · JavaScript · Java" },
  { label: "Product UI", skills: "Next.js · React · React Native · Tailwind CSS" },
  { label: "API & Services", skills: "Node.js · NestJS · Spring Boot · REST APIs" },
  { label: "Data & Delivery", skills: "PostgreSQL · Prisma · Redis · Docker · GitHub Actions" },
];

export default function ResumePage() {
  return (
    <main className="resume-page">
      <div className="resume-shell">
        <div className="resume-topline">
          <Link href="/">← BACK TO PORTFOLIO</Link>
          <span>RESUME / 2026</span>
        </div>

        <header className="resume-header">
          <p className="resume-kicker">SEEKING FULL-STACK INTERNSHIPS</p>
          <h1>Tuấn Kiệt Đỗ Lê</h1>
          <p className="resume-role">Software Engineering Student at UIT</p>
          <p className="resume-summary">
            I design and build frontend and backend components for web applications. Based in Ho Chi Minh City, Vietnam.
          </p>
          <div className="resume-links" aria-label="Professional links">
            <a href="mailto:doletuankiet06@gmail.com">doletuankiet06@gmail.com</a>
            <a href="https://github.com/ken1301" target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href={linkedinUrl} target="_blank" rel="noreferrer">LinkedIn ↗</a>
          </div>
        </header>

        <section className="resume-section" aria-labelledby="resume-projects-title">
          <div className="resume-section-heading">
            <span>01 / SELECTED EXPERIENCE</span>
            <h2 id="resume-projects-title">Product systems I have worked on</h2>
          </div>
          <div className="resume-projects">
            {projects.map((project) => (
              <article className="resume-project" key={project.number}>
                <div className="resume-project-index">{project.number}</div>
                <div>
                  <div className="resume-project-meta">{project.period ? `${project.period} / ` : ""}{project.role}</div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  {project.contribution ? <p className="resume-outcome"><strong>My role:</strong> {project.contribution}</p> : null}
                  <p className="resume-outcome">{project.outcome}</p>
                  {project.link || project.repository ? (
                    <div className="resume-project-links">
                      {project.link ? <a href={project.link} target="_blank" rel="noreferrer">{project.linkLabel ?? "Open project"} ↗</a> : null}
                      {project.repository ? <a href={project.repository} target="_blank" rel="noreferrer">GitHub repository ↗</a> : null}
                    </div>
                  ) : null}
                  <div className="resume-tag-list">
                    {project.tags.slice(0, 8).map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="resume-section" aria-labelledby="resume-skills-title">
          <div className="resume-section-heading">
            <span>02 / TECHNICAL PROFILE</span>
            <h2 id="resume-skills-title">A practical, typed stack</h2>
          </div>
          <div className="resume-skills">
            {skillGroups.map((group) => (
              <div key={group.label}>
                <span>{group.label}</span>
                <strong>{group.skills}</strong>
              </div>
            ))}
          </div>
        </section>

        <footer className="resume-footer">
          <span>OPEN TO INTERNSHIP OPPORTUNITIES</span>
          <Link href="/#contact">START A CONVERSATION ↗</Link>
        </footer>
      </div>
    </main>
  );
}
