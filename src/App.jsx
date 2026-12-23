import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Command, Palette, Radio, Volume2, VolumeX } from 'lucide-react';
import BootSequence from './components/spatial/BootSequence';
import Dock, { DOCK_VIEWS } from './components/spatial/Dock';
import CoreView from './components/spatial/CoreView';
import ShuklaView from './components/spatial/ShuklaView';
import ProjectsTerminalView from './components/spatial/ProjectsTerminalView';
import GalleryView from './components/spatial/GalleryView';
import MatrixContactView from './components/spatial/MatrixContactView';
import CommandPalette from './components/CommandPalette';
import ProjectModal from './components/ProjectModal';
import { soundEngine } from './utils/soundEngine';

const THEMES = {
  cryo: {
    name: 'Cryo Glass',
    blob1: 'bg-cyan-500/22',
    blob2: 'bg-indigo-600/22',
    blob3: 'bg-emerald-500/16',
    dot: 'bg-cyan-400',
  },
  nebula: {
    name: 'Nebula Prism',
    blob1: 'bg-fuchsia-500/22',
    blob2: 'bg-violet-600/24',
    blob3: 'bg-cyan-500/18',
    dot: 'bg-fuchsia-400',
  },
  solar: {
    name: 'Emerald Aura',
    blob1: 'bg-emerald-500/22',
    blob2: 'bg-teal-600/22',
    blob3: 'bg-sky-500/18',
    dot: 'bg-emerald-400',
  },
};

