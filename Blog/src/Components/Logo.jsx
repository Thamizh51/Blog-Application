import { Feather } from "lucide-react";

export function Logo({ title = "Blogify" }) {
  return (
    <span className="brand" aria-label={title}>
      <span className="brand__mark"><Feather size={18} strokeWidth={2.3} /></span>
      <span>{title}</span>
    </span>
  );
}
