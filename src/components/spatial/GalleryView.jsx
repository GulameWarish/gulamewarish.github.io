import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, GraduationCap, X } from 'lucide-react';
import { ACHIEVEMENTS, EDUCATION, PROFILE } from '../../data/portfolioData';
import { soundEngine } from '../../utils/soundEngine';

const PHOTOS = [
  { src: PROFILE.photos.hero, title: 'Engineer Mode', sub: 'Focused & Shipping' },
  { src: PROFILE.photos.valley, title: 'Perspective', sub: 'Systems Thinking' },
  { src: PROFILE.photos.sunglasses, title: 'Builder Vibe', sub: 'Outside the IDE' },
  { src: PROFILE.photos.vintage, title: 'Creative Film', sub: 'Analog Aesthetics' },
];

export default function GalleryView() {
  const [zoomed, setZoomed] = useState(null);

  return (
    <div className="min-h-[calc(100vh-9.5rem)] flex items-center justify-center py-4">
      <div className="w-full max-w-6xl space-y-6">
        <div>
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-cyan-300">
            04 · Visual Archive & Credentials
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-1">
            Story, Education & Achievements
          </h2>
        </div>

        {/* 4 Floating Spatial Glass Polaroids */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {PHOTOS.map((photo, idx) => (
            <motion.div
              key={photo.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08 }}
              whileHover={{ y: -8, scale: 1.02 }}
              onMouseEnter={() => soundEngine.playNote(idx)}
              onClick={() => {
                soundEngine.playModalOpen();
                setZoomed(photo);
              }}
              className="vision-glass rounded-3xl p-2.5 cursor-pointer group"
            >
              <div className="relative aspect-[4/4.6] rounded-2xl overflow-hidden">
                <img
                  src={photo.src}
                  alt={photo.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/85 via-black/35 to-transparent">
                  <p className="text-xs font-bold text-white">{photo.title}</p>
                  <p className="text-[11px] font-mono text-cyan-300">{photo.sub}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Education & Achievements */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="glass-card rounded-3xl p-5 space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-white">
              <GraduationCap className="w-4 h-4 text-cyan-300" />
              <span>Education</span>
            </div>
            {EDUCATION.map((edu) => (
              <div
                key={edu.degree}
                className="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex items-start justify-between gap-3"
              >
                <div>
                  <h4 className="text-xs sm:text-sm font-semibold text-white">{edu.degree}</h4>
                  <p className="text-xs text-slate-400">{edu.institution}</p>
                  <p className="text-[11px] font-mono text-slate-400 mt-1">{edu.period}</p>
                </div>
                <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-emerald-400/15 text-emerald-300 border border-emerald-400/25 shrink-0">
                  {edu.score}
                </span>
              </div>
            ))}
          </div>

          <div className="glass-card rounded-3xl p-5 space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-white">
              <Award className="w-4 h-4 text-amber-300" />
              <span>Achievements & Training</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {ACHIEVEMENTS.map((ach) => (
                <div
                  key={ach.title}
                  className="p-3 rounded-2xl bg-white/5 border border-white/10"
                >
                  <h4 className="text-xs font-semibold text-white">{ach.title}</h4>
                  <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">{ach.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {zoomed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              soundEngine.playModalClose();
              setZoomed(null);
            }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.92 }}
              onClick={(e) => e.stopPropagation()}
              className="vision-glass rounded-3xl p-3 max-w-md w-full relative"
            >
              <button
                onClick={() => {
                  soundEngine.playModalClose();
                  setZoomed(null);
                }}
                className="absolute top-5 right-5 z-10 p-2 rounded-full bg-black/50 text-white hover:bg-black/80 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <img
                src={zoomed.src}
                alt={zoomed.title}
                className="w-full rounded-2xl object-cover max-h-[75vh]"
              />
              <div className="p-3 flex items-center justify-between">
                <span className="text-sm font-bold text-white">{zoomed.title}</span>
                <span className="text-xs font-mono text-cyan-300">{zoomed.sub}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
