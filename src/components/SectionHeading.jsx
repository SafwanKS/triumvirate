import React from 'react';
import { motion } from 'motion/react';

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariant = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

export default function SectionHeading({ 
  eyebrow, 
  title, 
  description, 
  center = false, 
  dark = false,
  goldEyebrow = false,
  id
}) {
  return (
    <motion.div
      className={`section-header ${center ? 'text-center' : ''}`}
      id={id}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      {eyebrow && (
        <motion.span className={`eyebrow ${goldEyebrow ? 'gold' : ''}`} variants={itemVariant}>
          {eyebrow}
        </motion.span>
      )}
      <motion.h2 variants={itemVariant}>{title}</motion.h2>
      {description && (
        <motion.p className="section-desc" variants={itemVariant}>{description}</motion.p>
      )}
    </motion.div>
  );
}
