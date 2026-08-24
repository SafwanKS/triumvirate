import React from 'react';
import { motion } from 'motion/react';

const variants = {
  up: {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
  },
  down: {
    hidden: { opacity: 0, y: -30 },
    visible: { opacity: 1, y: 0 },
  },
  left: {
    hidden: { opacity: 0, x: -40 },
    visible: { opacity: 1, x: 0 },
  },
  right: {
    hidden: { opacity: 0, x: 40 },
    visible: { opacity: 1, x: 0 },
  },
  fade: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
  scale: {
    hidden: { opacity: 0, scale: 0.94 },
    visible: { opacity: 1, scale: 1 },
  },
};

/**
 * AnimatedSection — wraps any element with a scroll-triggered reveal animation.
 *
 * @param {React.ReactNode}  children
 * @param {'div'|'section'}  as          - HTML tag to render (default: 'section')
 * @param {'up'|'down'|'left'|'right'|'fade'|'scale'} direction - animation direction
 * @param {number}           delay       - delay in seconds before animation starts
 * @param {number}           duration    - animation duration in seconds
 * @param {string}           className   - extra CSS classes
 * @param {string}           id          - element id
 * @param {object}           style       - inline style
 */
export default function AnimatedSection({
  children,
  as = 'section',
  direction = 'up',
  delay = 0,
  duration = 0.6,
  className = '',
  id,
  style,
  ...rest
}) {
  const Tag = motion[as];
  const chosen = variants[direction] ?? variants.up;

  return (
    <Tag
      id={id}
      className={className}
      style={style}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={chosen}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/**
 * Stagger container — triggers staggered child animations on mount/inView.
 * Each immediate child should use AnimatedItem.
 */
export function StaggerContainer({
  children,
  as = 'div',
  stagger = 0.1,
  delay = 0,
  className = '',
  id,
  style,
  ...rest
}) {
  const Tag = motion[as];
  return (
    <Tag
      id={id}
      className={className}
      style={style}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/**
 * AnimatedItem — a child element inside a StaggerContainer.
 * Animates from below when the parent container enters viewport.
 */
export function AnimatedItem({
  children,
  as = 'div',
  direction = 'up',
  className = '',
  style,
  duration = 0.55,
  ...rest
}) {
  const Tag = motion[as];
  const chosen = variants[direction] ?? variants.up;
  return (
    <Tag
      className={className}
      style={style}
      variants={chosen}
      transition={{ duration, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
