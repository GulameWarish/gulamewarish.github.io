import { motion, AnimatePresence } from 'framer-motion';
import { X, Layers, Server, Database, Cpu, ExternalLink, Code2, CheckCircle2 } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

export default function ProjectModal({ project, onClose }) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => {
            soundEngine.playModalClose();
            onClose();
          }}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 18 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl p-6 sm:p-8 relative"
          >
            {/* Top gradient bar */}
            <div className={`h-1 w-24 rounded-full bg-gradient-to-r ${project.accent} mb-5`} />

            <button
              onClick={() => {
                soundEngine.playModalClose();
                onClose();
              }}
              className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-cyan-400/15 text-cyan-300 border border-cyan-400/25">
                {project.category}
              </span>
              <span className="text-xs font-mono text-slate-400">{project.period}</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-1">{project.title}</h3>
            <p className="text-sm text-cyan-200/80 mb-4">{project.subtitle}</p>
            <p className="text-sm text-slate-300 leading-relaxed mb-6">{project.summary}</p>

            {/* Architecture Breakdown */}
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
              System Architecture
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              {[
                { label: 'Frontend Layer', value: project.architecture.frontend, icon: Layers },
                { label: 'Backend & API', value: project.architecture.backend, icon: Server },
                { label: 'Database', value: project.architecture.database, icon: Database },
                { label: 'Integrations', value: project.architecture.integrations, icon: Cpu },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="p-3.5 rounded-2xl bg-white/5 border border-white/10"
                  >
                    <div className="flex items-center gap-2 text-xs font-mono text-cyan-300 mb-1">
                      <Icon className="w-3.5 h-3.5" />
                      <span>{item.label}</span>
                    </div>
                    <p className="text-xs text-slate-200 leading-relaxed">{item.value}</p>
                  </div>
                );
              })}
            </div>

            {/* Engineering Highlights */}
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
              Key Engineering Deliverables
            </h4>
            <ul className="space-y-2.5 mb-6">
              {project.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-1.5 mb-6">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-white/8 border border-white/10 text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Links */}
            <div className="flex flex-wrap gap-3 pt-4 border-t border-white/10">
              {project.links?.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => soundEngine.playClick()}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-medium text-white transition-colors"
                >
                  <Code2 className="w-4 h-4" />
                  <span>View on GitHub</span>
                </a>
              )}
              {project.links?.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => soundEngine.playClick()}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 text-xs font-semibold text-slate-950 hover:opacity-90 transition-opacity"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>View Live / npm</span>
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
