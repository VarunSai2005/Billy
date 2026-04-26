import { useEffect, useRef } from 'react';

const MatrixBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノ{}[]()<>=+-*/%;:ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const fontSize = 13;
    let columns = Math.floor(canvas.width / fontSize);
    let drops = Array(columns).fill(1);

    const draw = () => {
      ctx.fillStyle = 'rgba(2, 0, 16, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Cycle through multiple neon colors
      const colors = ['#7c3aed', '#06b6d4', '#ec4899', '#10b981', '#8b5cf6'];

      ctx.font = `${fontSize}px JetBrains Mono, monospace`;

      drops.forEach((y, i) => {
        const text = chars[Math.floor(Math.random() * chars.length)];
        const colorIndex = Math.floor(i / columns * colors.length) % colors.length;
        
        // Leading character is brighter
        if (y * fontSize < canvas.height * 0.3) {
          ctx.fillStyle = '#ffffff';
        } else {
          ctx.fillStyle = colors[colorIndex];
        }
        
        ctx.fillText(text, i * fontSize, y * fontSize);

        if (y * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      });
    };

    const interval = setInterval(draw, 50);
    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="matrix-canvas"
      style={{ opacity: 0.1 }}
    />
  );
};

export default MatrixBackground;
