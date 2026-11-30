import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  User,
  Briefcase,
  Terminal,
  Images,
  Cpu,
} from 'lucide-react';
import { soundEngine } from '../../utils/soundEngine';

export const DOCK_VIEWS = [
  { id: 'core', label: '01 · Core ID', icon: User, note: 0 },
  { id: 'shukla', label: '02 · Shukla Ent.', icon: Briefcase, note: 1 },
  { id: 'labs', label: '03 · Labs & CLI', icon: Terminal, note: 2 },
  { id: 'archive', label: '04 · Visuals', icon: Images, note: 3 },
  { id: 'matrix', label: '05 · Matrix & Contact', icon: Cpu, note: 4 },
];

function DockItem({ item, active, mouseX, onSelect }) {
  const ref = useRef(null);
  const Icon = item.icon;

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthSync = useTransform(distance, [-120, 0, 120], [44, 62, 44]);
  const width = useSpring(widthSync, { mass: 0.1, stiffness: 180, damping: 14 });

  return (
    <motion.button
      ref={ref}
      style={{ width, height: width }}
      onClick={() => {
        soundEngine.playNav();
        onSelect(item.id);
      }}
      onMouseEnter={() => soundEngine.playNote(item.note)}
      className={`group relative rounded-2xl flex items-center justify-center transition-colors cursor-pointer ${
        active
          ? 'bg-gradient-to-tr from-cyan-400/30 to-indigo-500/30 border border-cyan-300/50 text-white shadow-[0_0_25px_rgba(56,189,248,0.35)]'
          : 'bg-white/8 hover:bg-white/14 border border-white/12 text-slate-300 hover:text-white'
      }`}
    >
      <Icon className="w-5 h-5" />

      {/* Floating Tooltip */}
      <span className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-lg glass-pill text-[11px] font-mono text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
        {item.label}
      </span>

      {/* Active Dot */}
      {active && (
        <motion.span
          layoutId="dock-dot"
          className="absolute -bottom-1.5 w-1.5 h-1.5 rounded-full bg-cyan-300 shadow-[0_0_8px_#67e8f9]"
        />
      )}
    </motion.button>
  );
}

export default function Dock({ activeView, onSelect }) {
  const mouseX = useMotionValue(Infinity);

  return (
    <motion.div
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="fixed bottom-4 left-0 right-0 z-40 flex justify-center px-4 pointer-events-none"
    >
      <div
        onMouseMove={(e) => mouseX.set(e.pageX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="vision-glass pointer-events-auto flex items-end gap-2.5 sm:gap-3 px-4 py-2.5 rounded-3xl"
      >
        {DOCK_VIEWS.map((item) => (
          <DockItem
            key={item.id}
            item={item}
            active={activeView === item.id}
            mouseX={mouseX}
            onSelect={onSelect}
          />
        ))}
      </div>
    </motion.div>
  );
}
