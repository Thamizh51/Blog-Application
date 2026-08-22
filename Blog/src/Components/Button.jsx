import { ArrowUpRight } from "lucide-react";

export function Button({ title, children, variant = "primary", className = "", type = "button", as: Component = "button", ...props }) {
  return (
    <Component {...(Component === "button" ? { type, ...props } : props)} className={`button button--${variant} ${className}`}>
      <span>{children || title}</span>
      {variant !== "text" && <ArrowUpRight size={16} strokeWidth={2.4} aria-hidden="true" />}
    </Component>
  );
}

export function SlidingUnderline({ title, active = false }) {
  return <span className={`nav-link__label ${active ? "is-active" : ""}`}>{title}</span>;
}
