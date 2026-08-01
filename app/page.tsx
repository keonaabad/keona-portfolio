import {
  ArrowDownRight,
  ArrowUpRight,
  Download,
  Github,
  Instagram,
  Linkedin,
  MapPin,
} from "lucide-react";
import Image from "next/image";
import type { IconType } from "react-icons";
import {
  SiCplusplus,
  SiCss,
  SiExpress,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiJenkins,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiPython,
  SiReact,
  SiSocketdotio,
  SiTypescript,
} from "react-icons/si";
import { TbApi, TbArrowsExchange, TbDevices } from "react-icons/tb";
import { CopyEmail } from "./copy-email";
import { SiteEffects } from "./site-effects";

const navigation = [
  ["About", "#about"],
  ["Experience", "#experience"],
  ["Projects", "#projects"],
  ["Stack", "#stack"],
] as const;

const experience = [
  {
    role: "Product Operations Lead",
    company: "Font Replacer",
    period: "2026 — Present",
    summary:
      "Support engineering workflows and software delivery for a subscription Figma plugin, while managing analytics, billing, customer support, recurring revenue, and AI-agent automation.",
    tags: ["Subscription software", "Product operations", "Automation"],
  },
  {
    role: "Software Developer Intern",
    company: "Vantiq",
    period: "Jun — Sep 2024",
    summary:
      "Built automated end-to-end test infrastructure with JavaScript, Node.js, and Protractor, then integrated it into Jenkins CI/CD pipelines.",
    tags: ["JavaScript", "Node.js", "Protractor", "Jenkins", "CI/CD"],
  },
  {
    role: "Undergraduate Research Assistant",
    company: "Polymechatronics Lab",
    period: "Jan — Mar 2025",
    summary:
      "Contributed to undergraduate research in Oregon State University’s Polymechatronics Lab.",
    tags: ["Research", "Engineering", "Collaboration"],
  },
  {
    role: "Web Developer TA",
    company: "Oregon State University",
    period: "Apr — Jun 2024",
    summary:
      "Helped students debug web applications and build stronger foundations in HTML, CSS, JavaScript, and browser-based development.",
    tags: ["JavaScript", "HTML", "CSS", "Mentoring"],
  },
] as const;

const projects = [
  {
    number: "01",
    title: "Run for Your Life",
    type: "Full-stack multiplayer application",
    description:
      "A real-time multiplayer application built across the client, API, database, and WebSocket layers, with Jest coverage for core behavior.",
    tags: ["React", "Node.js", "Express", "MySQL", "WebSockets", "Jest"],
    status: "Open source",
    href: "https://github.com/Run-For-Your-Life",
  },
  {
    number: "02",
    title: "Font Replacer",
    type: "Production Figma plugin",
    description:
      "A subscription product serving real customers. I work across engineering operations, delivery, analytics, billing, support, recurring revenue, and automation.",
    tags: [
      "Figma plugin",
      "Subscription software",
      "Product ops",
      "Automation",
    ],
    status: "Open source",
    href: "https://github.com/chrisabad/figma-plugin-font-replacer",
  },
  {
    number: "03",
    title: "SaaS Intelligence Dashboard",
    type: "Upcoming build",
    description:
      "A new portfolio project focused on turning subscription-product data into a clear, useful operating view. We’ll build it together next.",
    tags: ["Full stack", "SaaS analytics", "Product engineering"],
    status: "Up next",
    href: null,
  },
] as const;

