import { useState, useEffect, useRef } from 'react';
import { ProfileCard, PROFILES } from './ProfileLinks';

const STATS = [
  {
    icon: '⚡',
    label: 'DSA Skill Level',
    value: 'LEGENDARY',
    sub: 'Top 0.01% of all programmers',
    color: '#f59e0b',
    glow: 'rgba(245,158,11,0.3)',
    complexity: 'O(godlike)',
    progress: 100,
    badge: '🏆',
  },
  {
    icon: '🧩',
    label: 'Problems Solved',
    value: '∞',
    sub: 'All test cases: ACCEPTED',
    color: '#06b6d4',
    glow: 'rgba(6,182,212,0.3)',
    complexity: 'O(∞)',
    progress: 100,
    badge: '✅',
  },
  {
    icon: '🐛',
    label: 'Bugs in Life',
    value: '0',
    sub: 'Perfect runtime, 0 exceptions',
    color: '#10b981',
    glow: 'rgba(16,185,129,0.3)',
    complexity: 'O(0)',
    progress: 100,
    badge: '🛡️',
  },
  {
    icon: '💜',
    label: 'Friendship Strength',
    value: 'UNBREAKABLE',
    sub: 'Hash collision: impossible',
    color: '#ec4899',
    glow: 'rgba(236,72,153,0.3)',
    complexity: 'O(forever)',
    progress: 100,
    badge: '💎',
  },
  {
    icon: '🚀',
    label: 'Problem Solving Speed',
    value: '< 1ms',
    sub: 'Faster than any algorithm',
    color: '#8b5cf6',
    glow: 'rgba(139,92,246,0.3)',
    complexity: 'o(1)',
    progress: 98,
    badge: '⚡',
  },
  {
    icon: '🏅',
    label: 'Contest Rank',
    value: '#1',
    sub: 'Global competitive ranking',
    color: '#f97316',
    glow: 'rgba(249,115,22,0.3)',
    complexity: 'Θ(champion)',
    progress: 99,
    badge: '🥇',
  },
];

// ── Skill icon SVGs ──────────────────────────────────────────
const JavaIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M8.851 18.56s-.917.534.653.714c1.902.218 2.874.187 4.969-.211 0 0 .552.346 1.321.646-4.699 2.013-10.633-.118-6.943-1.149z" fill="#f89820" />
    <path d="M8.276 15.933s-1.028.761.542.924c2.032.209 3.636.227 6.413-.308 0 0 .384.389.987.602-5.679 1.661-12.007.131-7.942-1.218z" fill="#f89820" />
    <path d="M13.116 11.475c1.158 1.333-.304 2.533-.304 2.533s2.939-1.518 1.589-3.418c-1.261-1.772-2.228-2.652 3.007-5.688 0-.001-8.216 2.051-4.292 6.573z" fill="#f89820" />
    <path d="M19.435 20.551s.679.559-.747.991c-2.712.822-11.288 1.069-13.669.033-.856-.373.749-.891 1.254-.998.527-.114.828-.093.828-.093-.953-.671-6.156 1.317-2.643 1.887 9.58 1.553 17.462-.7 14.977-1.82z" fill="#f89820" />
    <path d="M9.292 12.83s-4.362 1.036-1.544 1.412c1.189.159 3.561.123 5.77-.062 1.806-.152 3.618-.477 3.618-.477s-.637.272-1.098.587c-4.429 1.165-12.986.623-10.522-.568 2.082-1.006 3.776-.892 3.776-.892z" fill="#f89820" />
    <path d="M17.116 17.584c4.503-2.34 2.421-4.589.968-4.285-.355.074-.515.138-.515.138s.132-.207.385-.297c2.875-1.011 5.086 2.981-.928 4.562 0-.001.07-.062.09-.118z" fill="#f89820" />
    <path d="M14.401 0s2.494 2.494-2.365 6.33c-3.896 3.077-.888 4.832-.001 6.836-2.274-2.053-3.943-3.858-2.824-5.539 1.644-2.469 6.197-3.665 5.19-7.627z" fill="#f89820" />
    <path d="M9.734 23.924c4.322.277 10.959-.153 11.116-2.198 0 0-.302.775-3.572 1.391-3.688.694-8.239.613-10.937.168 0-.001.553.457 3.393.639z" fill="#f89820" />
  </svg>
);

const PythonIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" xmlns="http://www.w3.org/2000/svg">
    <path d="M11.914 0C5.82 0 6.2 2.656 6.2 2.656l.007 2.752h5.814v.826H3.9S0 5.789 0 11.969c0 6.18 3.403 5.963 3.403 5.963h2.031v-2.869s-.109-3.403 3.347-3.403h5.765s3.236.052 3.236-3.128V3.128S18.28 0 11.914 0zm-3.2 1.809a1.047 1.047 0 110 2.094 1.047 1.047 0 010-2.094z" fill="#3776AB" />
    <path d="M12.086 24c6.094 0 5.714-2.656 5.714-2.656l-.007-2.752h-5.814v-.826h8.121S24 18.211 24 12.031c0-6.18-3.403-5.963-3.403-5.963h-2.031v2.869s.109 3.403-3.347 3.403H9.454s-3.236-.052-3.236 3.128v5.404S5.72 24 12.086 24zm3.2-1.809a1.047 1.047 0 110-2.094 1.047 1.047 0 010 2.094z" fill="#FFD43B" />
  </svg>
);

const ReactIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="2.139" fill="#61DAFB" />
    <path d="M12 6.68c3.432 0 6.617.484 9.005 1.286C23.549 8.85 25 10.284 25 12s-1.451 3.15-3.995 4.034C18.617 16.836 15.432 17.32 12 17.32s-6.617-.484-9.005-1.286C.451 15.15-1 13.716-1 12s1.451-3.15 3.995-4.034C5.383 7.164 8.568 6.68 12 6.68z" fill="none" stroke="#61DAFB" strokeWidth="1.2" />
    <path d="M8.502 9.34c1.716-2.972 3.799-5.312 5.774-6.729C16.331 1.124 18.056.86 19 1.43c.944.57 1.207 2.296.614 4.719C19.014 8.555 17.87 11.157 16.154 14.13c-1.716 2.972-3.799 5.312-5.774 6.729C8.325 22.346 6.6 22.61 5.656 22.04c-.944-.57-1.207-2.296-.614-4.719C5.642 14.915 6.786 12.313 8.502 9.34z" fill="none" stroke="#61DAFB" strokeWidth="1.2" />
    <path d="M8.502 14.66C6.786 11.687 5.642 9.085 5.042 6.679 4.449 4.256 4.712 2.53 5.656 1.96c.944-.57 2.669-.166 4.724 1.252 1.975 1.417 4.058 3.757 5.774 6.729 1.716 2.973 2.86 5.575 3.46 7.981.593 2.423.33 4.149-.614 4.719-.944.57-2.669.166-4.724-1.252-1.975-1.417-4.058-3.757-5.774-6.729z" fill="none" stroke="#61DAFB" strokeWidth="1.2" />
  </svg>
);

const MLIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="2" fill="#a78bfa" />
    <circle cx="4" cy="7" r="1.5" fill="#7c3aed" />
    <circle cx="4" cy="17" r="1.5" fill="#7c3aed" />
    <circle cx="12" cy="3" r="1.5" fill="#8b5cf6" />
    <circle cx="12" cy="21" r="1.5" fill="#8b5cf6" />
    <circle cx="20" cy="7" r="1.5" fill="#7c3aed" />
    <circle cx="20" cy="17" r="1.5" fill="#7c3aed" />
    <line x1="4" y1="7" x2="12" y2="12" stroke="#7c3aed" strokeWidth="1" opacity="0.7" />
    <line x1="4" y1="17" x2="12" y2="12" stroke="#7c3aed" strokeWidth="1" opacity="0.7" />
    <line x1="12" y1="3" x2="12" y2="12" stroke="#8b5cf6" strokeWidth="1" opacity="0.7" />
    <line x1="12" y1="21" x2="12" y2="12" stroke="#8b5cf6" strokeWidth="1" opacity="0.7" />
    <line x1="20" y1="7" x2="12" y2="12" stroke="#7c3aed" strokeWidth="1" opacity="0.7" />
    <line x1="20" y1="17" x2="12" y2="12" stroke="#7c3aed" strokeWidth="1" opacity="0.7" />
  </svg>
);

const DLIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Input layer */}
    <circle cx="3" cy="7" r="1.4" fill="#06b6d4" />
    <circle cx="3" cy="12" r="1.4" fill="#06b6d4" />
    <circle cx="3" cy="17" r="1.4" fill="#06b6d4" />
    {/* Hidden layer 1 */}
    <circle cx="9" cy="5" r="1.4" fill="#22d3ee" />
    <circle cx="9" cy="10" r="1.4" fill="#22d3ee" />
    <circle cx="9" cy="15" r="1.4" fill="#22d3ee" />
    <circle cx="9" cy="20" r="1.4" fill="#22d3ee" />
    {/* Hidden layer 2 */}
    <circle cx="15" cy="8" r="1.4" fill="#67e8f9" />
    <circle cx="15" cy="13" r="1.4" fill="#67e8f9" />
    <circle cx="15" cy="18" r="1.4" fill="#67e8f9" />
    {/* Output layer */}
    <circle cx="21" cy="9" r="1.4" fill="#a5f3fc" />
    <circle cx="21" cy="15" r="1.4" fill="#a5f3fc" />
    {/* Some edges */}
    <line x1="4.4" y1="7" x2="7.6" y2="10" stroke="#06b6d4" strokeWidth="0.5" opacity="0.5" />
    <line x1="4.4" y1="12" x2="7.6" y2="10" stroke="#06b6d4" strokeWidth="0.5" opacity="0.5" />
    <line x1="4.4" y1="12" x2="7.6" y2="15" stroke="#06b6d4" strokeWidth="0.5" opacity="0.5" />
    <line x1="10.4" y1="10" x2="13.6" y2="8" stroke="#22d3ee" strokeWidth="0.5" opacity="0.5" />
    <line x1="10.4" y1="15" x2="13.6" y2="13" stroke="#22d3ee" strokeWidth="0.5" opacity="0.5" />
    <line x1="16.4" y1="8" x2="19.6" y2="9" stroke="#67e8f9" strokeWidth="0.5" opacity="0.5" />
    <line x1="16.4" y1="13" x2="19.6" y2="15" stroke="#67e8f9" strokeWidth="0.5" opacity="0.5" />
  </svg>
);

const ProblemSolvingIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2a7 7 0 017 7c0 2.5-1.3 4.7-3.25 5.98V17a.75.75 0 01-.75.75h-6A.75.75 0 018 17v-2.02A7 7 0 0112 2z" fill="#fbbf24" opacity="0.85" />
    <rect x="8.75" y="19" width="6.5" height="1.5" rx="0.75" fill="#f59e0b" />
    <rect x="9.5" y="21.5" width="5" height="1" rx="0.5" fill="#f59e0b" opacity="0.6" />
    <line x1="12" y1="6" x2="12" y2="11" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="9.5" y1="8.5" x2="14.5" y2="8.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const DebugIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 3a3 3 0 00-3 3v1H7a2 2 0 00-2 2v1h2v1a5 5 0 1010 0V10h2V9a2 2 0 00-2-2h-2V6a3 3 0 00-3-3z" fill="#34d399" opacity="0.85" />
    <rect x="5" y="13" width="2" height="1.5" rx="0.75" fill="#6ee7b7" />
    <rect x="17" y="13" width="2" height="1.5" rx="0.75" fill="#6ee7b7" />
    <rect x="5" y="16" width="2" height="1.5" rx="0.75" fill="#6ee7b7" />
    <rect x="17" y="16" width="2" height="1.5" rx="0.75" fill="#6ee7b7" />
    <line x1="10" y1="11" x2="14" y2="11" stroke="white" strokeWidth="1" strokeLinecap="round" />
    <line x1="10" y1="14" x2="14" y2="14" stroke="white" strokeWidth="1" strokeLinecap="round" />
  </svg>
);

const LANG_STATS = [
  { lang: 'Problem Solving', level: 100, color: '#7c3aed', Icon: ProblemSolvingIcon },
  { lang: 'Java', level: 99, color: '#f89820', Icon: JavaIcon },
  { lang: 'Python', level: 80, color: '#3776AB', Icon: PythonIcon },
  { lang: 'Machine Learning', level: 90, color: '#a78bfa', Icon: MLIcon },
  { lang: 'Deep Learning', level: 88, color: '#06b6d4', Icon: DLIcon },
  { lang: 'React', level: 92, color: '#61DAFB', Icon: ReactIcon },
  { lang: 'Debugging', level: 97, color: '#10b981', Icon: DebugIcon },
];

