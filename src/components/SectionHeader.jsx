import { motion } from "framer-motion";

export default function SectionHeader({ eyebrow, title, description, centered = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45 }}
      className={centered ? "section-header mx-auto text-center" : "section-header"}
    >
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1>{title}</h1>
      {description && <p className="section-copy">{description}</p>}
    </motion.div>
  );
}