import { Link } from "react-router-dom";
import { Icon } from "../utils/icons.jsx";

export default function ButtonLink({ to, href, children, variant = "primary", icon = "ChevronRight", className = "", ...props }) {
  const classes = `btn btn-${variant} ${className}`;
  const content = (
    <>
      <span>{children}</span>
      {icon && <Icon name={icon} className="h-4 w-4" />}
    </>
  );

  if (href) {
    return (
      <a className={classes} href={href} target="_blank" rel="noopener noreferrer" {...props}>
        {content}
      </a>
    );
  }

  return (
    <Link className={classes} to={to} {...props}>
      {content}
    </Link>
  );
}