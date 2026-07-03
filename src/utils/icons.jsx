import { icons } from "./iconMap.js";

export function Icon({ name, className = "h-5 w-5", ...props }) {
  const Component = icons[name] || icons.Sparkles;
  return <Component className={className} aria-hidden="true" {...props} />;
}
