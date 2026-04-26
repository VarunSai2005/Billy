import { useState, useEffect, useRef } from 'react';

const TIMELINE = [
  {
    year: 'Year 1',
    event: 'First Hello World',
    desc: 'The compiler of life executed its first program. Runtime: flawless.',
    icon: '👶',
    color: '#7c3aed',
  },
  {
    year: 'Discovery',
    event: 'Discovered DSA',
    desc: 'Stack, Queue, Trees — found his calling. Time complexity dropped to O(1) for every problem.',
    icon: '🧩',
    color: '#06b6d4',
  },
  {
    year: 'Level Up',
    event: 'Competitive Programming',
    desc: 'Entered the arena. Ranked up faster than a Dijkstra traversal on a sparse graph.',
    icon: '🏆',
    color: '#f59e0b',
  },
  {
    year: 'Mastery',
    event: 'Graph Theory & DP',
    desc: 'Mastered dynamic programming. Every problem now has optimal substructure in his hands.',
    icon: '⚡',
    color: '#ec4899',
  },
  {
    year: 'Today',
    event: 'Legendary Status 🎂',
    desc: "Birthday reached. Achievement unlocked: LEGENDARY. The journey continues — unbounded.",
    icon: '🎉',
    color: '#10b981',
    active: true,
  },
];

const QUOTES = [
  { text: "The best algorithm for life is to keep iterating and never stop optimizing.", author: 'Abhilash\'s Philosophy' },
  { text: 'A bug is just an undiscovered feature waiting for a smarter compiler.', author: 'Competitive Programmer Wisdom' },
  { text: 'Don\'t just solve the problem — find the O(1) solution.', author: 'DSA Mindset' },
];

const TimelineSection = () => {
  const [visibleItems, setVisibleItems] = useState([]);
  const [quoteIdx, setQuoteIdx] = useState(0);
  const itemRefs = useRef([]);

  useEffect(() => {
    const observers = itemRefs.current.map((ref, i) => {
      if (!ref) return null;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisibleItems(prev => [...new Set([...prev, i])]);
          }
        },
        { threshold: 0.2 }
      );
      observer.observe(ref);
      return observer;
    });
    return () => observers.forEach(obs => obs?.disconnect());
  }, []);

  // Rotate quotes
  useEffect(() => {
    const interval = setInterval(() => {
      setQuoteIdx(i => (i + 1) % QUOTES.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="journey" className="relative z-10 py-20 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div
            className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full glass"
            style={{ border: '1px solid rgba(245,158,11,0.3)' }}
          >
            <span className="font-mono text-xs text-yellow-400 tracking-widest">JOURNEY.LOG</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            <span className="gradient-text">The Journey</span>
          </h2>
          <p className="font-mono text-slate-500 text-sm">
            <span className="text-violet-400">{'// '}</span>
            git log --all --oneline --graph
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px"
            style={{
              background: 'linear-gradient(180deg, #7c3aed 0%, #06b6d4 50%, #ec4899 100%)',
              transform: 'translateX(-50%)',
            }}
          />

          <div className="space-y-10">
            {TIMELINE.map((item, i) => {
              const isLeft = i % 2 === 0;
              const isVisible = visibleItems.includes(i);
              return (
                <div
                  key={i}
                  ref={el => (itemRefs.current[i] = el)}
                  className={`relative flex items-center ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'} flex-row gap-0 md:gap-8`}
                  style={{
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible
                      ? 'translateX(0)'
                      : `translateX(${isLeft ? '-30px' : '30px'})`,
                    transition: 'opacity 0.6s ease, transform 0.6s ease',
                  }}
                >
                  {/* Node dot */}
                  <div
                    className="absolute left-6 md:left-1/2 w-5 h-5 rounded-full flex items-center justify-center z-10"
                    style={{
                      transform: 'translate(-50%, 0)',
                      background: item.color,
                      boxShadow: `0 0 15px ${item.color}, 0 0 30px ${item.color}55`,
                    }}
                  >
                    {item.active && (
                      <span
                        className="absolute inset-0 rounded-full"
                        style={{
                          background: item.color,
                          animation: 'ping-slow 1.5s ease-in-out infinite',
                          opacity: 0.6,
                        }}
                      />
                    )}
                  </div>

                  {/* Spacer for mobile */}
                  <div className="w-12 md:hidden flex-shrink-0" />

                  {/* Card */}
                  <div
                    className="flex-1 glass rounded-xl p-5 ml-4 md:ml-0 md:max-w-xs"
                    style={{
                      border: `1px solid ${item.color}33`,
                      background: `linear-gradient(135deg, rgba(2,0,16,0.9), ${item.color}08)`,
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.boxShadow = `0 10px 40px ${item.color}33`;
                      e.currentTarget.style.borderColor = `${item.color}66`;
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.boxShadow = '';
                      e.currentTarget.style.borderColor = `${item.color}33`;
                    }}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xl">{item.icon}</span>
                      <span
                        className="font-mono text-xs px-2 py-0.5 rounded-full"
                        style={{ color: item.color, background: `${item.color}1a`, border: `1px solid ${item.color}33` }}
                      >
                        {item.year}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-white mb-1">{item.event}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
                  </div>

                  {/* Desktop spacer */}
                  <div className="hidden md:block flex-1" />
                </div>
              );
            })}
          </div>
        </div>

        {/* Rotating quote box */}
        <div
          className="mt-20 glass rounded-2xl p-8 text-center relative overflow-hidden"
          style={{ border: '1px solid rgba(124,58,237,0.2)' }}
        >
          <div
            className="absolute inset-0 opacity-5"
            style={{ background: 'radial-gradient(circle at center, #7c3aed, transparent)' }}
          />
          <div className="relative z-10">
            <div className="text-violet-400 text-3xl mb-4 font-mono">"</div>
            <p
              key={quoteIdx}
              className="text-lg text-slate-200 font-medium max-w-2xl mx-auto mb-4 leading-relaxed"
              style={{ animation: 'slideInUp 0.5s ease forwards' }}
            >
              {QUOTES[quoteIdx].text}
            </p>
            <p
              className="font-mono text-xs text-violet-400"
              style={{ animation: 'slideInUp 0.5s ease 0.1s both' }}
            >
              — {QUOTES[quoteIdx].author}
            </p>
            <div className="flex justify-center gap-2 mt-6">
              {QUOTES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setQuoteIdx(i)}
                  className="w-2 h-2 rounded-full transition-all duration-300"
                  style={{
                    background: i === quoteIdx ? '#7c3aed' : 'rgba(124,58,237,0.2)',
                    transform: i === quoteIdx ? 'scale(1.3)' : 'scale(1)',
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;
