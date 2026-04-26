import { useState, useEffect, useRef } from 'react';

const WISHES = [
  {
    id: 1,
    icon: '🌲',
    title: 'Balanced Tree',
    complexity: 'O(log n) stability',
    color: '#10b981',
    message:
      'Wish you a life like a perfectly balanced AVL tree — no matter how many insertions or deletions life throws, you always rebalance. Never skewed, always optimal.',
    tag: 'Tree Theory',
  },
  {
    id: 2,
    icon: '💡',
    title: 'Optimal Solution',
    complexity: 'O(1) excellence',
    color: '#f59e0b',
    message:
      'In every test case life runs, you are the optimal solution. Not just "accepted" — but the most elegant, efficient, and brilliant one in the editorial.',
    tag: 'Dynamic Programming',
  },
  {
    id: 3,
    icon: '♾️',
    title: 'DP Wishlist',
    complexity: 'O(n²) depth',
    color: '#8b5cf6',
    message:
      "May your DP table always be filled with correct values. May you find the optimal substructure in every challenge. Your future is not memoized — it's freshly computed and infinite.",
    tag: 'Memorization',
  },
  {
    id: 4,
    icon: '🔗',
    title: 'Graph of Life',
    complexity: 'Dijkstra shortcut',
    color: '#06b6d4',
    message:
      "Life is a directed graph, and you've already found the shortest path ahead. With BFS of curiosity and DFS of dedication, no vertex is out of reach for you.",
    tag: 'Graph Theory',
  },
  {
    id: 5,
    icon: '🔄',
    title: 'Recursion of Growth',
    complexity: 'Base case: birthday',
    color: '#ec4899',
    message:
      "You grow recursively — each year calling a better version of yourself, until you hit the global maximum. Happy birthday = happyBirthday(abhilash, year + 1).",
    tag: 'Recursion',
  },
  {
    id: 6,
    icon: '⚡',
    title: 'Time Complexity',
    complexity: 'O(∞ happiness)',
    color: '#f97316',
    message:
      "May your happiness have no upper bound — not O(n), not O(n²), but a flat O(∞). May every day compile error-free and every submission be \"Accepted\" on the first try.",
    tag: 'Analysis',
  },
];

const WishCard = ({ wish, delay }) => {
  const [flipped, setFlipped] = useState(false);
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="cursor-pointer"
      style={{
        perspective: '1000px',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(30px)',
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
      }}
      onClick={() => setFlipped(f => !f)}
    >
      <div
        className="relative w-full transition-all duration-700"
        style={{
          transformStyle: 'preserve-3d',
          transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
          minHeight: '260px',
        }}
      >
        {/* Front */}
        <div
          className="absolute inset-0 glass rounded-2xl p-6 flex flex-col"
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            border: `1px solid ${wish.color}33`,
          }}
          onMouseEnter={e => {
            e.currentTarget.style.boxShadow = `0 20px 50px ${wish.color}33`;
            e.currentTarget.style.borderColor = `${wish.color}66`;
          }}
          onMouseLeave={e => {
            e.currentTarget.style.boxShadow = '';
            e.currentTarget.style.borderColor = `${wish.color}33`;
          }}
        >
          {/* Top */}
          <div className="flex items-start justify-between mb-4">
            <span className="text-4xl">{wish.icon}</span>
            <span
              className="font-mono text-xs px-2 py-1 rounded-full"
              style={{
                color: wish.color,
                background: `${wish.color}1a`,
                border: `1px solid ${wish.color}33`,
              }}
            >
              {wish.complexity}
            </span>
          </div>

          <h3 className="text-xl font-black mb-2 text-white">{wish.title}</h3>
          <p className="text-slate-400 text-sm leading-relaxed flex-1">
            {wish.message.slice(0, 80)}...
          </p>

          <div className="flex items-center justify-between mt-4">
            <span
              className="text-xs font-mono px-2 py-0.5 rounded"
              style={{ color: `${wish.color}cc`, background: `${wish.color}11` }}
            >
              #{wish.tag}
            </span>
            <span className="text-xs text-slate-600 font-mono">click to expand →</span>
          </div>
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 rounded-2xl p-6 flex flex-col justify-between"
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            background: `linear-gradient(135deg, ${wish.color}18, ${wish.color}08)`,
            border: `1px solid ${wish.color}55`,
            boxShadow: `0 0 40px ${wish.color}22`,
          }}
        >
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">{wish.icon}</span>
              <h3 className="font-black text-lg" style={{ color: wish.color }}>{wish.title}</h3>
            </div>
            <p className="text-slate-200 text-sm leading-relaxed">{wish.message}</p>
          </div>
          <div className="flex items-center justify-between mt-4 pt-3 border-t border-white/5">
            <span className="font-mono text-xs text-slate-500">{wish.complexity}</span>
            <span className="text-xs text-slate-600 font-mono">click to flip ←</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// Animated tree visualization
