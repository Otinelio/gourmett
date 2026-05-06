import { useEffect, useRef } from 'react';

export function useScrollReveal(options = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const children = el.querySelectorAll('.reveal');
    if (children.length === 0 && el.classList.contains('reveal')) {
      // Single element mode
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            el.classList.add('revealed');
            observer.disconnect();
          }
        },
        { threshold: 0.15, ...options }
      );
      observer.observe(el);
      return () => observer.disconnect();
    }

    // Multiple children mode with stagger
    const stagger = options.stagger || 100;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add('revealed');
            }, i * stagger);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, ...options }
    );

    children.forEach(child => observer.observe(child));
    return () => observer.disconnect();
  }, []);

  return ref;
}
