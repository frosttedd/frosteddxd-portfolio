import { createElement, type ReactNode } from "react";
import { useInView } from "@/hooks/useInView";
import { cn } from "@/utils/cn";

interface RevealProps {
  as?: "div" | "p" | "li" | "header" | "ul";
  className?: string;
  delay?: number;
  children: ReactNode;
}

/** Fades and lifts its children once on first entry. Motion is disabled in CSS for reduced-motion users. */
export function Reveal({ as = "div", className, delay = 0, children }: RevealProps) {
  const [ref, inView] = useInView<HTMLElement>();
  return createElement(
    as,
    {
      ref,
      "data-reveal": "",
      className: cn(inView && "is-visible", className),
      style: delay ? { transitionDelay: `${delay}ms` } : undefined,
    },
    children,
  );
}
