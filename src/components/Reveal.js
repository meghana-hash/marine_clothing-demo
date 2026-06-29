"use client";

import useReveal from "@/lib/useReveal";

export default function Reveal({ as: Tag = "div", className = "", delay = 0, children }) {
  const ref = useReveal();
  const delayClass =
    delay === 1
      ? "reveal-delay-1"
      : delay === 2
      ? "reveal-delay-2"
      : delay === 3
      ? "reveal-delay-3"
      : delay === 4
      ? "reveal-delay-4"
      : "";

  return (
    <Tag ref={ref} className={`reveal ${delayClass} ${className}`}>
      {children}
    </Tag>
  );
}
