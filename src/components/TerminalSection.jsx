import { useState, useEffect, useRef } from 'react';

const TERMINAL_PROGRAMS = [
  {
    filename: 'birthday.cpp',
    lines: [
      { delay: 0, text: '$ g++ -O2 -o birthday birthday.cpp', type: 'cmd' },
      { delay: 600, text: 'Compiling... ████████████████ 100%', type: 'info' },
      { delay: 1200, text: '✓ Compilation successful (0 warnings, 0 errors)', type: 'success' },
      { delay: 1800, text: '', type: 'empty' },
      { delay: 1900, text: '$ ./birthday --name="Abhilash" --mode=celebrate', type: 'cmd' },
      { delay: 2500, text: '>> Initializing friendship module... ✓', type: 'info' },
      { delay: 3000, text: '>> Loading DSA powers... ████████ LEGENDARY ✓', type: 'info' },
      { delay: 3500, text: '>> Running happiness.execute()... ✓', type: 'info' },
      { delay: 4000, text: '', type: 'empty' },
      { delay: 4200, text: '██████████████████████████████████████████', type: 'highlight' },
      { delay: 4400, text: '  🎉 HAPPY BIRTHDAY ABHILASH! 🎉', type: 'highlight' },
      { delay: 4600, text: '  You are the optimal solution to every challenge.', type: 'highlight' },
      { delay: 4800, text: '██████████████████████████████████████████', type: 'highlight' },
      { delay: 5000, text: '', type: 'empty' },
      { delay: 5100, text: '>> Status: All birthday tests PASSED ✅', type: 'success' },
      { delay: 5500, text: '>> Memory usage: O(1) — lean and clean', type: 'info' },
      { delay: 5900, text: '>> Time complexity: O(∞ joy)', type: 'info' },
      { delay: 6300, text: '>> Exit code: 0 (The only perfect exit)', type: 'success' },
    ],
  },
  {
    filename: 'friendship.py',
    lines: [
      { delay: 0, text: '$ python3 friendship.py', type: 'cmd' },
      { delay: 400, text: '>>> import abhilash as goat', type: 'info' },
      { delay: 1000, text: '>>> goat.skill_level()', type: 'info' },
      { delay: 1500, text: "\"LEGENDARY — faster than O(1)\"", type: 'success' },
      { delay: 2000, text: '>>> goat.solve("any_problem")', type: 'info' },
      { delay: 2600, text: 'Accepted ✓ (Rank #1, Time: 0ms)', type: 'success' },
      { delay: 3200, text: '>>> friendship.strength("abhilash")', type: 'info' },
      { delay: 3800, text: 'UNBREAKABLE — no edge case can break this bond 💜', type: 'highlight' },
      { delay: 4400, text: '>>> print(f"🎂 Happy {age}th Birthday!")', type: 'info' },
      { delay: 4900, text: '🎂 Happy Birthday! Keep solving, keep winning!', type: 'highlight' },
    ],
  },
  {
    filename: 'life.js',
    lines: [
      { delay: 0, text: '$ node life.js', type: 'cmd' },
      { delay: 400, text: 'const abhilash = new Legend({ name: "Abhilash" });', type: 'info' },
      { delay: 1000, text: 'abhilash.level // => "Grandmaster"', type: 'success' },
      { delay: 1600, text: 'abhilash.solve(problem) // => Always ACC', type: 'success' },
      { delay: 2200, text: 'abhilash.birthday.celebrate()', type: 'info' },
      { delay: 2800, text: '🎊 Celebration initialized!', type: 'highlight' },
      { delay: 3400, text: '>> Cakes baked: ∞', type: 'info' },
      { delay: 3900, text: '>> Wishes sent: ∞', type: 'info' },
      { delay: 4500, text: '>> Happiness level: MAX_INT + 1', type: 'success' },
      { delay: 5100, text: '// May your code always compile, friend! 🚀', type: 'highlight' },
    ],
  },
];

