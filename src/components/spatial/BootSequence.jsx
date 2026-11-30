import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { soundEngine } from '../../utils/soundEngine';

const BOOT_LINES = [
  'GW.OS // SPATIAL KERNEL v2.6.0',
  'MOUNTING SHUKLA_ENTERPRISES_PROD [roboticductcleaning.com, vrfhomes.com]',
  'LOADING @gulamewarish/gwui · MERN_STACK · DSA_250+',
  'INITIALIZING WEB_AUDIO_PENTATONIC_SYNTH...',
  'READY.',
];

export default function BootSequence({ onComplete }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timers = BOOT_LINES.map((_, idx) =>
      setTimeout(() => {
        setStep(idx + 1);
      }, idx * 210)
    );
    const doneTimer = setTimeout(() => {
      onComplete();
    }, 1350);

    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04, filter: 'blur(12px)' }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 bg-[#03060f] flex items-center justify-center p-6"
    >
      <div className="vision-glass rounded-3xl p-6 sm:p-8 w-full max-w-lg space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-xs font-mono text-cyan-300 tracking-widest">
              GULAME WARISH // OS
            </span>
          </div>
          <button
            onClick={() => {
              soundEngine.playClick();
              onComplete();
            }}
            className="text-[11px] font-mono text-slate-400 hover:text-white px-2.5 py-1 rounded-full bg-white/5 border border-white/10 cursor-pointer"
          >
            Skip →
          </button>
        </div>

        <div className="space-y-1.5 font-mono text-xs min-h-[115px]">
          <AnimatePresence>
            {BOOT_LINES.slice(0, step).map((line, i) => (
              <motion.p
                key={line}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                className={
                  i === BOOT_LINES.length - 1
                    ? 'text-emerald-400 font-semibold'
                    : 'text-slate-300'
                }
              >
                <span className="text-cyan-400 mr-2">&gt;</span>
                {line}
              </motion.p>
            ))}
          </AnimatePresence>
        </div>

        <div className="h-1 w-full rounded-full bg-white/10 overflow-hidden">
          <motion.div
            initial={{ width: '0%' }}
            animate={{ width: `${(step / BOOT_LINES.length) * 100}%` }}
            transition={{ duration: 0.2 }}
            className="h-full bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-500"
          />
        </div>
      </div>
    </motion.div>
  );
}
