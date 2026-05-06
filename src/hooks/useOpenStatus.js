import { useState, useEffect } from 'react';

export function useOpenStatus() {
  const [isOpen, setIsOpen] = useState(false);
  const [label, setLabel] = useState('');

  useEffect(() => {
    function check() {
      // Africa/Lome is UTC+0
      const now = new Date();
      const utc = new Date(now.toLocaleString('en-US', { timeZone: 'Africa/Lome' }));
      const day = utc.getDay(); // 0=Sun, 1=Mon
      const hours = utc.getHours();
      const minutes = utc.getMinutes();
      const time = hours * 60 + minutes;

      // Monday = closed
      if (day === 1) {
        setIsOpen(false);
        setLabel('Fermé — Lundi');
        return;
      }

      // 11:30–15:00 (690–900) or 19:00–23:00 (1140–1380)
      const lunch = time >= 690 && time < 900;
      const dinner = time >= 1140 && time < 1380;

      if (lunch || dinner) {
        setIsOpen(true);
        setLabel(lunch ? 'Ouvert — Service du midi' : 'Ouvert — Service du soir');
      } else {
        setIsOpen(false);
        setLabel('Fermé');
      }
    }

    check();
    const interval = setInterval(check, 60000);
    return () => clearInterval(interval);
  }, []);

  return { isOpen, label };
}
