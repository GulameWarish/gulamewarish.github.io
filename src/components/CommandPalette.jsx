import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  ArrowRight,
  Copy,
  ExternalLink,
  Volume2,
  Terminal,
  X,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { soundEngine } from '../utils/soundEngine';

export default function CommandPalette({
  open,
  onClose,
  onNavigate,
  onToggleSound,
  soundEnabled,
}) {
  const [query, setQuery] = useState('');
  const [copiedLabel, setCopiedLabel] = useState('');

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  const actions = [
    {
      id: 'core',
      label: '01 · Core ID & Holographic Pass',
      hint: 'View',
      icon: ArrowRight,
      run: () => {
        onNavigate('core');
        onClose();
      },
    },
    {
      id: 'shukla',
      label: '02 · Shukla Enterprises Portal',
      hint: 'View',
      icon: ArrowRight,
      run: () => {
        onNavigate('shukla');
        onClose();
      },
    },
    {
      id: 'labs',
      label: '03 · Projects & Interactive CLI',
      hint: 'View',
      icon: ArrowRight,
      run: () => {
        onNavigate('labs');
        onClose();
      },
    },
    {
      id: 'archive',
      label: '04 · Visual Archive & Education',
      hint: 'View',
      icon: ArrowRight,
      run: () => {
        onNavigate('archive');
        onClose();
      },
    },
    {
      id: 'matrix',
      label: '05 · Musical Skill Matrix & Contact',
      hint: 'View',
      icon: ArrowRight,
      run: () => {
        onNavigate('matrix');
        onClose();
      },
    },
    {
      id: 'robotic',
      label: 'Open roboticductcleaning.com',
      hint: 'Live Site',
      icon: ExternalLink,
      run: () => {
        window.open('https://roboticductcleaning.com', '_blank', 'noopener,noreferrer');
        onClose();
      },
    },
    {
      id: 'vrf',
      label: 'Open vrfhomes.com',
      hint: 'Live Site',
      icon: ExternalLink,
      run: () => {
        window.open('https://vrfhomes.com', '_blank', 'noopener,noreferrer');
        onClose();
      },
    },
    {
      id: 'npm',
      label: 'Copy npm i @gulamewarish/gwui',
      hint: 'Clipboard',
      icon: Terminal,
      run: () => {
        navigator.clipboard?.writeText('npm i @gulamewarish/gwui');
        soundEngine.playSuccess();
        setCopiedLabel('npm');
        setTimeout(() => setCopiedLabel(''), 1500);
      },
    },
    {
      id: 'email',
      label: `Copy Email (${PROFILE.email})`,
      hint: 'Clipboard',
      icon: Copy,
      run: () => {
        navigator.clipboard?.writeText(PROFILE.email);
        soundEngine.playSuccess();
        setCopiedLabel('email');
        setTimeout(() => setCopiedLabel(''), 1500);
      },
    },
    {
      id: 'sound',
      label: soundEnabled ? 'Mute UI Sound Effects' : 'Enable UI Sound Effects',
      hint: 'Audio',
      icon: Volume2,
      run: () => {
        onToggleSound();
      },
    },
  ];

  const filtered = actions.filter((a) =>
    a.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-start justify-center pt-24 px-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="vision-glass w-full max-w-lg rounded-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
              <Search className="w-4 h-4 text-cyan-300 shrink-0" />
              <input
                autoFocus
                value={query}
                onChange={(e) => {
                  soundEngine.playKey();
                  setQuery(e.target.value);
                }}
                placeholder="Jump to view, open live site, or copy command..."
                className="w-full bg-transparent text-sm text-white placeholder-slate-400 focus:outline-none"
              />
              <button
                onClick={onClose}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <p className="text-xs text-slate-400 text-center py-6">No matching commands.</p>
              ) : (
                filtered.map((item) => {
                  const Icon = item.icon;
                  const isCopied = copiedLabel === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        soundEngine.playClick();
                        item.run();
                      }}
                      onMouseEnter={() => soundEngine.playHover()}
                      className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left text-sm text-slate-200 hover:bg-white/10 transition-colors cursor-pointer group"
                    >
                      <span className="flex items-center gap-3">
                        <Icon className="w-4 h-4 text-cyan-300/80 group-hover:text-cyan-300" />
                        <span>{isCopied ? 'Copied to clipboard!' : item.label}</span>
                      </span>
                      <span className="text-[11px] font-mono text-slate-400 px-2 py-0.5 rounded-md bg-white/5 border border-white/10">
                        {item.hint}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
