import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  Copy,
  Database,
  Loader2,
  Mail,
  Music,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE, SKILL_CATEGORIES } from '../../data/portfolioData';
import { soundEngine } from '../../utils/soundEngine';
import { getServiceStatus, submitContactMessage } from '../../utils/contactService';

export default function MatrixContactView() {
  const [activeCat, setActiveCat] = useState(SKILL_CATEGORIES[0].id);
  const [copiedKey, setCopiedKey] = useState('');
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ state: 'idle', text: '' });

  const serviceStatus = getServiceStatus();

  const currentCat =
    SKILL_CATEGORIES.find((c) => c.id === activeCat) || SKILL_CATEGORIES[0];

  const copyItem = (key, val) => {
    navigator.clipboard?.writeText(val);
    soundEngine.playSuccess();
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(''), 1800);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    soundEngine.playClick();
    setStatus({ state: 'sending', text: 'Dispatching message...' });

    try {
      const result = await submitContactMessage(form);
      soundEngine.playSuccess();

      let msg = 'Message dispatched!';
      if (result.emailSent && result.dbSaved) {
        msg = 'Sent via Web3Forms & saved to Supabase!';
      } else if (result.emailSent) {
        msg = 'Email sent via Web3Forms!';
      } else if (result.dbSaved) {
        msg = 'Saved to Supabase database!';
      } else {
        msg = 'Keys not configured yet — add VITE_WEB3FORMS_KEY / Supabase env vars.';
      }

      setStatus({ state: 'success', text: msg });
      setForm({ name: '', email: '', message: '' });
      setTimeout(() => setStatus({ state: 'idle', text: '' }), 4500);
    } catch (err) {
      setStatus({
        state: 'error',
        text: err.message || 'Failed to send message. Please try again.',
      });
    }
  };

  return (
    <div className="min-h-[calc(100vh-9.5rem)] flex items-center justify-center py-4">
      <div className="w-full max-w-6xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-cyan-300">
              05 · Musical Skill Matrix & Dispatch
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-1">
              Technical Arsenal & Contact
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-200 px-3 py-1.5 rounded-full glass-pill self-start">
            <Music className="w-3.5 h-3.5 text-cyan-300" />
            Hover skills to play glass marimba
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Musical Pentatonic Skill Matrix */}
          <div className="lg:col-span-6 vision-glass rounded-3xl p-6 space-y-5">
            <div className="flex flex-wrap gap-2">
              {SKILL_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    soundEngine.playNav();
                    setActiveCat(cat.id);
                  }}
                  onMouseEnter={() => soundEngine.playHover()}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    activeCat === cat.id
                      ? 'bg-gradient-to-r from-cyan-400/30 to-indigo-500/30 text-white border border-cyan-300/45'
                      : 'bg-white/5 text-slate-400 hover:text-white border border-white/10'
                  }`}
                >
                  {cat.title}
                </button>
              ))}
            </div>

            <motion.div
              key={currentCat.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-wrap gap-2.5"
            >
              {currentCat.skills.map((skill, idx) => (
                <motion.button
                  key={skill}
                  whileHover={{ scale: 1.06, y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  onMouseEnter={() => soundEngine.playNote(idx)}
                  onClick={() => soundEngine.playNote(idx)}
                  className="px-3.5 py-2 rounded-xl glass-pill text-xs font-mono text-slate-100 hover:border-cyan-400/50 hover:text-cyan-200 transition-colors cursor-pointer"
                >
                  {skill}
                </motion.button>
              ))}
            </motion.div>

            <div className="pt-4 border-t border-white/10 space-y-2.5">
              <button
                onClick={() => copyItem('email', PROFILE.email)}
                className="w-full flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-200 cursor-pointer"
              >
                <span className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-cyan-300" />
                  <span>{PROFILE.email}</span>
                </span>
                {copiedKey === 'email' ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4 text-slate-400" />
                )}
              </button>

              <button
                onClick={() => copyItem('phone', PROFILE.phone)}
                className="w-full flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-200 cursor-pointer"
              >
                <span className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-emerald-300" />
                  <span>{PROFILE.phone}</span>
                </span>
                {copiedKey === 'phone' ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4 text-slate-400" />
                )}
              </button>
            </div>
          </div>

          {/* Right: Direct Dispatch Form (Web3Forms + Supabase) */}
          <div className="lg:col-span-6 vision-glass rounded-3xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                <h3 className="text-lg font-bold text-white">Direct Message Dispatch</h3>
                <div className="flex items-center gap-1.5">
                  <span
                    className={`inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                      serviceStatus.web3forms
                        ? 'bg-emerald-400/15 text-emerald-300 border-emerald-400/30'
                        : 'bg-white/5 text-slate-400 border-white/10'
                    }`}
                  >
                    <Mail className="w-3 h-3" />
                    Web3Forms
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                      serviceStatus.supabase
                        ? 'bg-cyan-400/15 text-cyan-300 border-cyan-400/30'
                        : 'bg-white/5 text-slate-400 border-white/10'
                    }`}
                  >
                    <Database className="w-3 h-3" />
                    Supabase
                  </span>
                </div>
              </div>
              <p className="text-xs text-slate-400 mb-5">
                Available immediately for Software Engineer / Full-Stack roles.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  required
                  value={form.name}
                  onChange={(e) => {
                    soundEngine.playKey();
                    setForm({ ...form, name: e.target.value });
                  }}
                  placeholder="Your Name"
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/12 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/50"
                />
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => {
                    soundEngine.playKey();
                    setForm({ ...form, email: e.target.value });
                  }}
                  placeholder="you@company.com"
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/12 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/50"
                />
              </div>
              <textarea
                required
                rows={4}
                value={form.message}
                onChange={(e) => {
                  soundEngine.playKey();
                  setForm({ ...form, message: e.target.value });
                }}
                placeholder="Tell me about the role or project..."
                className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/12 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/50 resize-none"
              />

              {status.state === 'error' && (
                <div className="flex items-center gap-2 text-xs text-rose-300 bg-rose-500/10 border border-rose-400/25 rounded-xl px-3 py-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{status.text}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status.state === 'sending'}
                onMouseEnter={() => soundEngine.playHover()}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 text-slate-950 font-semibold text-sm hover:opacity-95 disabled:opacity-60 cursor-pointer"
              >
                {status.state === 'sending' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : status.state === 'success' ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>{status.text}</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
