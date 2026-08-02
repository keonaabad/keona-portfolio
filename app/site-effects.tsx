"use client";

import { track } from "@vercel/analytics";
import { ArrowUp } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function SiteEffects() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const sections = [
      ...document.querySelectorAll<HTMLElement>("main section[id]"),
    ];
    const navLinks = [
      ...document.querySelectorAll<HTMLAnchorElement>("[data-nav]"),
    ];
    const navList = document.querySelector<HTMLElement>(".nav-links");
    const navIndicator = document.querySelector<HTMLElement>(".nav-indicator");
    const timeline = document.querySelector<HTMLElement>(".timeline");
    const revealSections = [
      ...document.querySelectorAll<HTMLElement>("main section:not(#top)"),
    ];
    const staggerGroups = [
      [...document.querySelectorAll<HTMLElement>(".timeline-item")],
      [...document.querySelectorAll<HTMLElement>(".project-card")],
      [...document.querySelectorAll<HTMLElement>(".stack-row")],
    ];
    const revealItems = [revealSections, ...staggerGroups].flat();
    const portrait = document.querySelector<HTMLElement>(
      ".hero-portrait-frame",
    );
    const cards = [...document.querySelectorAll<HTMLElement>(".project-card")];

    revealSections.forEach((item) => item.classList.add("reveal-on-scroll"));
    staggerGroups.forEach((group) => {
      group.forEach((item, index) => {
        item.classList.add("reveal-on-scroll");
        item.style.transitionDelay = `${Math.min(index, 5) * 70}ms`;
      });
    });
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(
          (entry) =>
            entry.isIntersecting && entry.target.classList.add("is-visible"),
        ),
      { threshold: 0.12 },
    );
    revealItems.forEach((item) => observer.observe(item));

    function updateScroll() {
      const available =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(available > 0 ? window.scrollY / available : 0);
      setShowTop(window.scrollY > window.innerHeight * 0.7);
      const current =
        [...sections]
          .reverse()
          .find((section) => section.getBoundingClientRect().top <= 180)?.id ??
        "top";
      navLinks.forEach((link) =>
        link.toggleAttribute("data-active", link.hash === `#${current}`),
      );

      if (navIndicator && navList) {
        const activeLink = navLinks.find(
          (link) => link.hash === `#${current}`,
        );
        if (activeLink) {
          const listRect = navList.getBoundingClientRect();
          const linkRect = activeLink.getBoundingClientRect();
          navIndicator.style.transform = `translateX(${
            linkRect.left - listRect.left
          }px)`;
          navIndicator.style.width = `${linkRect.width}px`;
          navIndicator.style.opacity = "1";
        } else {
          navIndicator.style.opacity = "0";
        }
      }

      if (timeline) {
        const rect = timeline.getBoundingClientRect();
        const passed = window.innerHeight * 0.4 - rect.top;
        const ratio =
          rect.height > 0 ? Math.min(1, Math.max(0, passed / rect.height)) : 0;
        timeline.style.setProperty("--timeline-fill", `${ratio * 100}%`);
      }
    }

    function handleTrackedClick(event: MouseEvent) {
      const element = (event.target as HTMLElement).closest<HTMLElement>(
        "[data-track]",
      );
      if (element?.dataset.track) track(element.dataset.track);
    }

    function handlePointer(event: PointerEvent) {
      if (!cursorRef.current || !finePointer) return;
      cursorRef.current.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      cursorRef.current.dataset.visible = "true";
      cursorRef.current.dataset.interactive = String(
        Boolean(
          (event.target as HTMLElement).closest("a, button, .project-card"),
        ),
      );
    }

    function hideCursor() {
      if (cursorRef.current) cursorRef.current.dataset.visible = "false";
    }

    function tiltPortrait(event: PointerEvent) {
      if (!portrait || reduced || !finePointer) return;
      const rect = portrait.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      portrait.style.setProperty("--tilt-x", `${-y * 5}deg`);
      portrait.style.setProperty("--tilt-y", `${x * 5}deg`);
    }

    function resetPortrait() {
      portrait?.style.setProperty("--tilt-x", "0deg");
      portrait?.style.setProperty("--tilt-y", "0deg");
    }

    const cardMoves = new Map<HTMLElement, (event: PointerEvent) => void>();
    cards.forEach((card) => {
      const handler = (event: PointerEvent) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--pointer-x", `${event.clientX - rect.left}px`);
        card.style.setProperty("--pointer-y", `${event.clientY - rect.top}px`);
      };
      cardMoves.set(card, handler);
      card.addEventListener("pointermove", handler);
    });

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);
    document.addEventListener("click", handleTrackedClick);
    window.addEventListener("pointermove", handlePointer, { passive: true });
    document.documentElement.addEventListener("mouseleave", hideCursor);
    portrait?.addEventListener("pointermove", tiltPortrait);
    portrait?.addEventListener("pointerleave", resetPortrait);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
      document.removeEventListener("click", handleTrackedClick);
      window.removeEventListener("pointermove", handlePointer);
      document.documentElement.removeEventListener("mouseleave", hideCursor);
      portrait?.removeEventListener("pointermove", tiltPortrait);
      portrait?.removeEventListener("pointerleave", resetPortrait);
      cardMoves.forEach((handler, card) =>
        card.removeEventListener("pointermove", handler),
      );
    };
  }, []);

  return (
    <>
      <div
        className="scroll-progress"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />
      <div className="cursor-accent" ref={cursorRef} aria-hidden="true" />
      <button
        className="back-to-top"
        type="button"
        data-visible={showTop}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
      >
        <ArrowUp aria-hidden="true" />
      </button>
    </>
  );
}
