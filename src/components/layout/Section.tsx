import type { ReactNode } from "react";
import { motion } from "framer-motion";

interface SectionProps {
  id?: string;
  title?: string;
  children: ReactNode;
  containerClass?: string;
}

export default function Section({ id, title, children, containerClass = "" }: SectionProps) {
  return (
    <motion.section
      id={id}
      className="content-section"
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className={`container ${containerClass}`}>
        {title && <h2 className="section-title">{title}</h2>}
        {children}
      </div>
    </motion.section>
  );
}
