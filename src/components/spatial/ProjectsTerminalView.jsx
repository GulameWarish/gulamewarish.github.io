import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Layers, Terminal as TerminalIcon } from 'lucide-react';
import { PROJECTS } from '../../data/portfolioData';
import { soundEngine } from '../../utils/soundEngine';

const INITIAL_LOGS = [
  'GW.OS Terminal — Type "help" for commands.',
  'Tip: Try "ls", "cat zenui", "cat padhai", "cat padly", or "shukla".',
];

export default function ProjectsTerminalView({ onSelectProject }) {
  const [logs, setLogs] = useState(INITIAL_LOGS);
  const [input, setInput] = useState('');

  const runCommand = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    const next = [...logs, `$ ${raw}`];

    if (cmd === 'help') {
      next.push(
        'Commands: ls | cat zenui | cat padhai | cat padly | shukla | whoami | clear'
      );
    } else if (cmd === 'ls') {
      next.push('zenui/  padhai-buddy/  padly/  shukla-enterprises/');
    } else if (cmd === 'cat zenui') {
      next.push(
        'ZenUI: Published npm React library (@gulamewarish/gwui) + Sandpack/React Live + Razorpay + JWT.'
      );
    } else if (cmd === 'cat padhai') {
      next.push(
        'Padhai Buddy: Digital study platform with React Markdown, Mermaid, Recharts, Stripe & PDFKit.'
      );
    } else if (cmd === 'cat padly') {
      next.push(
        'Padly: Zero-loss synchronized digital notes app with React, Express, MongoDB & autosave.'
      );
    } else if (cmd === 'shukla') {
      next.push(
        'Shukla Enterprises (Software Engineer): Shipped roboticductcleaning.com & vrfhomes.com.'
      );
    } else if (cmd === 'whoami') {
      next.push(
        'Gulame Warish — Software Engineer | MCA 2026 (81.1%) | 250+ LeetCode | @gulamewarish/gwui.'
      );
    } else if (cmd === 'clear') {
      setLogs(INITIAL_LOGS);
      return;
    } else {
      next.push(`Command not found: "${cmd}". Type "help".`);
    }

    soundEngine.playSuccess();
    setLogs(next.slice(-10));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  return (
    <div className="min-h-[calc(100vh-9.5rem)] flex items-center justify-center py-4">
      <div className="w-full max-w-6xl space-y-6">
        <div>
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-cyan-300">
            03 · Engineering Labs & Interactive CLI
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-1">
            Full-Stack Projects & Live Terminal
          </h2>
        </div>

        {/* 3 Project Glass Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08 }}
              whileHover={{ y: -6 }}
              onMouseEnter={() => soundEngine.playNote(idx)}
              onClick={() => {
                soundEngine.playModalOpen();
                onSelectProject(project);
              }}
              className="glass-card rounded-3xl p-5 flex flex-col justify-between cursor-pointer group"
            >
              <div>
                <div className={`h-1 w-14 rounded-full bg-gradient-to-r ${project.accent} mb-4`} />
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-cyan-400/15 text-cyan-300 border border-cyan-400/25">
                    {project.badge}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">{project.period}</span>
                </div>
                <h3 className="text-xl font-bold text-white group-hover:text-cyan-200 transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs text-cyan-200/80 mb-2">{project.subtitle}</p>
                <p className="text-xs text-slate-300 leading-relaxed mb-4 line-clamp-3">
                  {project.summary}
                </p>
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs font-medium text-cyan-300">
                <span className="flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5" />
                  Inspect Architecture
                </span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Interactive Glass Terminal */}
        <div className="vision-glass rounded-3xl overflow-hidden">
          <div className="px-4 py-2.5 border-b border-white/10 flex items-center justify-between bg-white/[0.03]">
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-300">
              <TerminalIcon className="w-3.5 h-3.5" />
              <span>warish@gw-os:~/projects</span>
            </div>
            <div className="flex gap-1.5">
              {['ls', 'cat zenui', 'shukla'].map((quick) => (
                <button
                  key={quick}
                  onClick={() => runCommand(quick)}
                  className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-white/8 hover:bg-white/15 text-slate-300 cursor-pointer"
                >
                  {quick}
                </button>
              ))}
            </div>
          </div>

          <div className="p-4 font-mono text-xs space-y-1.5 max-h-40 overflow-y-auto">
            {logs.map((line, i) => (
              <p
                key={i}
                className={
                  line.startsWith('$')
                    ? 'text-cyan-300'
                    : i < 2
                    ? 'text-slate-400'
                    : 'text-emerald-300'
                }
              >
                {line}
              </p>
            ))}
          </div>

          <form
            onSubmit={handleSubmit}
            className="px-4 py-2.5 border-t border-white/10 flex items-center gap-2 bg-black/20"
          >
            <span className="font-mono text-xs text-cyan-400">$</span>
            <input
              value={input}
              onChange={(e) => {
                soundEngine.playKey();
                setInput(e.target.value);
              }}
              placeholder='Type "help" or "cat zenui" and press Enter...'
              className="w-full bg-transparent font-mono text-xs text-white placeholder-slate-500 focus:outline-none"
            />
          </form>
        </div>
      </div>
    </div>
  );
}
