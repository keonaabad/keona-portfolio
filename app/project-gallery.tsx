"use client";

import { ArrowUpRight, X } from "lucide-react";
import Image from "next/image";
import { createPortal } from "react-dom";
import { useEffect, useRef, useState } from "react";

const projects = [
  {
    number: "01",
    title: "CapyCorp",
    type: "Multi-agent orchestration platform",
    description:
      "Give an AI company a goal in plain language and watch a manager agent plan the work, delegate it to a team of specialist Claude agents, and execute it live in a pixel-art office you can watch in real time.",
    tags: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "PixiJS",
      "Claude API",
    ],
    status: "Private beta",
    href: "https://github.com/keonaabad/capycorp",
    linkLabel: "View source",
    liveHref: "https://capycorp.vercel.app",
    liveLinkLabel: "Try it live",
    role: "Sole builder — architected and implemented the full stack solo, working with Claude Code as an AI pair collaborator throughout: schema design, real agent orchestration, and a hand-built pixel-art rendering engine.",
    contributions: [
      {
        number: "01",
        title: "Real agent orchestration",
        copy: "A manager agent breaks a goal into subtasks via forced structured tool-use, then each subtask runs a genuine multi-turn Claude tool-use loop — real web search, a hand-written safe calculator (no eval), text-file generation with persisted deliverables, and structured JSON output.",
      },
      {
        number: "02",
        title: "State-driven simulation, not an animation",
        copy: "A strict 12-state client state machine is mirrored exactly by the Postgres schema and rendered through a PixiJS engine I built: hand-drawn per-role pixel-art sprites, multi-room office with doors and waypoint pathing, and a walk-cycle — the frontend never invents progress it hasn't been told about.",
      },
      {
        number: "03",
        title: "A complete product surface",
        copy: "Email/password auth, a persistent ChatGPT-style app shell, live polling updates during a task run, an activity timeline reading back real event history, and a real email waitlist gating the public landing page.",
      },
    ],
    architecture:
      "Next.js (App Router) and TypeScript throughout, with PostgreSQL and Prisma for persistence and Auth.js for email/password sessions. The office simulation runs on PixiJS behind an adapter interface that keeps the rendering layer decoupled from whether it's driven by a local demo script or real backend state. Agent orchestration calls the Claude API directly via the Anthropic SDK, with a real Tavily-backed web search tool alongside the hand-written calculator and file-generation tools.",
    architectureTags: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Auth.js",
      "PixiJS",
      "Anthropic SDK",
      "Tavily",
      "Vitest",
      "Playwright",
    ],
    media: [
      {
        src: "/capycorp-office.png",
        alt: "CapyCorp's pixel-art office showing four AI agents across walled rooms, a deliverables list, and a live activity feed of real tool calls",
        caption: "The office simulation, mid-task",
      },
      {
        src: "/capycorp-landing.png",
        alt: "CapyCorp's public landing page with a waitlist signup and an auto-playing live demo",
        caption: "Public landing page and waitlist",
      },
    ],
  },
  {
    number: "02",
    title: "Font Replacer",
    type: "Production Figma plugin",
    description:
      "A production subscription Figma plugin used by over 1,000 designers to replace font families and styles across their documents.",
    tags: ["Figma API", "TypeScript", "Subscription software", "Product ops"],
    status: "Production product",
    href: "https://www.figma.com/community/plugin/738840446766071906/font-replacer",
    linkLabel: "View live plugin",
    liveHref: null,
    liveLinkLabel: null,
    role: "Product Operations Lead translating business and customer needs into structured engineering work, coordinating delivery and QA, and validating production outcomes.",
    contributions: [
      {
        number: "01",
        title: "Product delivery",
        copy: "Define requirements, acceptance criteria, priorities, and the engineering-to-QA workflows supporting product releases.",
      },
      {
        number: "02",
        title: "Business intelligence",
        copy: "Specify and validate reporting across subscription health, product usage, trends, alerts, and forecasting.",
      },
      {
        number: "03",
        title: "Operational automation",
        copy: "Coordinate AI-assisted workflows that move work from product definition through implementation, review, and production verification.",
      },
    ],
    architecture:
      "The plugin runs inside Figma using TypeScript, Preact, and Redux. LemonSqueezy supports subscription licensing, while Amplitude and Sentry provide product analytics and production monitoring. Jest, Storybook, Playwright, and GitHub Actions support testing and delivery.",
    architectureTags: [
      "Figma Plugin API",
      "TypeScript",
      "Preact",
      "Redux",
      "LemonSqueezy",
      "Amplitude",
      "Sentry",
      "Jest",
      "Storybook",
      "Playwright",
      "GitHub Actions",
    ],
    media: [
      {
        src: "/font-replacer-community.png",
        alt: "Font Replacer listing on the Figma Community showing the plugin interface",
        caption: "Live Figma Community product",
      },
    ],
  },
  {
    number: "03",
    title: "Run for Your Life",
    type: "Full-stack multiplayer application",
    description:
      "A location-based multiplayer running application where players claim territory, climb leaderboards, and compete through live gameplay mechanics.",
    tags: ["React Native", "TypeScript", "Node.js", "MySQL", "SSE"],
    status: "Open source",
    href: "https://github.com/Run-For-Your-Life",
    linkLabel: "View organization",
    liveHref: null,
    liveLinkLabel: null,
    role: "Backend and reliability contributor on a six-person capstone team, focused on data features, CI, automated testing, and frontend integration.",
    contributions: [
      {
        number: "01",
        title: "Backend features",
        copy: "Built MySQL-backed leaderboard and profile-stat APIs for rankings, mileage, territory, and player results.",
      },
      {
        number: "02",
        title: "Automated reliability",
        copy: "Established backend CI and expanded regression coverage for GPS boundaries, territory capture, knockouts, and multiplayer geometry edge cases.",
      },
      {
        number: "03",
        title: "Frontend integration",
        copy: "Connected live backend profile statistics to the Expo and React Native interface, replacing placeholder data.",
      },
    ],
    architecture:
      "The Expo and React Native client communicates with a Node.js and Express API backed by MySQL and Firebase Authentication. Server-Sent Events deliver live gameplay updates, while MapLibre and Turf support mapping and geospatial operations.",
    architectureTags: [
      "Expo",
      "React Native",
      "TypeScript",
      "Node.js",
      "Express",
      "MySQL",
      "Firebase",
      "MapLibre",
      "Turf",
      "Server-Sent Events",
      "GitHub Actions",
    ],
    media: [
      {
        src: "/rfyl-map.png",
        alt: "Map of Corvallis used as the Run for Your Life game environment",
        caption: "Game map environment",
      },
      {
        src: "/rfyl-login.png",
        alt: "Run for Your Life login screen over a forest running trail",
        caption: "Authentication experience",
      },
      {
        src: "/rfyl-guide.png",
        alt: "Run for Your Life guide explaining player states and territory capture",
        caption: "Gameplay onboarding",
      },
    ],
  },
] as const;

