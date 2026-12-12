import type { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  variant?: "default" | "soft";
  className?: string;
};

export default function Card({ children, variant = "default", className = "" }: CardProps) {
  return <div className={`card card--${variant} ${className}`.trim()}>{children}</div>;
}