const TreeVisualization = () => {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const nodes = [
    { id: 'root', label: 'Abhilash', x: 50, y: 10, color: '#7c3aed', size: 14 },
    { id: 'dsa', label: 'DSA', x: 27, y: 35, color: '#06b6d4', size: 11 },
    { id: 'cp', label: 'CompProg', x: 73, y: 35, color: '#ec4899', size: 11 },
    { id: 'algo', label: 'Algorithms', x: 15, y: 62, color: '#10b981', size: 9 },
    { id: 'ds', label: 'DataStruct', x: 40, y: 62, color: '#f59e0b', size: 9 },
    { id: 'contest', label: 'Contests', x: 62, y: 62, color: '#8b5cf6', size: 9 },
    { id: 'math', label: 'Math', x: 84, y: 62, color: '#f97316', size: 9 },
    { id: 'dp', label: 'DP', x: 8, y: 85, color: '#06b6d4', size: 7 },
    { id: 'graph', label: 'Graphs', x: 24, y: 85, color: '#ec4899', size: 7 },
    { id: 'tree', label: 'Trees', x: 37, y: 85, color: '#10b981', size: 7 },
    { id: 'bsearch', label: 'BSearch', x: 52, y: 85, color: '#f59e0b', size: 7 },
  ];

  const edges = [
    ['root', 'dsa'], ['root', 'cp'],
    ['dsa', 'algo'], ['dsa', 'ds'],
    ['cp', 'contest'], ['cp', 'math'],
    ['algo', 'dp'], ['algo', 'graph'],
    ['ds', 'tree'], ['ds', 'bsearch'],
  ];

  const findNode = id => nodes.find(n => n.id === id);

  return (
    <div
      ref={ref}
      className="glass rounded-2xl p-6"
      style={{ border: '1px solid rgba(124,58,237,0.2)' }}
    >
      <h3 className="font-mono text-violet-400 text-sm uppercase tracking-widest mb-6 flex items-center gap-2">
        <span className="text-cyan-400">{'<'}</span>
        skill_tree.visualize()
        <span className="text-cyan-400">{'>'}</span>
      </h3>
      <div
        className="relative w-full"
        style={{ paddingBottom: '55%', minHeight: 200 }}
      >
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="xMidYMid meet"
        >
          {/* Edges */}
          {edges.map(([a, b]) => {
            const na = findNode(a);
            const nb = findNode(b);
            return (
              <line
                key={`${a}-${b}`}
                x1={na.x} y1={na.y}
                x2={nb.x} y2={nb.y}
                stroke="rgba(124,58,237,0.3)"
                strokeWidth="0.5"
                style={{
                  opacity: visible ? 1 : 0,
                  transition: 'opacity 1s ease 0.3s',
                }}
              />
            );
          })}
          {/* Nodes */}
          {nodes.map((node, i) => (
            <g
              key={node.id}
              style={{
                opacity: visible ? 1 : 0,
                transition: `opacity 0.5s ease ${i * 80}ms, transform 0.5s ease ${i * 80}ms`,
              }}
            >
              <circle
                cx={node.x} cy={node.y}
                r={node.size * 0.45}
                fill={`${node.color}22`}
                stroke={node.color}
                strokeWidth="0.5"
              />
              <circle
                cx={node.x} cy={node.y}
                r={node.size * 0.2}
                fill={node.color}
              />
              <text
                x={node.x} y={node.y + node.size * 0.65}
                textAnchor="middle"
                fontSize={node.size * 0.28}
                fill={'#e2e8f0'}
                fontFamily="JetBrains Mono"
              >
                {node.label}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
};

const WishesSection = () => (
  <section id="wishes" className="relative z-10 py-20 px-4">
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="text-center mb-16">
        <div
          className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full glass"
          style={{ border: '1px solid rgba(236,72,153,0.3)' }}
        >
          <span className="font-mono text-xs text-pink-400 tracking-widest">BIRTHDAY.WISHES</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-black mb-4">
          <span className="gradient-text">DSA-Styled Wishes</span>
        </h2>
        <p className="font-mono text-slate-500 text-sm">
          <span className="text-violet-400">{'// '}</span>
          Every wish is O(heartfelt) — click cards to reveal full message
        </p>
      </div>

      {/* Wish cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
        {WISHES.map((wish, i) => (
          <WishCard key={wish.id} wish={wish} delay={i * 80} />
        ))}
      </div>

      {/* Skill tree */}
      <TreeVisualization />
    </div>
  </section>
);

export default WishesSection;
