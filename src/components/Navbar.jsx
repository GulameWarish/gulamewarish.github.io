import { motion } from 'framer-motion';
import { Command, Volume2, VolumeX, Radio } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

const NAV_ITEMS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({
  activeSection,
  soundEnabled,
  onToggleSound,
  ambientOn,
  onToggleAmbient,
  onOpenPalette,
}) {
  const scrollTo = (id) => {
    soundEngine.playNav();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none"
    >
      <nav className="glass-panel pointer-events-auto flex items-center gap-1.5 sm:gap-2 px-3 py-2 rounded-full max-w-full overflow-x-auto">
        {/* Monogram */}
        <button
          onClick={() => scrollTo('hero')}
          onMouseEnter={() => soundEngine.playHover()}
          className="flex items-center gap-2 px-2.5 py-1 rounded-full hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
        >
          <span className="w-6 h-6 rounded-full bg-gradient-to-tr from-cyan-400 to-indigo-500 flex items-center justify-center text-[11px] font-bold text-slate-950 font-mono">
            GW
          </span>
          <span className="hidden md:inline text-xs font-semibold tracking-wide text-slate-200">
            Warish
          </span>
        </button>

        <div className="h-4 w-px bg-white/15 hidden sm:block" />

        {/* Section Links */}
        <div className="flex items-center gap-0.5 sm:gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                onMouseEnter={() => soundEngine.playHover()}
                className={`relative px-2.5 sm:px-3 py-1.5 text-xs font-medium rounded-full transition-colors cursor-pointer shrink-0 ${
                  isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-white/14 border border-white/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="h-4 w-px bg-white/15" />

        {/* Controls: Sound FX, Ambient Synth, Command Palette */}
        <div className="flex items-center gap-1 shrink-0">
          <button
            onClick={onToggleSound}
            onMouseEnter={() => soundEngine.playHover()}
            title={soundEnabled ? 'Mute UI Sound FX' : 'Enable UI Sound FX'}
            className={`p-1.5 rounded-full transition-colors cursor-pointer ${
              soundEnabled
                ? 'text-cyan-300 bg-cyan-400/15 hover:bg-cyan-400/25'
                : 'text-slate-400 hover:text-slate-200 hover:bg-white/10'
            }`}
          >
            {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
          </button>

          <button
            onClick={onToggleAmbient}
            onMouseEnter={() => soundEngine.playHover()}
            title={ambientOn ? 'Stop Ambient Synth' : 'Play Ambient Glass Synth'}
            className={`p-1.5 rounded-full transition-colors cursor-pointer ${
              ambientOn
                ? 'text-emerald-300 bg-emerald-400/15 hover:bg-emerald-400/25'
                : 'text-slate-400 hover:text-slate-200 hover:bg-white/10'
            }`}
          >
            <Radio className={`w-3.5 h-3.5 ${ambientOn ? 'animate-pulse' : ''}`} />
          </button>

          <button
            onClick={onOpenPalette}
            onMouseEnter={() => soundEngine.playHover()}
            title="Open Command Palette (Ctrl+K)"
            className="hidden sm:flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-mono text-slate-300 bg-white/8 hover:bg-white/15 border border-white/10 transition-colors cursor-pointer"
          >
            <Command className="w-3 h-3 text-cyan-300" />
            <span>K</span>
          </button>
        </div>
      </nav>
    </motion.header>
  );
}