const stack: {
  category: string;
  tools: { name: string; icon: IconType; color?: string }[];
}[] = [
  {
    category: "Languages",
    tools: [
      { name: "JavaScript", icon: SiJavascript, color: "#f7df1e" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178c6" },
      { name: "Python", icon: SiPython, color: "#ffd43b" },
      { name: "C++", icon: SiCplusplus, color: "#659ad2" },
    ],
  },
  {
    category: "Frontend",
    tools: [
      { name: "React", icon: SiReact, color: "#61dafb" },
      { name: "HTML", icon: SiHtml5, color: "#e34f26" },
      { name: "CSS", icon: SiCss, color: "#663399" },
      { name: "Responsive UI", icon: TbDevices },
    ],
  },
  {
    category: "Backend",
    tools: [
      { name: "Node.js", icon: SiNodedotjs, color: "#5fa04e" },
      { name: "Express", icon: SiExpress },
      { name: "REST APIs", icon: TbApi },
      { name: "WebSockets", icon: SiSocketdotio, color: "#a8a8a8" },
    ],
  },
  {
    category: "Data",
    tools: [
      { name: "MySQL", icon: SiMysql, color: "#4479a1" },
      { name: "MongoDB", icon: SiMongodb, color: "#47a248" },
    ],
  },
  {
    category: "Delivery",
    tools: [
      { name: "Git", icon: SiGit, color: "#f05032" },
      { name: "GitHub", icon: SiGithub, color: "#f0efed" },
      { name: "Jenkins", icon: SiJenkins, color: "#d24939" },
      { name: "CI/CD", icon: TbArrowsExchange },
    ],
  },
];

function TagList({ items }: { items: readonly string[] }) {
  return (
    <ul className="tags" aria-label="Technologies and skills">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function ToolList({
  tools,
}: {
  tools: { name: string; icon: IconType; color?: string }[];
}) {
  return (
    <ul className="tool-list">
      {tools.map(({ name, icon: Icon, color }) => (
        <li key={name}>
          <Icon aria-hidden="true" style={{ color }} />
          <span>{name}</span>
        </li>
      ))}
    </ul>
  );
}

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  const content = (
    <>
      <div className="project-topline">
        <span>{project.number}</span>
        <span className="project-status">{project.status}</span>
      </div>
      <div className="project-copy">
        <p className="project-type">{project.type}</p>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
      </div>
      <div className="project-footer">
        <TagList items={project.tags} />
        {project.href ? (
          <ArrowUpRight aria-hidden="true" />
        ) : (
          <span className="project-note">Details soon</span>
        )}
      </div>
    </>
  );

  return project.href ? (
    <a
      className="project-card"
      href={project.href}
      target="_blank"
      rel="noreferrer"
      data-track={`Project Opened: ${project.title}`}
      aria-label={`${project.title} — open project link`}
    >
      {content}
    </a>
  ) : (
    <article className="project-card">{content}</article>
  );
}

export default function Home() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Keona Abad",
    jobTitle: "Software Engineer",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Clayton",
      addressRegion: "CA",
      addressCountry: "US",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Oregon State University",
    },
    sameAs: [
      "https://github.com/keonaabad",
      "https://www.linkedin.com/in/keonaabad/",
      "https://www.instagram.com/keona.abad/",
    ],
    knowsAbout: [
      "JavaScript",
      "TypeScript",
      "Python",
      "C++",
      "React",
      "Node.js",
      "Express",
      "MySQL",
      "MongoDB",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteEffects />
      <header className="site-header">
        <nav className="nav shell" aria-label="Primary navigation">
          <a className="brand" href="#top" aria-label="Keona Abad, home">
            KA<span>.</span>
          </a>
          <div className="nav-links">
            {navigation.map(([label, href]) => (
              <a key={href} href={href} data-nav>
                {label}
              </a>
            ))}
          </div>
          <a
            className="nav-cta"
            href="/Keona_Abad_Resume.pdf"
            target="_blank"
            data-track="Resume Opened"
          >
            Resume <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </nav>
      </header>

      <main id="main-content">
        <div className="ambient ambient-one" aria-hidden="true" />
        <div className="ambient ambient-two" aria-hidden="true" />

        <section id="top" className="hero shell" aria-labelledby="hero-title">
          <div className="hero-grid">
            <div className="hero-content">
              <p className="hero-greeting">Hi, I&apos;m</p>
              <h1 id="hero-title">Keona Abad</h1>
              <p className="hero-role">Software Engineer</p>
              <p className="hero-copy">
                I build full-stack applications, automation systems, and
                subscription software with a focus on reliable, useful products.
              </p>
              <div className="hero-actions">
                <a className="primary-button" href="#projects">
                  Explore my work{" "}
                  <ArrowDownRight size={18} aria-hidden="true" />
                </a>
                <a
                  className="secondary-button"
                  href="/Keona_Abad_Resume.pdf"
                  download
                  data-track="Resume Downloaded"
                >
                  Download résumé <Download size={16} aria-hidden="true" />
                </a>
              </div>
              <div className="hero-socials" aria-label="Social profiles">
                <a
                  className="icon-button social-github"
                  href="https://github.com/keonaabad"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Keona Abad on GitHub"
                >
                  <Github aria-hidden="true" />
                </a>
                <a
                  className="icon-button social-linkedin"
                  href="https://www.linkedin.com/in/keonaabad/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Keona Abad on LinkedIn"
                >
                  <Linkedin aria-hidden="true" />
                </a>
                <a
                  className="icon-button social-instagram"
                  href="https://www.instagram.com/keona.abad/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Keona Abad on Instagram"
                >
                  <Instagram aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="hero-portrait-wrap">
              <div className="hero-portrait-frame">
                <Image
                  className="hero-portrait"
                  src="/keona-portrait.png"
                  alt="Portrait illustration of Keona Abad"
                  width={1254}
                  height={1254}
                  priority
                />
              </div>
              <div className="portrait-meta">
                <span>
                  <MapPin size={13} aria-hidden="true" /> Clayton, CA
                </span>
                <span className="portrait-status">
                  <span className="status-dot" aria-hidden="true" /> Open to
                  opportunities
                </span>
              </div>
            </div>
          </div>
        </section>

        <section
          id="about"
          className="section shell two-column"
          aria-labelledby="about-title"
        >
          <div>
            <p className="section-kicker">01 / About</p>
            <h2 id="about-title">
              Software engineering with a product mindset.
            </h2>
          </div>
          <div className="about-copy">
            <p>
              I&apos;m a software engineer and recent Oregon State University
              computer science graduate based in Clayton, California.
            </p>
            <p>
              I enjoy solving practical problems, learning how systems work, and
              turning ideas into thoughtful, reliable software. I&apos;m
              especially drawn to full-stack development, automation, and the
              product decisions that make technology genuinely useful.
            </p>
            <p>
              Outside of code, I value curiosity, clear communication, and
              working with people who care about the details.
            </p>
          </div>
        </section>

        <section
          id="experience"
          className="section shell"
          aria-labelledby="experience-title"
        >
          <div className="section-heading">
            <div>
              <p className="section-kicker">02 / Experience</p>
              <h2 id="experience-title">Engineering in context.</h2>
            </div>
          </div>
          <div className="timeline">
            {experience.map((item) => (
              <article
                className="timeline-item"
                key={`${item.company}-${item.role}`}
              >
                <p className="timeline-period">{item.period}</p>
                <div className="timeline-content">
                  <h3>{item.role}</h3>
                  <p className="company">{item.company}</p>
                  <p className="summary">{item.summary}</p>
                  <TagList items={item.tags} />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          id="projects"
          className="section shell"
          aria-labelledby="projects-title"
        >
          <div className="section-heading">
            <div>
              <p className="section-kicker">03 / Featured projects</p>
              <h2 id="projects-title">Selected work and what&apos;s next.</h2>
            </div>
            <a
              className="text-link"
              href="https://github.com/keonaabad?tab=repositories"
              target="_blank"
              rel="noreferrer"
            >
              GitHub profile <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <ProjectCard project={project} key={project.number} />
            ))}
          </div>
        </section>

        <section
          id="stack"
          className="section shell"
          aria-labelledby="stack-title"
        >
          <p className="section-kicker">04 / Technical stack</p>
          <h2 id="stack-title">Tools I work with.</h2>
          <div className="stack-grid">
            {stack.map(({ category, tools }) => (
              <div className="stack-row" key={category}>
                <h3>{category}</h3>
                <ToolList tools={tools} />
              </div>
            ))}
          </div>
        </section>

        <section
          id="contact"
          className="contact shell"
          aria-labelledby="contact-title"
        >
          <p className="section-kicker">05 / Contact</p>
          <h2 id="contact-title">Let&apos;s make something useful.</h2>
          <p>
            I&apos;m interested in software engineering opportunities where I
            can build reliable products, learn quickly, and contribute across
            the stack.
          </p>
          <CopyEmail />
        </section>
      </main>

      <footer className="footer shell">
        <p>© 2026 Keona Abad</p>
        <div>
          <a
            href="/Keona_Abad_Resume.pdf"
            target="_blank"
            data-track="Resume Opened"
          >
            Resume
          </a>
          <a
            href="https://github.com/keonaabad"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/keonaabad/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <a
            href="https://www.instagram.com/keona.abad/"
            target="_blank"
            rel="noreferrer"
          >
            Instagram
          </a>
        </div>
      </footer>
    </>
  );
}