export default function App() {
  const [booted, setBooted] = useState(false);
  const [activeView, setActiveView] = useState('core');
  const [themeKey, setThemeKey] = useState('cryo');
  const [soundEnabled, setSoundEnabled] = useState(() => soundEngine.isEnabled());
  const [ambientOn, setAmbientOn] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [clock, setClock] = useState('');

  // Live IST Clock
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setClock(
        now.toLocaleTimeString('en-IN', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        })
      );
    };
    updateClock();
    const id = setInterval(updateClock, 15000);
    return () => clearInterval(id);
  }, []);

  // Keyboard shortcuts: Ctrl+K, Escape, Left/Right arrows
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => {
          const next = !prev;
          if (next) soundEngine.playModalOpen();
          else soundEngine.playModalClose();
          return next;
        });
      } else if (e.key === 'Escape') {
        setPaletteOpen(false);
        setSelectedProject(null);
      } else if (
        !paletteOpen &&
        !selectedProject &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        if (e.key === 'ArrowRight') {
          const idx = DOCK_VIEWS.findIndex((v) => v.id === activeView);
          const next = DOCK_VIEWS[(idx + 1) % DOCK_VIEWS.length].id;
          soundEngine.playNav();
          setActiveView(next);
        } else if (e.key === 'ArrowLeft') {
          const idx = DOCK_VIEWS.findIndex((v) => v.id === activeView);
          const prev = DOCK_VIEWS[(idx - 1 + DOCK_VIEWS.length) % DOCK_VIEWS.length].id;
          soundEngine.playNav();
          setActiveView(prev);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeView, paletteOpen, selectedProject]);

  const handleToggleSound = () => {
    const next = !soundEnabled;
    soundEngine.setEnabled(next);
    setSoundEnabled(next);
    if (!next) setAmbientOn(false);
    else soundEngine.playSuccess();
  };

  const handleToggleAmbient = () => {
    const active = soundEngine.toggleAmbient();
    setAmbientOn(active);
    if (active) setSoundEnabled(true);
    soundEngine.playClick();
  };

  const cycleTheme = () => {
    const keys = Object.keys(THEMES);
    const next = keys[(keys.indexOf(themeKey) + 1) % keys.length];
    soundEngine.playNav();
    setThemeKey(next);
  };

  const theme = THEMES[themeKey];

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#03060f] text-slate-100">
      {/* Boot Kernel */}
      <AnimatePresence>
        {!booted && <BootSequence onComplete={() => setBooted(true)} />}
      </AnimatePresence>

      {/* Dynamic Spatial Aurora Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 transition-colors duration-700">
        <div
          className={`absolute -top-40 -left-32 w-[560px] h-[560px] rounded-full ${theme.blob1} blur-[135px] animate-aurora-1 transition-colors duration-700`}
        />
        <div
          className={`absolute top-1/3 -right-32 w-[540px] h-[540px] rounded-full ${theme.blob2} blur-[145px] animate-aurora-2 transition-colors duration-700`}
        />
        <div
          className={`absolute -bottom-40 left-1/3 w-[520px] h-[520px] rounded-full ${theme.blob3} blur-[135px] animate-aurora-3 transition-colors duration-700`}
        />
        <div className="absolute inset-0 bg-grid-pattern opacity-75" />
      </div>

      {/* Top VisionOS Glass Status Bar */}
      <header className="fixed top-3 left-0 right-0 z-40 px-4 pointer-events-none">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-2">
          <div className="vision-glass pointer-events-auto px-3.5 py-1.5 rounded-full flex items-center gap-2.5 text-xs font-mono">
            <span className={`w-2 h-2 rounded-full ${theme.dot} animate-pulse`} />
            <span className="font-semibold text-white">GW.OS</span>
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/10 text-cyan-300">v0.1β</span>
            <span className="hidden sm:inline text-slate-400">·</span>
            <span className="hidden sm:inline text-slate-300">Gulame Warish</span>
          </div>

          <div className="vision-glass pointer-events-auto px-2.5 py-1.5 rounded-full flex items-center gap-1.5 text-xs font-mono">
            <span className="hidden md:inline text-slate-400 px-2">{clock}</span>

            <button
              onClick={cycleTheme}
              onMouseEnter={() => soundEngine.playHover()}
              title={`Theme: ${theme.name} (Click to switch)`}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/8 hover:bg-white/15 text-slate-200 transition-colors cursor-pointer"
            >
              <Palette className="w-3.5 h-3.5 text-cyan-300" />
              <span className="hidden sm:inline text-[11px]">{theme.name}</span>
            </button>

            <button
              onClick={handleToggleSound}
              onMouseEnter={() => soundEngine.playHover()}
              title={soundEnabled ? 'Mute UI Sound FX' : 'Enable UI Sound FX'}
              className={`p-1.5 rounded-full transition-colors cursor-pointer ${
                soundEnabled
                  ? 'text-cyan-300 bg-cyan-400/15'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {soundEnabled ? (
                <Volume2 className="w-3.5 h-3.5" />
              ) : (
                <VolumeX className="w-3.5 h-3.5" />
              )}
            </button>

            <button
              onClick={handleToggleAmbient}
              onMouseEnter={() => soundEngine.playHover()}
              title={ambientOn ? 'Stop Ambient Synth' : 'Play Ambient Glass Synth'}
              className={`p-1.5 rounded-full transition-colors cursor-pointer ${
                ambientOn
                  ? 'text-emerald-300 bg-emerald-400/15'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Radio className={`w-3.5 h-3.5 ${ambientOn ? 'animate-pulse' : ''}`} />
            </button>

            <button
              onClick={() => {
                soundEngine.playModalOpen();
                setPaletteOpen(true);
              }}
              onMouseEnter={() => soundEngine.playHover()}
              className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 text-slate-200 cursor-pointer"
            >
              <Command className="w-3 h-3 text-cyan-300" />
              <span className="text-[11px]">K</span>
            </button>
          </div>
        </div>
      </header>

      {/* Modals */}
      <CommandPalette
        open={paletteOpen}
        onClose={() => {
          soundEngine.playModalClose();
          setPaletteOpen(false);
        }}
        onNavigate={(v) => setActiveView(v)}
        onToggleSound={handleToggleSound}
        soundEnabled={soundEnabled}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Spatial Viewport */}
      <main className="relative z-10 px-4 sm:px-6 lg:px-8 pt-16 pb-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeView}
            initial={{ opacity: 0, y: 18, scale: 0.985, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -14, scale: 0.985, filter: 'blur(6px)' }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
          >
            {activeView === 'core' && (
              <CoreView onNavigate={setActiveView} ambientOn={ambientOn} />
            )}
            {activeView === 'shukla' && <ShuklaView />}
            {activeView === 'labs' && (
              <ProjectsTerminalView onSelectProject={setSelectedProject} />
            )}
            {activeView === 'archive' && <GalleryView />}
            {activeView === 'matrix' && <MatrixContactView />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Magnetic VisionOS Dock */}
      <Dock activeView={activeView} onSelect={setActiveView} />
    </div>
  );
}
