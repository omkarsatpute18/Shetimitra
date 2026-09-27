import React from 'react';

/**
 * AnimatedCropField
 * Recreates the authentic Indian wheat/crop field visible in the Agro Vision reference.
 * Features:
 * - Varied heights and natural curvature
 * - Slender green stalks with branching leaves
 * - Golden wheat heads with grain segments and awns
 * - Layered foreground and background for visual depth
 * - Gentle realistic wind sway with bottom-anchored transform origin
 * - Staggered CSS animation timing (3-5s) with subtle degree range (-2deg to +2deg)
 * - Safe for mobile, zero horizontal scroll, prefers-reduced-motion compliant
 */
export const AnimatedCropField = () => {
  // Foreground stalks definition across 0% to 100% width
  const foregroundCrops = [
    { left: '1%', height: 290, delay: '0s', dur: '4.2s', sway: 'sway-a', skew: -1 },
    { left: '4%', height: 350, delay: '0.8s', dur: '4.8s', sway: 'sway-b', skew: 1.5 },
    { left: '7%', height: 260, delay: '1.4s', dur: '3.9s', sway: 'sway-c', skew: -0.5 },
    { left: '11%', height: 330, delay: '0.3s', dur: '4.5s', sway: 'sway-a', skew: 1 },
    { left: '15%', height: 270, delay: '2.1s', dur: '5.1s', sway: 'sway-b', skew: -1.2 },
    { left: '18%', height: 360, delay: '1.1s', dur: '4.1s', sway: 'sway-c', skew: 0.8 },
    { left: '22%', height: 310, delay: '0.5s', dur: '4.7s', sway: 'sway-a', skew: -0.7 },
    { left: '26%', height: 250, delay: '1.8s', dur: '3.8s', sway: 'sway-b', skew: 1.2 },
    { left: '30%', height: 340, delay: '0.9s', dur: '4.9s', sway: 'sway-c', skew: -1.5 },
    { left: '34%', height: 280, delay: '2.3s', dur: '4.3s', sway: 'sway-a', skew: 0.5 },
    { left: '38%', height: 320, delay: '0.2s', dur: '4.6s', sway: 'sway-b', skew: -0.9 },
    { left: '42%', height: 270, delay: '1.6s', dur: '5.2s', sway: 'sway-c', skew: 1.1 },
    { left: '46%', height: 350, delay: '0.7s', dur: '3.9s', sway: 'sway-a', skew: -1.1 },
    { left: '50%', height: 300, delay: '2.0s', dur: '4.4s', sway: 'sway-b', skew: 0.7 },
    { left: '54%', height: 260, delay: '1.2s', dur: '4.8s', sway: 'sway-c', skew: -0.8 },
    { left: '58%', height: 340, delay: '0.4s', dur: '4.0s', sway: 'sway-a', skew: 1.4 },
    { left: '62%', height: 280, delay: '1.9s', dur: '5.0s', sway: 'sway-b', skew: -1.3 },
    { left: '66%', height: 330, delay: '1.0s', dur: '4.2s', sway: 'sway-c', skew: 0.6 },
    { left: '70%', height: 290, delay: '0.6s', dur: '4.7s', sway: 'sway-a', skew: -0.5 },
    { left: '74%', height: 360, delay: '2.4s', dur: '3.8s', sway: 'sway-b', skew: 1.0 },
    { left: '78%', height: 270, delay: '1.3s', dur: '4.9s', sway: 'sway-c', skew: -1.4 },
    { left: '82%', height: 340, delay: '0.1s', dur: '4.3s', sway: 'sway-a', skew: 0.8 },
    { left: '86%', height: 300, delay: '1.7s', dur: '5.1s', sway: 'sway-b', skew: -0.9 },
    { left: '90%', height: 350, delay: '0.9s', dur: '4.1s', sway: 'sway-c', skew: 1.3 },
    { left: '94%', height: 280, delay: '2.2s', dur: '4.6s', sway: 'sway-a', skew: -1.0 },
    { left: '97%', height: 330, delay: '1.5s', dur: '3.9s', sway: 'sway-b', skew: 0.7 },
  ];

  // Background stalks definition for depth
  const backgroundCrops = [
    { left: '2.5%', height: 220, delay: '1.0s', dur: '5.3s', sway: 'sway-b' },
    { left: '9%', height: 250, delay: '2.2s', dur: '4.9s', sway: 'sway-a' },
    { left: '16.5%', height: 230, delay: '0.4s', dur: '5.6s', sway: 'sway-c' },
    { left: '24%', height: 260, delay: '1.7s', dur: '5.0s', sway: 'sway-b' },
    { left: '32%', height: 240, delay: '0.8s', dur: '5.4s', sway: 'sway-a' },
    { left: '40%', height: 220, delay: '2.5s', dur: '4.8s', sway: 'sway-c' },
    { left: '48%', height: 250, delay: '1.3s', dur: '5.5s', sway: 'sway-b' },
    { left: '56%', height: 230, delay: '0.6s', dur: '5.1s', sway: 'sway-a' },
    { left: '64%', height: 270, delay: '2.0s', dur: '5.7s', sway: 'sway-c' },
    { left: '72%', height: 240, delay: '1.1s', dur: '4.9s', sway: 'sway-b' },
    { left: '80%', height: 260, delay: '0.2s', dur: '5.3s', sway: 'sway-a' },
    { left: '88%', height: 230, delay: '1.8s', dur: '5.2s', sway: 'sway-c' },
    { left: '95%', height: 250, delay: '0.7s', dur: '5.0s', sway: 'sway-b' },
  ];

  return (
    <div 
      className="absolute bottom-0 inset-x-0 h-64 sm:h-80 md:h-96 overflow-hidden pointer-events-none select-none z-0"
      aria-hidden="true"
    >
      {/* Soil / Ground subtle gradient glow at very bottom */}
      <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-emerald-100/70 via-emerald-50/40 to-transparent" />

      {/* BACKGROUND LAYER (Darker, smaller, slower sway) */}
      <div className="absolute inset-0 opacity-40">
        {backgroundCrops.map((crop, idx) => (
          <div
            key={`bg-${idx}`}
            className={`absolute bottom-0 transition-transform origin-bottom ${
              crop.sway === 'sway-a' 
                ? 'animate-crop-sway-a' 
                : crop.sway === 'sway-b' 
                ? 'animate-crop-sway-b' 
                : 'animate-crop-sway-c'
            }`}
            style={{
              left: crop.left,
              height: `${crop.height}px`,
              width: '18px',
              animationDuration: crop.dur,
              animationDelay: crop.delay,
            }}
          >
            <svg
              viewBox="0 0 20 200"
              className="w-full h-full overflow-visible"
              preserveAspectRatio="none"
            >
              {/* Stem */}
              <path
                d="M10,200 Q9,100 10,40"
                stroke="#15803D"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
              />
              {/* Background wheat head */}
              <ellipse cx="10" cy="25" rx="3.5" ry="16" fill="#CA8A04" opacity="0.85" />
              {/* Tiny wheat awns */}
              <line x1="10" y1="9" x2="8" y2="2" stroke="#CA8A04" strokeWidth="1" />
              <line x1="10" y1="12" x2="12" y2="4" stroke="#CA8A04" strokeWidth="1" />
              <line x1="10" y1="16" x2="7" y2="8" stroke="#CA8A04" strokeWidth="1" />
            </svg>
          </div>
        ))}
      </div>

      {/* FOREGROUND LAYER (Taller, vibrant green stalks & golden wheat ears) */}
      <div className="absolute inset-0">
        {foregroundCrops.map((crop, idx) => (
          <div
            key={`fg-${idx}`}
            className={`absolute bottom-0 origin-bottom ${
              crop.sway === 'sway-a' 
                ? 'animate-crop-sway-a' 
                : crop.sway === 'sway-b' 
                ? 'animate-crop-sway-b' 
                : 'animate-crop-sway-c'
            }`}
            style={{
              left: crop.left,
              height: `${crop.height}px`,
              width: '22px',
              animationDuration: crop.dur,
              animationDelay: crop.delay,
            }}
          >
            <svg
              viewBox="0 0 24 240"
              className="w-full h-full overflow-visible"
              preserveAspectRatio="none"
            >
              {/* Stalk Stem with natural curve */}
              <path
                d="M12,240 Q10,140 12,50"
                stroke="#16A34A"
                strokeWidth="2.5"
                fill="none"
                strokeLinecap="round"
              />
              
              {/* Graceful slender green leaves */}
              <path
                d="M11,150 Q4,130 1,110 Q7,125 11,142"
                fill="#22C55E"
                opacity="0.9"
              />
              <path
                d="M12,110 Q19,95 23,80 Q18,98 12,105"
                fill="#16A34A"
                opacity="0.85"
              />

              {/* Wheat Spike / Head Base */}
              <rect
                x="9.5"
                y="15"
                width="5"
                height="34"
                rx="2.5"
                fill="#D97706"
              />

              {/* Textured Golden Wheat Grains */}
              <ellipse cx="10" cy="20" rx="3.2" ry="5.5" fill="#F59E0B" transform="rotate(-12 10 20)" />
              <ellipse cx="14" cy="23" rx="3.2" ry="5.5" fill="#FBBF24" transform="rotate(12 14 23)" />
              <ellipse cx="10" cy="28" rx="3.2" ry="5.5" fill="#F59E0B" transform="rotate(-12 10 28)" />
              <ellipse cx="14" cy="31" rx="3.2" ry="5.5" fill="#FBBF24" transform="rotate(12 14 31)" />
              <ellipse cx="10" cy="36" rx="3.2" ry="5.5" fill="#EAB308" transform="rotate(-10 10 36)" />
              <ellipse cx="14" cy="39" rx="3.2" ry="5.5" fill="#FDE047" transform="rotate(10 14 39)" />
              <ellipse cx="12" cy="14" rx="2.5" ry="4.5" fill="#FCD34D" />

              {/* Slender golden awns (wheat whiskers) pointing upward */}
              <line x1="12" y1="10" x2="12" y2="0" stroke="#F59E0B" strokeWidth="1.2" strokeLinecap="round" />
              <line x1="10" y1="14" x2="6" y2="2" stroke="#F59E0B" strokeWidth="1" strokeLinecap="round" />
              <line x1="14" y1="14" x2="18" y2="2" stroke="#F59E0B" strokeWidth="1" strokeLinecap="round" />
              <line x1="9" y1="22" x2="3" y2="12" stroke="#D97706" strokeWidth="0.9" strokeLinecap="round" />
              <line x1="15" y1="24" x2="21" y2="14" stroke="#D97706" strokeWidth="0.9" strokeLinecap="round" />
            </svg>
          </div>
        ))}
      </div>
    </div>
  );
};
