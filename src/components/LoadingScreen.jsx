import { useState, useEffect } from 'react';
import './LoadingScreen.css';

export default function LoadingScreen() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 100);
    const t2 = setTimeout(() => setPhase(2), 700);
    const t3 = setTimeout(() => setPhase(3), 1400);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  return (
    <div className={`loading-screen ${phase >= 3 ? 'loading-fade-out' : ''}`}>
      <div className="loading-content">
        <h1 className={`loading-logo ${phase >= 1 ? 'loading-visible' : ''}`}>
          Le Gourmet
        </h1>
        <p className={`loading-subtitle ${phase >= 1 ? 'loading-visible' : ''}`}>
          Restaurant Gastronomique
        </p>
        <div className={`loading-line ${phase >= 2 ? 'loading-line-animate' : ''}`} />
      </div>
    </div>
  );
}
