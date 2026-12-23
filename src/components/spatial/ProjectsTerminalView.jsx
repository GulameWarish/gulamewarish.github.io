import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Layers, Terminal as TerminalIcon } from 'lucide-react';
import { EXPERIENCE, PROFILE, PROJECTS } from '../../data/portfolioData';
import { soundEngine } from '../../utils/soundEngine';

const ALL_DEPLOYMENTS = EXPERIENCE.flatMap((exp) => exp.deployments || []);

const INITIAL_LOGS = [
  'GW.OS Smart CLI v0.1-beta — Auto-synced with portfolioData.js',
  'Ask about ANY project or site (e.g. "ls", "zenui", "keralamaircon", "coolsaga me kya use hua", "stack mongodb").',
];

function findMatchingItem(query) {
  const q = query.toLowerCase();

  // Check full-stack projects
  const matchedProject = PROJECTS.find((p) => {
    const tokens = [p.id, p.title, p.badge || '']
      .join(' ')
      .toLowerCase()
      .split(/[\s\-_@/:]+/)
      .filter((t) => t.length > 2);
    return (
      q.includes(p.id.toLowerCase()) ||
      q.includes(p.title.toLowerCase()) ||
      tokens.some((t) => q.includes(t))
    );
  });
  if (matchedProject) return { type: 'project', item: matchedProject };

  // Check Shukla Enterprises live deployments
  const matchedSite = ALL_DEPLOYMENTS.find((d) => {
    const base = d.name.toLowerCase().replace(/\.(com|in|org|io)$/, '');
    return q.includes(d.name.toLowerCase()) || q.includes(base);
  });
  if (matchedSite) return { type: 'site', item: matchedSite };

  return null;
}

export default function ProjectsTerminalView({ onSelectProject }) {
  const [logs, setLogs] = useState(INITIAL_LOGS);
  const [input, setInput] = useState('');

  const runCommand = (raw) => {
    const trimmed = raw.trim();
    const cmd = trimmed.toLowerCase();
    if (!cmd) return;

    const next = [...logs, `$ ${trimmed}`];

    if (cmd === 'clear') {
      setLogs(INITIAL_LOGS);
      return;
    }

    if (cmd === 'help') {
      next.push(
        'Commands: ls | shukla | whoami | clear | <project/site name> | stack <tech>'
      );
      next.push(
        `Indexed Projects (${PROJECTS.length}): ${PROJECTS.map((p) => p.title).join(', ')}`
      );
      next.push(
        `Indexed Live Sites (${ALL_DEPLOYMENTS.length}): ${ALL_DEPLOYMENTS.map((d) => d.name).join(', ')}`
      );
    } else if (cmd === 'ls' || cmd === 'projects' || cmd === 'list') {
      next.push(
        `Projects (${PROJECTS.length}): ${PROJECTS.map((p) => `${p.id}/ (${p.title})`).join('  ')}`
      );
      next.push(
        `Shukla Ent. Sites (${ALL_DEPLOYMENTS.length}): ${ALL_DEPLOYMENTS.map((d) => d.name).join('  ')}`
      );
    } else if (cmd === 'shukla' || cmd.includes('shukla enterprises')) {
      const exp = EXPERIENCE[0];
      next.push(`${exp.company} — ${exp.role}: ${exp.summary}`);
      next.push(
        `Live Deployments (${ALL_DEPLOYMENTS.length}): ${ALL_DEPLOYMENTS.map((d) => d.name).join(' · ')}`
      );
    } else if (cmd === 'whoami' || cmd === 'about') {
      next.push(
        `${PROFILE.name} — ${PROFILE.role} (${PROFILE.location}). ${PROFILE.summary}`
      );
    } else if (cmd.startsWith('stack ') || cmd.startsWith('tech ')) {
      const tech = cmd.replace(/^(stack|tech)\s+/, '').trim();
      const matchedP = PROJECTS.filter((p) =>
        p.stack.some((s) => s.toLowerCase().includes(tech))
      );
      const matchedS = ALL_DEPLOYMENTS.filter((d) =>
        d.stack.some((s) => s.toLowerCase().includes(tech))
      );
      if (matchedP.length === 0 && matchedS.length === 0) {
        const direct = findMatchingItem(tech);
        if (direct?.type === 'project') {
          next.push(`${direct.item.title} Stack: ${direct.item.stack.join(', ')}`);
        } else if (direct?.type === 'site') {
          next.push(`${direct.item.name} Stack: ${direct.item.stack.join(', ')}`);
        } else {
          next.push(`No projects or sites matched tech "${tech}".`);
        }
      } else {
        if (matchedP.length) {
          next.push(`Projects using "${tech}": ${matchedP.map((p) => p.title).join(', ')}`);
        }
        if (matchedS.length) {
          next.push(`Live Sites using "${tech}": ${matchedS.map((d) => d.name).join(', ')}`);
        }
      }
    } else {
      // Dynamic smart match for ANY current or future project / website
      const match = findMatchingItem(cmd);
      if (match?.type === 'project') {
        const p = match.item;
        next.push(`[${p.title}] ${p.subtitle} (${p.period})`);
        next.push(`Summary: ${p.summary}`);
        next.push(`Tech Used: ${p.stack.join(', ')}`);
        if (p.architecture) {
          next.push(
            `Architecture → FE: ${p.architecture.frontend} | BE: ${p.architecture.backend} | DB: ${p.architecture.database}`
          );
        }
      } else if (match?.type === 'site') {
        const d = match.item;
        next.push(`[${d.name}] ${d.tagline} (${d.url})`);
        next.push(`Details: ${d.description}`);
        next.push(`Tech Used: ${d.stack.join(', ')}`);
      } else {
        next.push(
          `No match for "${trimmed}". Type "ls" to see all ${PROJECTS.length} projects & ${ALL_DEPLOYMENTS.length} live sites, or "help".`
        );
      }
    }

    soundEngine.playSuccess();
    setLogs(next.slice(-14));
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

        {/* Project Glass Cards (Auto-renders all projects from portfolioData.js) */}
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

        {/* Interactive Dynamic Glass Terminal */}
        <div className="vision-glass rounded-3xl overflow-hidden">
          <div className="px-4 py-2.5 border-b border-white/10 flex flex-wrap items-center justify-between gap-2 bg-white/[0.03]">
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-300">
              <TerminalIcon className="w-3.5 h-3.5" />
              <span>warish@gw-os:~/projects</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {['ls', 'zenui', 'keralamaircon', 'coolsaga', 'shukla'].map((quick) => (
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

          <div className="p-4 font-mono text-xs space-y-1.5 max-h-48 overflow-y-auto">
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
              placeholder='Ask about any project or site (e.g. "coolsaga me kya use hua", "cat zenui", "ls")...'
              className="w-full bg-transparent font-mono text-xs text-white placeholder-slate-500 focus:outline-none"
            />
          </form>
        </div>
      </div>
    </div>
  );
}
