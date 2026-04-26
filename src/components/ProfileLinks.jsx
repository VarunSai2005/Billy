// Codeforces SVG Icon
export const CodeforcesIcon = ({ size = 24, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {/* CF Logo recreation — three bars in CF brand style */}
    <rect x="2" y="10" width="4" height="12" rx="1" fill="#1890FF" />
    <rect x="8" y="6" width="4" height="16" rx="1" fill="#F44336" />
    <rect x="14" y="2" width="4" height="20" rx="1" fill="#F44336" />
  </svg>
);

// LeetCode SVG Icon
export const LeetcodeIcon = ({ size = 24, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <path
      d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.263.04l-.084-.08-4.265-4.198a3.021 3.021 0 0 1 0-4.293l3.43-3.682 1.265-1.353a.977.977 0 0 1 1.36 0l2.396 2.393a1.378 1.378 0 0 0 1.951.002 1.38 1.38 0 0 0 .004-1.955l-2.396-2.393a3.664 3.664 0 0 0-2.612-1.082z"
      fill="#FFA116"
    />
    <path
      d="M20.832 8.227a1.38 1.38 0 0 0-1.951.003l-2.396 2.392a3.021 3.021 0 0 1-4.263.04l-.084-.08-4.265-4.198a3.021 3.021 0 0 1 0-4.293"
      fill="#B3B3B3"
      opacity="0.5"
    />
    <rect
      x="4"
      y="15.5"
      width="14"
      height="1.8"
      rx="0.9"
      fill="#FFA116"
      opacity="0.9"
    />
  </svg>
);

// Profile links data
export const PROFILES = [
  {
    id: 'codeforces',
    label: 'Codeforces',
    handle: 'chinnu0378',
    url: 'https://codeforces.com/profile/chinnu0378',
    color: '#1890FF',
    glow: 'rgba(24,144,255,0.35)',
    borderColor: 'rgba(24,144,255,0.3)',
    hoverBg: 'rgba(24,144,255,0.1)',
    tag: 'Competitive Programmer',
    Icon: CodeforcesIcon,
  },
  {
    id: 'leetcode',
    label: 'LeetCode',
    handle: 'abhilashmunnangi',
    url: 'https://leetcode.com/u/abhilashmunnangi/',
    color: '#FFA116',
    glow: 'rgba(255,161,22,0.35)',
    borderColor: 'rgba(255,161,22,0.3)',
    hoverBg: 'rgba(255,161,22,0.1)',
    tag: 'Problem Solver',
    Icon: LeetcodeIcon,
  },
];

// Compact link button (for Hero / Navbar)
export const ProfileLinkButton = ({ profile }) => {
  const { label, handle, url, color, glow, borderColor, hoverBg, Icon } = profile;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      title={`Visit Abhilash's ${label} profile`}
      className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl font-mono text-sm font-medium transition-all duration-300 group"
      style={{
        border: `1px solid ${borderColor}`,
        color: color,
        background: 'rgba(255,255,255,0.03)',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.background = hoverBg;
        e.currentTarget.style.boxShadow = `0 0 20px ${glow}, 0 4px 15px ${glow}`;
        e.currentTarget.style.transform = 'translateY(-2px)';
        e.currentTarget.style.borderColor = color;
      }}
      onMouseLeave={e => {
        e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
        e.currentTarget.style.boxShadow = '';
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.borderColor = borderColor;
      }}
    >
      <Icon size={18} />
      <span>{label}</span>
      <span style={{ color: `${color}88`, fontSize: '11px' }}>@{handle}</span>
      <span
        className="text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-200 ml-0.5"
        style={{ color }}
      >
        ↗
      </span>
    </a>
  );
};

// Large profile card (for Stats section)
export const ProfileCard = ({ profile }) => {
  const { label, handle, url, color, glow, borderColor, tag, Icon } = profile;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="block glass rounded-2xl p-6 transition-all duration-300 group relative overflow-hidden"
      style={{ border: `1px solid ${borderColor}` }}
      onMouseEnter={e => {
        e.currentTarget.style.boxShadow = `0 20px 50px ${glow}, 0 0 30px ${glow}`;
        e.currentTarget.style.borderColor = color;
        e.currentTarget.style.transform = 'translateY(-6px)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.boxShadow = '';
        e.currentTarget.style.borderColor = borderColor;
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      {/* Glow blob */}
      <div
        className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-10 pointer-events-none"
        style={{
          background: `radial-gradient(circle, ${color}, transparent)`,
          transform: 'translate(30%, -30%)',
        }}
      />

      <div className="flex items-start justify-between mb-4">
        {/* Icon circle */}
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center"
          style={{
            background: `${color}18`,
            border: `1px solid ${color}44`,
          }}
        >
          <Icon size={26} />
        </div>
        {/* Arrow */}
        <span
          className="text-xl font-light opacity-30 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300 inline-block"
          style={{ color }}
        >
          ↗
        </span>
      </div>

      <p className="font-mono text-xs uppercase tracking-widest mb-1" style={{ color: `${color}aa` }}>
        {label}
      </p>
      <p className="text-white font-bold text-lg mb-1">@{handle}</p>
      <p className="text-xs text-slate-500 font-mono">{tag}</p>

      {/* Bottom accent bar */}
      <div
        className="absolute bottom-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)` }}
      />
    </a>
  );
};
