import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router-dom";

type Variant = "primary" | "lemon" | "ghost";
type Size = "md" | "lg";

type BaseProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  tabIndex?: number; // <-- Added this to fix the error
};

type ButtonAsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { to?: undefined };

type ButtonAsLink = BaseProps & { to: string };

type ButtonProps = ButtonAsButton | ButtonAsLink;

export default function Button(props: ButtonProps) {
  const {
    children,
    variant = "primary",
    size = "md",
    className = "",
    ...rest
  } = props;

  const classes = `btn btn--${variant} btn--${size} ${className}`.trim();

  // Render as Link when `to` prop is present
  if ("to" in props && props.to) {
    return (
      <Link 
        to={props.to} 
        className={classes} 
        tabIndex={props.tabIndex} // <-- Passed to Link
      >
        {children}
      </Link>
    );
  }

  // Otherwise render as button
  return (
    <button className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}