const StatCard = ({ stat, delay }) => {
  const [visible, setVisible] = useState(false);
  const [progressWidth, setProgressWidth] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          setTimeout(() => setProgressWidth(stat.progress), delay + 200);
        }
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="stat-card glass rounded-2xl p-6 relative overflow-hidden cursor-default"
      style={{
        border: `1px solid ${stat.color}33`,
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(30px)',
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
        background: `linear-gradient(135deg, rgba(2,0,16,0.9) 0%, ${stat.glow.replace('0.3', '0.08')} 100%)`,
      }}
      onMouseEnter={e => {
        e.currentTarget.style.boxShadow = `0 20px 60px ${stat.glow}, 0 0 40px ${stat.glow}`;
        e.currentTarget.style.borderColor = `${stat.color}88`;
      }}
      onMouseLeave={e => {
        e.currentTarget.style.boxShadow = '';
        e.currentTarget.style.borderColor = `${stat.color}33`;
      }}
    >
      {/* Corner accent */}
      <div
        className="absolute top-0 right-0 w-20 h-20 opacity-10 rounded-bl-full"
        style={{ background: `radial-gradient(circle at top right, ${stat.color}, transparent)` }}
      />

      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="text-3xl mb-1">{stat.icon}</div>
          <p className="text-xs font-mono uppercase tracking-widest" style={{ color: `${stat.color}cc` }}>
            {stat.label}
          </p>
        </div>
        <div className="flex flex-col items-end gap-1">
          <span className="text-lg">{stat.badge}</span>
          <span
            className="font-mono text-xs px-2 py-0.5 rounded-full"
            style={{
              background: `${stat.color}1a`,
              color: stat.color,
              border: `1px solid ${stat.color}44`,
            }}
          >
            {stat.complexity}
          </span>
        </div>
      </div>

      {/* Value */}
      <div
        className="text-3xl font-black mb-1"
        style={{ color: stat.color, fontFamily: 'JetBrains Mono, monospace' }}
      >
        {stat.value}
      </div>
      <p className="text-xs text-slate-500 mb-4">{stat.sub}</p>

      {/* Progress */}
      <div className="space-y-1">
        <div className="flex justify-between text-xs font-mono text-slate-600">
          <span>proficiency</span>
          <span style={{ color: stat.color }}>{stat.progress}%</span>
        </div>
        <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-1500 ease-out"
            style={{
              width: `${progressWidth}%`,
              background: `linear-gradient(90deg, ${stat.color}88, ${stat.color})`,
              boxShadow: `0 0 8px ${stat.color}`,
              transition: 'width 1.5s cubic-bezier(0.4, 0, 0.2, 1)',
            }}
          />
        </div>
      </div>
    </div>
  );
};

const StatsSection = () => {
  const [langVisible, setLangVisible] = useState(false);
  const langRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setLangVisible(true); },
      { threshold: 0.2 }
    );
    if (langRef.current) observer.observe(langRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="stats" className="relative z-10 py-24 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <div
            className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full glass"
            style={{ border: '1px solid rgba(124,58,237,0.3)' }}
          >
            <span className="font-mono text-xs text-violet-400 tracking-widest">PROFILE.JSON</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            <span className="gradient-text">Competitive Stats</span>
          </h2>
          <p className="font-mono text-slate-500 text-sm">
            <span className="text-violet-400">const</span>{' '}
            <span className="text-cyan-400">abhilash</span>{' '}
            <span className="text-slate-400">= getProfile(</span>
            <span className="text-green-400">"legendary"</span>
            <span className="text-slate-400">)</span>
          </p>
        </div>

        {/* Stat cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
          {STATS.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} delay={i * 80} />
          ))}
        </div>

        {/* Skill bars */}
        <div
          ref={langRef}
          className="glass rounded-2xl p-8"
          style={{ border: '1px solid rgba(124,58,237,0.2)' }}
        >
          <h3 className="font-mono text-violet-400 text-sm uppercase tracking-widest mb-6 flex items-center gap-2">
            <span className="text-cyan-400">{'<'}</span>
            skill_matrix.render()
            <span className="text-cyan-400">{'>'}</span>
          </h3>
          <div className="space-y-5">
            {LANG_STATS.map((lang, i) => {
              const { Icon } = lang;
              return (
                <div key={lang.lang}>
                  <div className="flex justify-between items-center mb-2">
                    {/* Icon + name */}
                    <div className="flex items-center gap-2.5">
                      <div
                        className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{
                          background: `${lang.color}18`,
                          border: `1px solid ${lang.color}33`,
                          boxShadow: `0 0 8px ${lang.color}22`,
                        }}
                      >
                        <Icon />
                      </div>
                      <span className="font-mono text-sm text-slate-200 font-medium">{lang.lang}</span>
                    </div>
                    {/* Level badge */}
                    <span
                      className="font-mono text-xs px-2 py-0.5 rounded-full"
                      style={{
                        color: lang.color,
                        background: `${lang.color}18`,
                        border: `1px solid ${lang.color}33`,
                      }}
                    >
                      {lang.level}%
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: langVisible ? `${lang.level}%` : '0%',
                        background: `linear-gradient(90deg, ${lang.color}66, ${lang.color})`,
                        boxShadow: `0 0 10px ${lang.color}`,
                        transition: `width 1.2s cubic-bezier(0.4, 0, 0.2, 1) ${i * 150}ms`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Competitive platform profiles */}
        <div className="mt-8">
          <div className="flex items-center gap-3 mb-5">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />
            <span className="font-mono text-xs text-slate-500 tracking-widest uppercase px-2">
              🔗 competitive_profiles
            </span>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent via-violet-500/30 to-transparent" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PROFILES.map(profile => (
              <ProfileCard key={profile.id} profile={profile} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
