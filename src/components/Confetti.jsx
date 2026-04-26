import { useState, useEffect, useRef } from 'react';

const CONFETTI_COLORS = ['#7c3aed', '#06b6d4', '#ec4899', '#f59e0b', '#10b981', '#f97316'];

const ConfettiPiece = ({ style }) => (
  <div
    className="fixed pointer-events-none z-50 text-lg"
    style={style}
  >
    {style.char}
  </div>
);

const Confetti = ({ active }) => {
  const [pieces, setPieces] = useState([]);

  useEffect(() => {
    if (!active) return;
    const symbols = ['🎉', '⭐', '✨', '🎊', '💜', '🔷', '💎'];
    const newPieces = Array.from({ length: 48 }, (_, i) => ({
      id: i,
      char: symbols[Math.floor(Math.random() * symbols.length)],
      left: `${Math.random() * 100}%`,
      animationDuration: `${2 + Math.random() * 3}s`,
      animationDelay: `${Math.random() * 1.5}s`,
      fontSize: `${12 + Math.floor(Math.random() * 16)}px`,
      top: '-30px',
    }));
    setPieces(newPieces);
    const timer = setTimeout(() => setPieces([]), 5000);
    return () => clearTimeout(timer);
  }, [active]);

  return (
    <>
      {pieces.map(p => (
        <ConfettiPiece
          key={p.id}
          style={{
            left: p.left,
            top: p.top,
            fontSize: p.fontSize,
            char: p.char,
            animation: `confettiFall ${p.animationDuration} ${p.animationDelay} ease-in forwards`,
          }}
        />
      ))}
    </>
  );
};

export default Confetti;
