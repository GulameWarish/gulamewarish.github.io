import { useRef } from 'react';
import { motion } from 'framer-motion';
import { soundEngine } from '../utils/soundEngine';

export default function GlassCard({
  children,
  className = '',
  onClick,
  hoverSound = true,
  delay = 0,
  as = 'div',
}) {
  const ref = useRef(null);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    ref.current.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  const Component = motion[as] || motion.div;

  return (
    <Component
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => {
        if (hoverSound) soundEngine.playHover();
      }}
      onClick={(e) => {
        if (onClick) {
          soundEngine.playClick();
          onClick(e);
        }
      }}
      className={`glass-card glass-spotlight rounded-2xl ${className}`}
    >
      <div className="relative z-10 h-full">{children}</div>
    </Component>
  );
}
