"use client";

import React, { useEffect, useRef, useState } from "react";

type RevealProps<T extends React.ElementType = "div"> = {
  as?: T;
  className?: string;
  delay?: number;
  children: React.ReactNode;
} & Omit<React.ComponentPropsWithoutRef<T>, "as" | "children" | "className">;

export default function Reveal<T extends React.ElementType = "div">({
  as,
  className = "",
  delay = 0,
  children,
  style,
  ...rest
}: RevealProps<T>) {
  const Comp = (as ?? "div") as React.ElementType;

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

  const mergedStyle = {
    ...(style as React.CSSProperties),
    ["--d" as any]: `${delay}ms`,
  } as React.CSSProperties;

  return (
    <Comp
      ref={ref as any}
      className={`reveal ${show ? "is-in" : ""} ${className}`.trim()}
      style={mergedStyle}
      {...(rest as any)}
    >
      {children}
    </Comp>
  );
}
