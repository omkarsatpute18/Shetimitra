import React from 'react';

export const FloatingParticles = () => {
  // Pre-calculated static pseudo-random values to avoid hydration mismatch
  const particles = [
    { id: 1, top: '15%', left: '8%', size: 6, delay: '0s', duration: '7s' },
    { id: 2, top: '25%', left: '22%', size: 8, delay: '1.5s', duration: '9s' },
    { id: 3, top: '18%', left: '42%', size: 5, delay: '3s', duration: '8s' },
    { id: 4, top: '32%', left: '60%', size: 7, delay: '0.8s', duration: '10s' },
    { id: 5, top: '20%', left: '78%', size: 6, delay: '2.2s', duration: '7.5s' },
    { id: 6, top: '40%', left: '90%', size: 5, delay: '4s', duration: '8.5s' },
    { id: 7, top: '55%', left: '14%', size: 7, delay: '1.2s', duration: '9.2s' },
    { id: 8, top: '65%', left: '33%', size: 6, delay: '2.8s', duration: '8.1s' },
    { id: 9, top: '50%', left: '52%', size: 8, delay: '0.3s', duration: '11s' },
    { id: 10, top: '62%', left: '70%', size: 5, delay: '3.5s', duration: '7.8s' },
    { id: 11, top: '75%', left: '84%', size: 7, delay: '1.9s', duration: '9.5s' },
    { id: 12, top: '45%', left: '4%', size: 6, delay: '2.5s', duration: '8.8s' },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0" aria-hidden="true">
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute rounded-full bg-emerald-400/40 animate-particle-float"
          style={{
            top: p.top,
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDelay: p.delay,
            animationDuration: p.duration,
            filter: 'blur(0.5px)',
          }}
        />
      ))}
    </div>
  );
};
