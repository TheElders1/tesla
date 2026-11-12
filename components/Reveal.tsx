"use client";
import { useEffect, useRef, type ReactNode } from "react";

// Fades a section in once it scrolls into view. Content stays visible if JS is off.
export default function Reveal({ as: Tag = "section", className = "", id, children }: {
  as?: "section" | "div"; className?: string; id?: string; children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    document.documentElement.classList.add("js");
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add("in"); io.disconnect(); }
    }, { threshold: 0.08, rootMargin: "0px 0px 10% 0px" });
    io.observe(el);
    const t = setTimeout(() => el.classList.add("in"), 2500);
    return () => { io.disconnect(); clearTimeout(t); };
  }, []);
  return <Tag ref={ref as never} id={id} className={`reveal ${className}`}>{children}</Tag>;
}
