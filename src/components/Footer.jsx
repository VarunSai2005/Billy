import { ProfileLinkButton, PROFILES } from './ProfileLinks';

const Footer = () => {
  return (
    <footer className="relative z-10 py-12 px-4 border-t border-white/5">
      <div className="max-w-4xl mx-auto">
        {/* Final message card */}
        <div
          className="glass rounded-2xl p-8 md:p-12 text-center mb-10 relative overflow-hidden"
          style={{
            border: '1px solid rgba(124,58,237,0.3)',
            background: 'linear-gradient(135deg, rgba(124,58,237,0.08) 0%, rgba(6,182,212,0.05) 50%, rgba(236,72,153,0.06) 100%)',
            boxShadow: '0 0 60px rgba(124,58,237,0.1)',
          }}
        >
          {/* Decorative top gradient bar */}
          <div
            className="absolute top-0 left-0 right-0 h-0.5"
            style={{
              background: 'linear-gradient(90deg, #7c3aed, #06b6d4, #ec4899, #f59e0b)',
            }}
          />

          <div className="text-5xl mb-4">🎂</div>
          <h2
            className="text-3xl md:text-4xl font-black mb-4"
            style={{
              background: 'linear-gradient(135deg, #a78bfa, #60a5fa, #f472b6)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Here's to infinite iterations
          </h2>
          <p className="text-slate-300 text-base md:text-lg leading-relaxed max-w-xl mx-auto mb-2">
            May every year bring you closer to your optimal self. May every problem you face have an elegant solution, and may your friendship with life always be O(1).
          </p>
          <p className="font-mono text-slate-500 text-sm mb-8">
            <span className="text-green-400">✓</span>{' '}
            friendship.execute(forever) → <span className="text-cyan-400">ACCEPTED</span>
          </p>

          {/* Code snippet */}
          <div
            className="inline-block text-left font-mono text-sm px-6 py-4 rounded-xl mb-6"
            style={{
              background: 'rgba(13,17,23,0.8)',
              border: '1px solid rgba(124,58,237,0.2)',
              boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
            }}
          >
            <div>
              <span className="text-violet-400">while </span>
              <span className="text-slate-300">(</span>
              <span className="text-cyan-400">life</span>
              <span className="text-slate-300">.</span>
              <span className="text-yellow-400">hasNextDay</span>
              <span className="text-slate-300">()) {'{'}</span>
            </div>
            <div className="pl-6">
              <span className="text-cyan-400">abhilash</span>
              <span className="text-slate-300">.</span>
              <span className="text-green-400">keepWinning</span>
              <span className="text-slate-300">();</span>
            </div>
            <div>
              <span className="text-slate-300">{'}'}</span>
            </div>
            <div className="mt-2 text-slate-600">
              <span className="text-violet-400">{'// '}</span>
              Happy Birthday, legend 🎉
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {['#DSA', '#CompProg', '#Legend', '#HappyBirthday', '#Abhilash'].map(tag => (
              <span
                key={tag}
                className="font-mono text-xs px-3 py-1.5 rounded-full glass text-violet-300"
                style={{ border: '1px solid rgba(124,58,237,0.25)' }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Profile links row */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {PROFILES.map(profile => (
            <ProfileLinkButton key={profile.id} profile={profile} />
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-600">
          <span>
            Built with{' '}
            <span className="text-violet-400">React</span> +{' '}
            <span className="text-cyan-400">Tailwind</span> +{' '}
            <span className="text-pink-400">❤️</span>
            {' '}for Abhilash
          </span>
          <span>runtime: O(eternal) &nbsp;|&nbsp; memory: O(heart)</span>
          <span className="text-green-400">© {new Date().getFullYear()} — All Birthday Tests Passed ✓</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
