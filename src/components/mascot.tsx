import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/** Senti, the friendly shield. Colors come from the design tokens in styles.css. */
export function Mascot({ className = "" }: { className?: string }) {
  return (
    <svg className={`mascot ${className}`} viewBox="0 0 200 228" aria-hidden="true">
      <path
        className="mascot-shadow"
        d="M100 22c30 18 58 22 80 22v74c0 52-36 86-80 102-44-16-80-50-80-102V44c22 0 50-4 80-22z"
      />
      <path
        className="mascot-body"
        d="M100 10c30 18 58 22 80 22v74c0 52-36 86-80 102-44-16-80-50-80-102V32c22 0 50-4 80-22z"
      />
      <path
        className="mascot-belly"
        d="M100 34c22 12 42 16 58 17v55c0 38-26 64-58 77-32-13-58-39-58-77V51c16-1 36-5 58-17z"
      />
      <g className="mascot-eyes">
        <ellipse className="mascot-eye" cx="72" cy="96" rx="23" ry="27" />
        <ellipse className="mascot-eye" cx="128" cy="96" rx="23" ry="27" />
        <circle className="mascot-pupil" cx="77" cy="100" r="11.5" />
        <circle className="mascot-pupil" cx="123" cy="100" r="11.5" />
        <circle className="mascot-glint" cx="81" cy="95" r="4" />
        <circle className="mascot-glint" cx="127" cy="95" r="4" />
      </g>
      <circle className="mascot-cheek" cx="52" cy="132" r="9" />
      <circle className="mascot-cheek" cx="148" cy="132" r="9" />
      <path className="mascot-smile" d="M82 140q18 18 36 0" />
    </svg>
  );
}

export function SentinelMark() {
  return (
    <svg className="logo-mark" viewBox="0 0 48 48" aria-hidden="true">
      <path
        className="mascot-shadow"
        d="M24 6c7 4 13 5 18 5v15c0 11-8 18-18 21C14 44 6 37 6 26V11c5 0 11-1 18-5z"
      />
      <path
        className="mascot-body"
        d="M24 3c7 4 13 5 18 5v15c0 11-8 18-18 21C14 41 6 34 6 23V8c5 0 11-1 18-5z"
      />
      <ellipse className="mascot-eye" cx="17.5" cy="21" rx="5.5" ry="6.5" />
      <ellipse className="mascot-eye" cx="30.5" cy="21" rx="5.5" ry="6.5" />
      <circle className="mascot-pupil" cx="18.8" cy="22" r="2.8" />
      <circle className="mascot-pupil" cx="29.2" cy="22" r="2.8" />
    </svg>
  );
}

/** Pops its children in the first time they scroll into view. Content already on screen is never hidden. */
export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "pending" | "shown">("idle");
  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (node.getBoundingClientRect().top < window.innerHeight * 0.92) return;
    setState("pending");
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setState("shown");
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  const style: CSSProperties = delay ? { animationDelay: `${delay}ms` } : {};
  return (
    <div
      ref={ref}
      style={style}
      className={`${className} ${state === "pending" ? "reveal-pending" : state === "shown" ? "reveal-shown" : ""}`}
    >
      {children}
    </div>
  );
}
