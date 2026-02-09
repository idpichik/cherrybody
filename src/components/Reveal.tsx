"use client";

import React, { useEffect, useRef, useState } from "react";

type Props<T extends keyof JSX.IntrinsicElements = "div"> = {
  as?: T;
  className?: string;
  delay?: number;
  children: React.ReactNode;
};

export default function Reveal<T extends keyof JSX.IntrinsicElements = "div">({
  as,
  className = "",
  delay = 0,
  children,
}: Props<T>) {
  const Tag = (as ?? "div") as any;
  const ref = useRef<HTMLElement | null>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setShow(true);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setShow(true);
            io.disconnect();
            break;
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -10% 0px" }
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as any}
      className={`reveal ${show ? "is-in" : ""} ${className}`.trim()}
      style={{ ["--d" as any]: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}
