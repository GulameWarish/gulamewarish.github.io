import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Briefcase,
  CheckCircle2,
  ExternalLink,
  Globe,
  Layers,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { EXPERIENCE } from '../../data/portfolioData';
import { soundEngine } from '../../utils/soundEngine';

export default function ShuklaView() {
  const exp = EXPERIENCE[0];
  const [activeSiteIdx, setActiveSiteIdx] = useState(0);
  const site = exp.deployments[activeSiteIdx];

  return (
    <div className="min-h-[calc(100vh-9.5rem)] flex items-center justify-center py-4">
      <div className="w-full max-w-6xl space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-cyan-300">
              02 · Production Engineering · Industry
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-1 flex items-center gap-3">
              <span>{exp.company}</span>
              <span className="text-xs font-mono px-3 py-1 rounded-full bg-emerald-400/15 text-emerald-300 border border-emerald-400/30">
                {exp.role}
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5 p-1.5 rounded-2xl glass-pill self-start">
            {exp.deployments.map((dep, idx) => (
              <button
                key={dep.name}
                onClick={() => {
                  soundEngine.playNav();
                  setActiveSiteIdx(idx);
                }}
                onMouseEnter={() => soundEngine.playHover()}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer flex items-center gap-2 ${
                  activeSiteIdx === idx
                    ? 'bg-white/15 text-white border border-white/25'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Globe className="w-3.5 h-3.5 text-cyan-300" />
                <span>{dep.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Arc-Style Glass Browser + Architecture Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Interactive Glass Browser Viewport */}
          <div className="lg:col-span-7 vision-glass rounded-3xl overflow-hidden flex flex-col">
            {/* Browser Chrome */}
            <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between gap-3 bg-white/[0.03]">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
              </div>

              <div className="flex-1 max-w-sm mx-auto px-3 py-1 rounded-full bg-black/35 border border-white/10 text-[11px] font-mono text-slate-300 flex items-center justify-center gap-2 truncate">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span className="truncate">{site.url}</span>
              </div>

              <a
                href={site.url}
                target="_blank"
                rel="noreferrer"
                onClick={() => soundEngine.playClick()}
                className="inline-flex items-center gap-1 text-[11px] font-mono text-cyan-300 hover:text-white px-2.5 py-1 rounded-lg bg-cyan-400/10 border border-cyan-400/25"
              >
                <span>Open</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            {/* Simulated Spatial Site Preview */}
            <AnimatePresence mode="wait">
              <motion.div
                key={site.name}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6 relative overflow-hidden"
              >
                <div
                  className={`absolute -top-24 -right-24 w-64 h-64 rounded-full bg-gradient-to-br ${site.accent} opacity-20 blur-3xl pointer-events-none`}
                />

                <div className="space-y-3 relative z-10">
                  <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-cyan-200 inline-block">
                    LIVE PRODUCTION DEPLOYMENT
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white">
                    {site.name}
                  </h3>
                  <p className="text-sm font-medium text-cyan-200/90">{site.tagline}</p>
                  <p className="text-sm text-slate-300 leading-relaxed">{site.description}</p>
                </div>

                {/* Engineering Telemetry */}
                <div className="grid grid-cols-3 gap-3 relative z-10">
                  {[
                    { label: 'Architecture', val: 'Modular', icon: Layers },
                    { label: 'Speed', val: 'Optimized', icon: Zap },
                    { label: 'Status', val: '200 OK', icon: Globe },
                  ].map((m) => {
                    const Icon = m.icon;
                    return (
                      <div
                        key={m.label}
                        className="p-3 rounded-2xl bg-white/5 border border-white/10"
                      >
                        <Icon className="w-4 h-4 text-cyan-300 mb-1" />
                        <p className="text-[10px] font-mono text-slate-400">{m.label}</p>
                        <p className="text-xs font-semibold text-white">{m.val}</p>
                      </div>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10 relative z-10">
                  <div className="flex flex-wrap gap-1.5">
                    {site.stack.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-white/8 border border-white/10 text-slate-200"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <a
                    href={site.url}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => soundEngine.playClick()}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 text-xs font-semibold text-slate-950 hover:opacity-95"
                  >
                    <span>Visit Live Site</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Senior Role Ownership Card */}
          <div className="lg:col-span-5 glass-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-400/15 border border-cyan-400/30 flex items-center justify-center">
                  <Briefcase className="w-5 h-5 text-cyan-300" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Engineering Ownership</h3>
                  <p className="text-xs font-mono text-slate-400">{exp.type}</p>
                </div>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed">{exp.summary}</p>

              <ul className="space-y-3 pt-2">
                {exp.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-xs font-mono text-slate-300">
              <span className="text-cyan-300">DEPLOYED DOMAINS:</span>{' '}
              {exp.deployments.map((d) => d.name).join(' · ')}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
