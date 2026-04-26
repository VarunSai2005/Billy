import { useState, useEffect } from 'react';

const NAV_LINKS = [
  { label: 'Stats', href: '#stats' },
  { label: 'Terminal', href: '#terminal-section' },
  { label: 'Wishes', href: '#wishes' },
  { label: 'Journey', href: '#journey' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled
          ? 'rgba(2,0,16,0.85)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(124,58,237,0.15)' : '1px solid transparent',
      }}
    >
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center font-mono font-black text-sm"
            style={{
              background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
              boxShadow: '0 0 15px rgba(124,58,237,0.4)',
            }}
          >
            A
          </div>
          <span className="font-mono text-sm font-bold">
            <span className="text-violet-400">{'<'}</span>
            <span className="text-white">Abhilash</span>
            <span className="text-cyan-400">{'.birthday'}</span>
            <span className="text-violet-400">{' />'}</span>
          </span>
        </div>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map(link => (
            <a
              key={link.label}
              href={link.href}
              className="font-mono text-sm px-4 py-2 rounded-lg text-slate-400 transition-all duration-200"
              onMouseEnter={e => {
                e.currentTarget.style.color = '#a78bfa';
                e.currentTarget.style.background = 'rgba(124,58,237,0.1)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.color = '';
                e.currentTarget.style.background = '';
              }}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Status pill */}
        <div
          className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full glass"
          style={{ border: '1px solid rgba(16,185,129,0.3)' }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full bg-green-400"
            style={{ animation: 'ping-slow 2s ease-in-out infinite' }}
          />
          <span className="font-mono text-xs text-green-400">Live</span>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-slate-400 hover:text-white transition-colors p-2"
          onClick={() => setMenuOpen(o => !o)}
        >
          <div className="space-y-1">
            {[0, 1, 2].map(i => (
              <span
                key={i}
                className="block w-5 h-0.5 bg-current transition-all duration-300"
                style={{
                  transform:
                    menuOpen && i === 0 ? 'rotate(45deg) translate(3px, 3px)' :
                    menuOpen && i === 1 ? 'scaleX(0)' :
                    menuOpen && i === 2 ? 'rotate(-45deg) translate(3px, -3px)' :
                    'none',
                  opacity: menuOpen && i === 1 ? 0 : 1,
                }}
              />
            ))}
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className="md:hidden overflow-hidden transition-all duration-300"
        style={{
          maxHeight: menuOpen ? '200px' : '0',
          opacity: menuOpen ? 1 : 0,
        }}
      >
        <div
          className="px-4 pb-4 space-y-1"
          style={{ background: 'rgba(2,0,16,0.95)', borderTop: '1px solid rgba(124,58,237,0.1)' }}
        >
          {NAV_LINKS.map(link => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block font-mono text-sm px-4 py-2.5 rounded-lg text-slate-400 hover:text-violet-400 hover:bg-violet-400/10 transition-all duration-200"
            >
              {'>'} {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
