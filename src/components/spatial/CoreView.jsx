import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Package,
  Sparkles,
  Terminal,
  Trophy,
  Briefcase,
  GraduationCap,
} from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import { soundEngine } from '../../utils/soundEngine';

export default function CoreView({ onNavigate, ambientOn }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [copied, setCopied] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = ((y - rect.height / 2) / rect.height) * -14;
    const ry = ((x - rect.width / 2) / rect.width) * 14;
    setTilt({ rx, ry });
    cardRef.current.style.setProperty('--holo-x', `${x}px`);
    cardRef.current.style.setProperty('--holo-y', `${y}px`);
  };

  const handleCopyNpm = () => {
    navigator.clipboard?.writeText('npm i @gulamewarish/gwui');
    soundEngine.playSuccess();
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="min-h-[calc(100vh-9.5rem)] flex items-center justify-center py-4">
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left: Spatial Identity & Quick Launch */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 space-y-6"
        >
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full glass-pill text-xs font-mono text-cyan-200">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <span>{PROFILE.availability}</span>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-mono uppercase tracking-[0.25em] text-cyan-300">
              Spatial Engineering Workstation · GW.OS
            </p>
            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.05]">
              <span className="text-white">Gulame </span>
              <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-indigo-400 bg-clip-text text-transparent">
                Warish
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 font-medium">
              Software Engineer @ Shukla Enterprises · Full-Stack Architect
            </p>
          </div>

          <p className="text-sm sm:text-base text-slate-300/90 leading-relaxed max-w-2xl">
            {PROFILE.summary}
          </p>

          {/* Interactive Action Row */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => {
                soundEngine.playNav();
                onNavigate('shukla');
              }}
              onMouseEnter={() => soundEngine.playHover()}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-cyan-400 to-indigo-500 text-slate-950 font-semibold text-sm shadow-[0_12px_32px_-8px_rgba(34,211,238,0.55)] hover:scale-[1.02] transition-transform cursor-pointer"
            >
              <Briefcase className="w-4 h-4" />
              <span>Shukla Enterprises Portal</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => {
                soundEngine.playNav();
                onNavigate('labs');
              }}
              onMouseEnter={() => soundEngine.playHover()}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl glass-pill text-sm font-medium text-white hover:bg-white/12 transition-colors cursor-pointer"
            >
              <Terminal className="w-4 h-4 text-cyan-300" />
              <span>Open Labs & CLI</span>
            </button>

            <button
              onClick={handleCopyNpm}
              onMouseEnter={() => soundEngine.playHover()}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl glass-pill text-xs font-mono text-slate-200 hover:border-cyan-400/40 transition-colors cursor-pointer"
            >
              <Package className="w-3.5 h-3.5 text-emerald-400" />
              <span>npm i @gulamewarish/gwui</span>
              {copied ? (
                <Check className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-slate-400" />
              )}
            </button>
          </div>

          {/* 4 Spatial Telemetry Pills */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            {[
              { label: 'Production', val: '2+ Sites', icon: Briefcase, view: 'shukla' },
              { label: 'LeetCode', val: '250+ DSA', icon: Trophy, view: 'matrix' },
              { label: 'Open Source', val: '@gwui', icon: Package, view: 'labs' },
              { label: 'MCA 2026', val: '81.1%', icon: GraduationCap, view: 'archive' },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  onClick={() => {
                    soundEngine.playNav();
                    onNavigate(item.view);
                  }}
                  onMouseEnter={() => soundEngine.playNote(idx)}
                  className="glass-card rounded-2xl p-3.5 text-left cursor-pointer group"
                >
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                    <span>{item.label}</span>
                    <Icon className="w-3.5 h-3.5 text-cyan-300 group-hover:scale-110 transition-transform" />
                  </div>
                  <p className="text-lg font-bold text-white mt-1 font-display">{item.val}</p>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Right: 3D Holographic Engineering Pass */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-5 flex justify-center"
          style={{ perspective: 1100 }}
        >
          <motion.div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
            onMouseEnter={() => soundEngine.playHover()}
            animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
            transition={{ type: 'spring', stiffness: 220, damping: 18 }}
            className="relative w-80 sm:w-[360px] vision-glass rounded-[2rem] p-4 overflow-hidden select-none"
          >
            {/* Holographic foil overlay */}
            <div className="holo-foil pointer-events-none absolute inset-0 z-20 transition-opacity duration-300" />

            {/* Top Pass Header */}
            <div className="flex items-center justify-between text-[11px] font-mono text-slate-300 mb-3 px-1">
              <span className="flex items-center gap-1.5 text-cyan-300">
                <Sparkles className="w-3.5 h-3.5" />
                ENGINEER PASS // 001
              </span>
              <span className="px-2 py-0.5 rounded-full bg-white/10 text-[10px]">
                {ambientOn ? 'AUDIO LIVE' : 'INTERACTIVE 3D'}
              </span>
            </div>

            {/* Portrait with Audio-Reactive Halo */}
            <div className="relative rounded-[1.5rem] overflow-hidden aspect-[4/4.3] border border-white/15">
              <img
                src={PROFILE.photos.hero}
                alt="Gulame Warish"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#03060f]/90 via-transparent to-transparent" />

              {/* Audio Visualizer Bars over portrait bottom */}
              <div className="absolute bottom-3 left-3 right-3 glass-panel rounded-xl p-3 flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-mono text-cyan-300">SHUKLA ENTERPRISES</p>
                  <p className="text-sm font-bold text-white">Gulame Warish</p>
                </div>
                <div className="flex items-end gap-1 h-5">
                  {[0.4, 0.9, 0.6, 1, 0.5].map((h, i) => (
                    <motion.span
                      key={i}
                      animate={{
                        scaleY: ambientOn ? [h, 1, 0.3, h] : [h * 0.5, h * 0.85, h * 0.5],
                      }}
                      transition={{
                        repeat: Infinity,
                        duration: ambientOn ? 0.6 + i * 0.12 : 1.8 + i * 0.2,
                        ease: 'easeInOut',
                      }}
                      className="w-1 h-5 origin-bottom rounded-full bg-gradient-to-t from-cyan-400 to-indigo-400"
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Pass Footer */}
            <div className="mt-3 px-1 flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span>LOC: SITAMARHI, IN</span>
              <span className="text-emerald-300">STATUS: READY TO SHIP</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