const LINE_COLORS = {
  cmd: '#a5f3fc',
  info: '#94a3b8',
  success: '#4ade80',
  empty: 'transparent',
  highlight: '#f0abfc',
  error: '#f87171',
};

const LINE_PREFIXES = {
  cmd: '',
  info: '  ',
  success: '  ',
  empty: '',
  highlight: '  ',
  error: '  ✗ ',
};

const TerminalSection = ({ triggerRun }) => {
  const [activeProgram, setActiveProgram] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [visibleLines, setVisibleLines] = useState([]);
  const [currentChar, setCurrentChar] = useState('');
  const [typingLine, setTypingLine] = useState(null);
  const terminalRef = useRef(null);
  const timeoutsRef = useRef([]);

  const clearTimeouts = () => {
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];
  };

  const runProgram = (programIdx = activeProgram) => {
    clearTimeouts();
    setVisibleLines([]);
    setIsRunning(true);
    setCurrentChar('');
    setTypingLine(null);

    const prog = TERMINAL_PROGRAMS[programIdx];
    prog.lines.forEach((line, i) => {
      const t = setTimeout(() => {
        setVisibleLines(prev => [...prev, line]);
        if (i === prog.lines.length - 1) {
          setTimeout(() => setIsRunning(false), 500);
        }
      }, line.delay);
      timeoutsRef.current.push(t);
    });
  };

  // external trigger from hero button
  useEffect(() => {
    if (triggerRun) {
      setTimeout(() => {
        document.getElementById('terminal-section')?.scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => runProgram(0), 600);
      }, 100);
    }
  }, [triggerRun]);

  // auto-scroll
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [visibleLines]);

  return (
    <section id="terminal-section" className="relative z-10 py-20 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div
            className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full glass"
            style={{ border: '1px solid rgba(6,182,212,0.3)' }}
          >
            <span className="font-mono text-xs text-cyan-400 tracking-widest">EXECUTE.BIRTHDAY</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            <span className="gradient-text">Code Terminal</span>
          </h2>
          <p className="font-mono text-slate-500 text-sm">
            <span className="text-violet-400">{'// '}</span>
            Watch the magic compile in real-time
          </p>
        </div>

        {/* Program selector */}
        <div className="flex gap-2 mb-3 flex-wrap">
          {TERMINAL_PROGRAMS.map((prog, i) => (
            <button
              key={prog.filename}
              onClick={() => { setActiveProgram(i); }}
              className="font-mono text-xs px-4 py-2 rounded-t-lg transition-all duration-200"
              style={{
                background: activeProgram === i ? '#0d1117' : 'rgba(255,255,255,0.03)',
                color: activeProgram === i ? '#06b6d4' : '#475569',
                border: `1px solid ${activeProgram === i ? 'rgba(6,182,212,0.4)' : 'rgba(255,255,255,0.05)'}`,
                borderBottom: activeProgram === i ? '1px solid #0d1117' : undefined,
              }}
            >
              📄 {prog.filename}
            </button>
          ))}
        </div>

        {/* Terminal window */}
        <div
          className="terminal-window overflow-hidden"
          style={{ boxShadow: '0 0 60px rgba(124,58,237,0.15), 0 0 120px rgba(6,182,212,0.08)' }}
        >
          {/* Title bar */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/5">
            <div className="flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/80 hover:bg-red-400 cursor-pointer transition-colors" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80 hover:bg-yellow-400 cursor-pointer transition-colors" />
                <div className="w-3 h-3 rounded-full bg-green-500/80 hover:bg-green-400 cursor-pointer transition-colors" />
              </div>
              <span className="font-mono text-xs text-slate-500 ml-2">
                {TERMINAL_PROGRAMS[activeProgram].filename}
              </span>
            </div>
            <div className="flex items-center gap-3">
              {isRunning && (
                <span className="flex items-center gap-1.5 font-mono text-xs text-yellow-400">
                  <span
                    className="w-2 h-2 rounded-full bg-yellow-400"
                    style={{ animation: 'ping-slow 1s ease-in-out infinite' }}
                  />
                  Running...
                </span>
              )}
              {!isRunning && visibleLines.length > 0 && (
                <span className="flex items-center gap-1.5 font-mono text-xs text-green-400">
                  <span className="w-2 h-2 rounded-full bg-green-400" />
                  Completed
                </span>
              )}
            </div>
          </div>

          {/* Terminal body */}
          <div
            ref={terminalRef}
            className="p-5 font-mono text-sm min-h-64 max-h-96 overflow-y-auto space-y-0.5"
            style={{ scrollBehavior: 'smooth' }}
          >
            {visibleLines.length === 0 && !isRunning && (
              <div className="text-slate-600 text-xs">
                <span className="text-cyan-400">abhilash@birthday-os</span>
                <span className="text-slate-500">:</span>
                <span className="text-violet-400">~/celebrate</span>
                <span className="text-slate-400">$ </span>
                <span
                  className="inline-block w-2 h-4 bg-cyan-400 align-middle ml-0.5"
                  style={{ animation: 'blink 1s ease-in-out infinite' }}
                />
              </div>
            )}
            {visibleLines.map((line, i) => (
              <div
                key={i}
                className="leading-7"
                style={{
                  color: LINE_COLORS[line.type] || '#94a3b8',
                  animation: 'slideInUp 0.2s ease forwards',
                  fontWeight: line.type === 'highlight' ? 600 : 400,
                }}
              >
                {line.type === 'cmd' && (
                  <span className="text-green-400">
                    <span className="text-cyan-400">abhilash@birthday-os</span>
                    <span className="text-slate-500">:</span>
                    <span className="text-violet-400">~/celebrate</span>
                    <span className="text-slate-300">$ </span>
                  </span>
                )}
                {line.text}
                {i === visibleLines.length - 1 && isRunning && (
                  <span
                    className="inline-block w-2 h-4 bg-cyan-400 align-middle ml-0.5"
                    style={{ animation: 'blink 0.7s ease-in-out infinite' }}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Run button */}
          <div className="border-t border-white/5 p-4 flex items-center gap-3">
            <button
              onClick={() => runProgram(activeProgram)}
              disabled={isRunning}
              className="flex items-center gap-2 px-6 py-2.5 rounded-lg font-mono text-sm font-bold transition-all duration-300"
              style={{
                background: isRunning
                  ? 'rgba(124,58,237,0.15)'
                  : 'linear-gradient(135deg, #7c3aed, #06b6d4)',
                color: isRunning ? '#475569' : '#fff',
                cursor: isRunning ? 'not-allowed' : 'pointer',
                boxShadow: isRunning ? 'none' : '0 0 20px rgba(124,58,237,0.4)',
              }}
              onMouseEnter={e => {
                if (!isRunning) e.currentTarget.style.boxShadow = '0 0 30px rgba(6,182,212,0.6)';
              }}
              onMouseLeave={e => {
                if (!isRunning) e.currentTarget.style.boxShadow = '0 0 20px rgba(124,58,237,0.4)';
              }}
            >
              {isRunning ? (
                <><span className="inline-block w-3 h-3 border-2 border-slate-500 border-t-cyan-400 rounded-full" style={{ animation: 'rotateGlow 0.8s linear infinite' }} /> Executing...</>
              ) : (
                <><span>▶</span> Run Program</>
              )}
            </button>
            <button
              onClick={() => { clearTimeouts(); setVisibleLines([]); setIsRunning(false); }}
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg font-mono text-sm text-slate-500 transition-all duration-200"
              style={{ border: '1px solid rgba(255,255,255,0.05)' }}
              onMouseEnter={e => { e.currentTarget.style.color = '#f87171'; e.currentTarget.style.borderColor = 'rgba(248,113,113,0.3)'; }}
              onMouseLeave={e => { e.currentTarget.style.color = '#475569'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)'; }}
            >
              ✕ Clear
            </button>
            <span className="ml-auto font-mono text-xs text-slate-600">
              {visibleLines.length} lines
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TerminalSection;
