import { motion } from "framer-motion";
import ButtonLink from "./ButtonLink.jsx";
import { Icon } from "../utils/icons.jsx";

export default function SummaryCard({ icon, title, text, to, children }) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 280, damping: 22 }}
      className="neo-card flex min-h-[250px] flex-col justify-between gap-7"
    >
      <div className="space-y-4">
        <div className="icon-tile">
          <Icon name={icon} />
        </div>
        <div>
          <h2 className="card-title">{title}</h2>
          <p className="card-copy">{text}</p>
        </div>
        {children}
      </div>
      <ButtonLink to={to} variant="ghost">View More</ButtonLink>
    </motion.article>
  );
}