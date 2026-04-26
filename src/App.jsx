import { useState } from 'react';
import MatrixBackground from './components/MatrixBackground';
import Confetti from './components/Confetti';
import Hero from './components/Hero';
import StatsSection from './components/StatsSection';
import TerminalSection from './components/TerminalSection';
import WishesSection from './components/WishesSection';
import TimelineSection from './components/TimelineSection';
import Footer from './components/Footer';
import Navbar from './components/Navbar';

function App() {
  const [confettiActive, setConfettiActive] = useState(false);
  const [terminalTrigger, setTerminalTrigger] = useState(0);

  const handleRunApp = () => {
    setConfettiActive(false);
    setTimeout(() => setConfettiActive(true), 50);
    setTerminalTrigger(t => t + 1);
  };

  return (
    <div className="relative min-h-screen bg-[#020010] scanline">
      {/* Background layer */}
      <MatrixBackground />

      {/* Radial ambient glows */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 10% 20%, rgba(124,58,237,0.12) 0%, transparent 60%),' +
            'radial-gradient(ellipse 50% 40% at 90% 80%, rgba(6,182,212,0.1) 0%, transparent 60%),' +
            'radial-gradient(ellipse 40% 30% at 50% 50%, rgba(236,72,153,0.06) 0%, transparent 70%)',
        }}
      />

      {/* Confetti */}
      <Confetti active={confettiActive} />

      {/* Content */}
      <div className="relative z-10">
        <Navbar />
        <Hero onRunApp={handleRunApp} />
        <StatsSection />
        <TerminalSection triggerRun={terminalTrigger} />
        <WishesSection />
        <TimelineSection />
        <Footer />
      </div>
    </div>
  );
}

export default App;
