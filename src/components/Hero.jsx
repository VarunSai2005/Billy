import { useState, useEffect } from 'react';
import { ProfileLinkButton, PROFILES } from './ProfileLinks';

const HERO_LINES = [
  { label: 'System', value: 'BirthdayOS v∞.0.0 — Booting...' },
  { label: 'Module', value: 'friendship.module → ONLINE ✓' },
  { label: 'Process', value: 'happyBirthday(abhilash) → EXECUTING' },
];

const GlowOrb = ({ cx, cy, r, color }) => (
  <div
    className="absolute rounded-full pointer-events-none"
    style={{
      left: cx,
      top: cy,
      width: r * 2,
      height: r * 2,
      background: `radial-gradient(circle, ${color}33 0%, transparent 70%)`,
      transform: 'translate(-50%, -50%)',
      filter: `blur(${r / 3}px)`,
      animation: 'float 4s ease-in-out infinite',
      animationDelay: `${Math.random() * 2}s`,
    }}
  />
);

const Hero = ({ onRunApp }) => {
  const [titleIdx, setTitleIdx] = useState(0);
  const [booting, setBooting] = useState(true);
  const [showMain, setShowMain] = useState(false);

  const fullTitle = 'Happy Birthday, Abhilash!';

  useEffect(() => {
    const bootTimer = setTimeout(() => {
      setBooting(false);
      setTimeout(() => setShowMain(true), 300);
    }, 1400);
    return () => clearTimeout(bootTimer);
  }, []);

  useEffect(() => {
    if (!showMain) return;
    if (titleIdx < fullTitle.length) {
      const t = setTimeout(() => setTitleIdx(i => i + 1), 55);
      return () => clearTimeout(t);
    }
  }, [showMain, titleIdx]);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4 py-20">
      {/* Glow orbs */}
      <GlowOrb cx="15%" cy="30%" r={180} color="#7c3aed" />
      <GlowOrb cx="85%" cy="20%" r={220} color="#06b6d4" />
      <GlowOrb cx="50%" cy="80%" r={160} color="#ec4899" />
      <GlowOrb cx="70%" cy="60%" r={130} color="#8b5cf6" />

      {/* Boot screen */}
      {booting && (
        <div className="absolute inset-0 flex flex-col items-center justify-center z-20 bg-[#020010]">
          <div className="font-mono text-cyan-400 text-sm space-y-2 text-left w-80">
            {HERO_LINES.map((line, i) => (
              <div
                key={i}
                className="opacity-0"
                style={{ animation: `slideInUp 0.4s ease ${i * 0.35}s forwards` }}
              >
                <span className="text-violet-400">[{line.label}]</span>{' '}
                <span className="text-cyan-300">{line.value}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main hero content */}
      <div
        className="relative z-10 text-center max-w-5xl mx-auto"
        style={{
          opacity: showMain ? 1 : 0,
          transition: 'opacity 0.8s ease',
        }}
      >
        {/* Status badge */}
        <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full glass border border-violet-500/30">
          <span className="w-2 h-2 rounded-full bg-green-400" style={{ animation: 'ping-slow 1.5s ease-in-out infinite' }} />
          <span className="font-mono text-xs text-green-400 tracking-widest uppercase">System Online • Birthday Mode Active</span>
        </div>

        {/* Main title */}
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-black leading-tight mb-4 relative">
          <span className="gradient-text">
            {fullTitle.slice(0, titleIdx)}
          </span>
          <span
            className="inline-block w-1 md:w-1.5 h-10 md:h-16 ml-1 bg-cyan-400 align-middle rounded"
            style={{
              animation: titleIdx < fullTitle.length ? 'none' : 'blink 1s ease-in-out infinite',
              opacity: titleIdx < fullTitle.length ? 1 : undefined,
            }}
          />
        </h1>

        {/* Complexity badge */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {['O(∞ happiness)', 'O(1) coolness', 'Ω(legendary skill)'].map((tag, i) => (
            <span
              key={i}
              className="font-mono text-sm px-3 py-1 rounded-full glass border"
              style={{
                color: ['#c792ea', '#82aaff', '#c3e88d'][i],
                borderColor: ['rgba(199,146,234,0.3)', 'rgba(130,170,255,0.3)', 'rgba(195,232,141,0.3)'][i],
                animation: `slideInUp 0.6s ease ${0.8 + i * 0.15}s both`,
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Subtitle */}
        <p
          className="text-lg md:text-xl text-slate-300 mb-4 font-mono max-w-2xl mx-auto leading-relaxed"
          style={{ animation: 'slideInUp 0.7s ease 1.1s both' }}
        >
          <span className="text-violet-400">// </span>
          Today we celebrate the human whose runtime is{' '}
          <span className="text-cyan-400 font-bold">O(1)</span> — always instant, always epic.
        </p>

        <p
          className="text-sm text-slate-500 font-mono mb-10"
          style={{ animation: 'slideInUp 0.7s ease 1.3s both' }}
        >
          <span className="text-green-400">✓</span> All birthday tests passed &nbsp;|&nbsp;
          <span className="text-cyan-400">Status:</span> Deploying celebrations... &nbsp;|&nbsp;
          <span className="text-yellow-400">Version:</span> Age++
        </p>

        {/* CTA buttons */}
        <div
          className="flex flex-wrap justify-center gap-4"
          style={{ animation: 'slideInUp 0.7s ease 1.5s both' }}
        >
          <button
            onClick={onRunApp}
            className="group relative px-8 py-4 rounded-xl font-mono font-bold text-base overflow-hidden transition-all duration-300"
            style={{
              background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
              boxShadow: '0 0 30px rgba(124,58,237,0.4)',
            }}
            onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 0 50px rgba(6,182,212,0.7)'; e.currentTarget.style.transform = 'scale(1.05)'; }}
            onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 0 30px rgba(124,58,237,0.4)'; e.currentTarget.style.transform = 'scale(1)'; }}
          >
            <span className="relative z-10 flex items-center gap-2">
              <span>▶</span> Run birthday.exe
            </span>
          </button>

          <a
            href="#wishes"
            className="px-8 py-4 rounded-xl font-mono font-bold text-base glass border border-violet-500/40 text-violet-300 transition-all duration-300"
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(6,182,212,0.7)'; e.currentTarget.style.color = '#06b6d4'; e.currentTarget.style.transform = 'scale(1.05)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(124,58,237,0.4)'; e.currentTarget.style.color = '#a78bfa'; e.currentTarget.style.transform = 'scale(1)'; }}
          >
            {'{'} View Wishes {'}'}
          </a>
        </div>

        {/* Profile links */}
        <div
          className="flex flex-col items-center gap-3 mt-8"
          style={{ animation: 'slideInUp 0.7s ease 1.75s both' }}
        >
          <div className="flex items-center gap-3">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-white/10" />
            <span className="font-mono text-xs text-slate-600 tracking-widest">find me online</span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-white/10" />
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {PROFILES.map(profile => (
              <ProfileLinkButton key={profile.id} profile={profile} />
            ))}
          </div>
        </div>

        {/* Scroll hint */}
        <div className="mt-16 flex flex-col items-center gap-2 text-slate-600 text-xs font-mono"
          style={{ animation: 'slideInUp 0.7s ease 2s both' }}>
          <span>scroll_down()</span>
          <div className="w-px h-10 bg-gradient-to-b from-violet-500/60 to-transparent" style={{ animation: 'float 1.5s ease-in-out infinite' }} />
        </div>
      </div>
    </section>
  );
};

export default Hero;
