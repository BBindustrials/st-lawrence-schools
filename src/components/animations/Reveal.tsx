import type { ReactNode } from "react"; // <-- Added 'type'
import { useReveal } from "../../hooks/useReveal";

type RevealProps = {
  children: ReactNode;
  /** Stagger delay in ms — useful for card grids */
  delay?: number;
  /** Animation direction */
  direction?: "up" | "left" | "right" | "fade";
  /** Optional className for layout wrappers */
  className?: string;
};

export default function Reveal({
  children,
  delay = 0,
  direction = "up",
  className = "",
}: RevealProps) {
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`reveal reveal--${direction} ${isVisible ? "is-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}