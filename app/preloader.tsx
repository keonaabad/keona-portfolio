"use client";

import { useEffect, useState } from "react";

const DURATION = 1300;

export function Preloader() {
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduced) {
      setProgress(100);
      setExiting(true);
      const timer = window.setTimeout(() => setVisible(false), 300);
      return () => window.clearTimeout(timer);
    }

    const start = performance.now();
    let frame: number;

    function tick(now: number) {
      const ratio = Math.min(1, (now - start) / DURATION);
      setProgress(Math.round(ratio * 100));
      if (ratio < 1) {
        frame = window.requestAnimationFrame(tick);
      } else {
        setExiting(true);
      }
    }
    frame = window.requestAnimationFrame(tick);

    const timer = window.setTimeout(() => setVisible(false), DURATION + 300);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="preloader" data-exiting={exiting} aria-hidden="true">
      <div className="preloader-mark">
        KA<span className="preloader-dot">.</span>
        <span className="preloader-cursor" />
      </div>
      <div className="preloader-line">
        <div
          className="preloader-line-fill"
          style={{ transform: `scaleX(${progress / 100})` }}
        />
      </div>
      <div className="preloader-percent">
        {String(progress).padStart(3, "0")}%
      </div>
    </div>
  );
}
