import type { Metadata } from "next";
import Link from "next/link";
import { projects, type ProjectCardData } from "@/lib/projects";
import { linkedinUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Resume — Tuấn Kiệt Đỗ Lê",
  description: "Resume of Tuấn Kiệt Đỗ Lê, a UIT software engineering student seeking full-stack internships.",
  alternates: { canonical: "/resume" },
};

const skillGroups = [
  { label: "Languages", skills: "TypeScript · JavaScript · Java" },
  { label: "Frontend", skills: "React · Next.js · React Native" },
  { label: "Backend & Data", skills: "Node.js · NestJS · Spring Boot · REST APIs · PostgreSQL · Prisma · Redis" },
  { label: "Testing & Tooling", skills: "Vitest · Playwright · Git · Docker · GitHub Actions" },
  { label: "Spoken languages", skills: "Vietnamese (native) · English (intermediate)" },
];

const resumeExcludedTechnologies = /\b(?:python|express(?:js)?)\b/i;
const resumeProjectCount = 4;

function ResumeProject({ project }: { project: ProjectCardData }) {
  const tags = project.tags.filter((tag) => !resumeExcludedTechnologies.test(tag)).slice(0, 8);

  return (
    <article className="resume-project">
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
            {project.repository ? <a href={project.repository} target="_blank" rel="noreferrer">View repo ↗</a> : null}
          </div>
        ) : null}
        <div className="resume-tag-list">
          {tags.map((tag) => <span key={tag}>{tag}</span>)}
        </div>
      </div>
    </article>
  );
}

export default function ResumePage() {
  return (
    <main className="resume-page">
      <div className="resume-shell">
        <div className="resume-topline">
          <Link href="/">← BACK TO PORTFOLIO</Link>
          <span>RESUME / 2026</span>
        </div>

        <header className="resume-header">
          <p className="resume-kicker">FULL-STACK SOFTWARE ENGINEERING INTERN</p>
          <h1>Tuấn Kiệt Đỗ Lê</h1>
          <p className="resume-role">University of Information Technology (UIT), VNU-HCM</p>
          <p className="resume-summary">
            Bachelor of Engineering in Software Engineering, expected April 2027. Based in Ho Chi Minh City, Vietnam.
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
            <h2 id="resume-projects-title">Project experience</h2>
          </div>
          <div className="resume-projects">
            {projects.slice(0, resumeProjectCount).map((project) => (
              <ResumeProject project={project} key={project.number} />
            ))}
          </div>
        </section>

        <section className="resume-section" aria-labelledby="resume-skills-title">
          <div className="resume-section-heading">
            <span>02 / TECHNICAL PROFILE</span>
            <h2 id="resume-skills-title">Skills</h2>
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

        <section className="resume-section" aria-labelledby="resume-other-title">
          <div className="resume-section-heading">
            <span>03 / ADDITIONAL PROJECTS</span>
            <h2 id="resume-other-title">Other work</h2>
          </div>
          <div className="resume-projects">
            {projects.slice(resumeProjectCount).map((project) => (
              <ResumeProject project={project} key={project.number} />
            ))}
            <article className="resume-project">
              <div className="resume-project-index">07</div>
              <div>
                <div className="resume-project-meta">Team classroom demo</div>
                <h3>Airline Ticket Sales Management</h3>
                <p>Airline ticket sales coursework built with Next.js, Spring Boot and PostgreSQL. The team’s CI/CD workflow publishes images from GitHub Actions to Docker Hub and deploys through Coolify.</p>
              </div>
            </article>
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
