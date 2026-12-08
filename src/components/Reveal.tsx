import React from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

export const ARCHITECTURAL_EASE = [0.16, 1, 0.3, 1] as const;

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  distance?: number;
  className?: string;
}

export const ArchitecturalReveal: React.FC<RevealProps> = ({
  children,
  delay = 0,
  direction = 'up',
  distance = 32,
  className = '',
}) => {
  const getInitialOffset = () => {
    switch (direction) {
      case 'up':
        return { y: distance, x: 0 };
      case 'down':
        return { y: -distance, x: 0 };
      case 'left':
        return { x: distance, y: 0 };
      case 'right':
        return { x: -distance, y: 0 };
      case 'none':
        return { x: 0, y: 0 };
    }
  };

  const offset = getInitialOffset();

  return (
    <motion.div
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.8,
        delay,
        ease: ARCHITECTURAL_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * Editorial curtain-mask reveal: content rises smoothly out of a clipped frame
 */
export const MaskReveal: React.FC<{
  children: React.ReactNode;
  delay?: number;
  className?: string;
}> = ({ children, delay = 0, className = '' }) => {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: '105%', opacity: 0.2 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: 0.85,
          delay,
          ease: ARCHITECTURAL_EASE,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
};

/**
 * Hairline architectural rule that draws horizontally across on scroll
 */
export const DraftingLine: React.FC<{
  delay?: number;
  className?: string;
}> = ({ delay = 0, className = 'bg-stone-200' }) => {
  return (
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.9, delay, ease: ARCHITECTURAL_EASE }}
      style={{ transformOrigin: 'left' }}
      className={`h-[1px] w-full ${className}`}
    />
  );
};

/**
 * Top viewport drafting progress line synced to scroll position
 */
export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX, transformOrigin: '0% 50%' }}
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] bg-amber-600 z-50 pointer-events-none"
    />
  );
};

export const PageTransitionWrapper: React.FC<{
  routeKey: string;
  children: React.ReactNode;
}> = ({ routeKey, children }) => {
  return (
    <motion.div
      key={routeKey}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.5, ease: ARCHITECTURAL_EASE }}
    >
      {children}
    </motion.div>
  );
};