type Project = (typeof projects)[number];

function TagList({ items }: { items: readonly string[] }) {
  return (
    <ul className="tags" aria-label="Technologies and skills">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function ProjectGallery() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!selectedProject) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedProject(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      triggerRef.current?.focus();
    };
  }, [selectedProject]);

  const openProject = (project: Project, trigger: HTMLButtonElement) => {
    triggerRef.current = trigger;
    setSelectedProject(project);
  };

  return (
    <>
      <div className="project-grid">
        {projects.map((project) => (
          <button
            className="project-card"
            type="button"
            key={project.number}
            onClick={(event) => openProject(project, event.currentTarget)}
            aria-haspopup="dialog"
            aria-label={`View details for ${project.title}`}
          >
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
              <span className="project-open">
                View details <ArrowUpRight aria-hidden="true" />
              </span>
            </div>
          </button>
        ))}
      </div>

      {selectedProject
        ? createPortal(
            <div
              className="project-modal-backdrop"
              role="presentation"
              onMouseDown={(event) => {
                if (event.target === event.currentTarget)
                  setSelectedProject(null);
              }}
            >
              <section
                className="project-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="project-modal-title"
              >
                <div className="modal-toolbar">
                  <p>
                    {selectedProject.number} / {selectedProject.type}
                  </p>
                  <button
                    ref={closeButtonRef}
                    className="modal-close"
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    aria-label="Close project details"
                  >
                    <X aria-hidden="true" />
                  </button>
                </div>

                <div className="modal-content">
                  <header className="modal-header">
                    <div>
                      <p className="project-status">{selectedProject.status}</p>
                      <h3 id="project-modal-title">{selectedProject.title}</h3>
                      <p className="modal-lead">
                        {selectedProject.description}
                      </p>
                    </div>
                    {selectedProject.href ? (
                      <div className="modal-project-links">
                        {selectedProject.liveHref ? (
                          <a
                            className="modal-project-link"
                            href={selectedProject.liveHref}
                            target="_blank"
                            rel="noreferrer"
                          >
                            {selectedProject.liveLinkLabel}{" "}
                            <ArrowUpRight aria-hidden="true" />
                          </a>
                        ) : null}
                        {selectedProject.href ? (
                          <a
                            className="modal-project-link"
                            href={selectedProject.href}
                            target="_blank"
                            rel="noreferrer"
                          >
                            {selectedProject.linkLabel}{" "}
                            <ArrowUpRight aria-hidden="true" />
                          </a>
                        ) : null}
                      </div>
                    ) : (
                      <span className="modal-coming-soon">
                        Case study coming soon
                      </span>
                    )}
                  </header>

                  {selectedProject.media.length ? (
                    <div className="modal-gallery" aria-label="Project visuals">
                      {selectedProject.media.map((item, index) => (
                        <figure
                          className={
                            index === 0
                              ? "modal-shot modal-shot-main"
                              : "modal-shot"
                          }
                          key={item.src}
                        >
                          <Image
                            src={item.src}
                            alt={item.alt}
                            width={1440}
                            height={900}
                          />
                          <figcaption>{item.caption}</figcaption>
                        </figure>
                      ))}
                    </div>
                  ) : null}

                  <div className="modal-role">
                    <p>My role</p>
                    <h4>{selectedProject.role}</h4>
                  </div>

                  {selectedProject.contributions.length ? (
                    <div className="modal-contributions">
                      {selectedProject.contributions.map((item) => (
                        <section key={item.number}>
                          <span>{item.number}</span>
                          <h4>{item.title}</h4>
                          <p>{item.copy}</p>
                        </section>
                      ))}
                    </div>
                  ) : (
                    <div className="modal-upcoming">
                      <p>
                        The product scope, architecture, and implementation
                        details will be documented here as the project is built.
                      </p>
                    </div>
                  )}

                  <details className="architecture-details">
                    <summary>Technical architecture</summary>
                    <div className="architecture-content">
                      <p>{selectedProject.architecture}</p>
                      <TagList items={selectedProject.architectureTags} />
                    </div>
                  </details>
                </div>
              </section>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
