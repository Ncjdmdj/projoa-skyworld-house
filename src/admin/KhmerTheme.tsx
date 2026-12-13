import React from 'react';

/**
 * Ornate Khmer Royal Gold & Midnight Navy Visual System
 * Inspired by traditional Angkor Wat silhouettes, Kbach corner filigree, and Champa blossoms.
 */

export function AngkorCrownSVG({ className = 'w-28 h-12' }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 76" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="angkorGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF0A8" />
          <stop offset="35%" stopColor="#F5C443" />
          <stop offset="70%" stopColor="#D49A1F" />
          <stop offset="100%" stopColor="#9E6A0C" />
        </linearGradient>
        <linearGradient id="angkorGlow" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFE885" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#B87D14" stopOpacity="0.85" />
        </linearGradient>
      </defs>
      {/* Center Main Prasat Tower */}
      <path
        d="M90 4 L94 14 L98 16 L96 22 L102 25 L100 32 L106 36 L105 45 L112 48 L112 58 L68 58 L68 48 L75 45 L74 36 L80 32 L78 25 L84 22 L82 16 L86 14 Z"
        fill="url(#angkorGold)"
        stroke="#FFEFA8"
        strokeWidth="0.7"
      />
      {/* Left Prasat Tower */}
      <path
        d="M52 20 L55 27 L59 30 L57 36 L63 40 L63 58 L41 58 L41 40 L47 36 L45 30 L49 27 Z"
        fill="url(#angkorGlow)"
        stroke="#FFEFA8"
        strokeWidth="0.6"
      />
      {/* Right Prasat Tower */}
      <path
        d="M128 20 L131 27 L135 30 L133 36 L139 40 L139 58 L117 58 L117 40 L123 36 L121 30 L125 27 Z"
        fill="url(#angkorGlow)"
        stroke="#FFEFA8"
        strokeWidth="0.6"
      />
      {/* Gallery Wings & Kbach Side Scrolls */}
      <path
        d="M16 58 C24 50, 32 48, 41 50 L41 58 Z M164 58 C156 50, 148 48, 139 50 L139 58 Z"
        fill="url(#angkorGold)"
      />
      {/* Ornate Pedestal Base */}
      <rect x="22" y="58" width="136" height="4" rx="2" fill="url(#angkorGold)" />
      <path d="M12 65 L168 65" stroke="url(#angkorGold)" strokeWidth="2" strokeLinecap="round" />
      <circle cx="90" cy="65" r="3" fill="#FFF0A8" />
      {/* Subtle Horizontal Tier Lines on Center Tower */}
      <path
        d="M83 25 H97 M78 34 H102 M74 44 H106 M72 52 H108"
        stroke="#4A2E00"
        strokeWidth="0.9"
        strokeOpacity="0.65"
      />
    </svg>
  );
}

export function ChampaFlowerClusterSVG({
  className = 'w-14 h-14',
  variant = 'corner'
}: {
  className?: string;
  variant?: 'corner' | 'large';
}) {
  return (
    <svg viewBox="0 0 120 110" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="champaCenter" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE14D" />
          <stop offset="65%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#FFFDF5" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="leafGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4ADE80" />
          <stop offset="55%" stopColor="#15803D" />
          <stop offset="100%" stopColor="#064E3B" />
        </linearGradient>
        <linearGradient id="petalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="70%" stopColor="#FEF7DC" />
          <stop offset="100%" stopColor="#FDE68A" />
        </linearGradient>
      </defs>

      {/* Tropical Green Leaves */}
      <path d="M18 68 C4 52, 8 28, 28 18 C36 36, 32 56, 18 68 Z" fill="url(#leafGrad)" />
      <path d="M46 88 C58 104, 86 102, 102 84 C84 74, 62 76, 46 88 Z" fill="url(#leafGrad)" />
      {variant === 'large' && (
        <path d="M56 32 C68 10, 96 8, 112 22 C96 36, 76 40, 56 32 Z" fill="url(#leafGrad)" />
      )}

      {/* Main Champa / Plumeria Blossom */}
      <g transform="translate(46, 56)">
        {[0, 72, 144, 216, 288].map((deg) => (
          <path
            key={deg}
            d="M0 0 C-10 -12, -12 -32, 0 -36 C12 -32, 10 -12, 0 0 Z"
            fill="url(#petalGrad)"
            stroke="#EAB308"
            strokeWidth="0.6"
            transform={`rotate(${deg})`}
          />
        ))}
        <circle cx="0" cy="0" r="12" fill="url(#champaCenter)" />
      </g>

      {/* Secondary Smaller Champa Blossom */}
      <g transform="translate(82, 74) scale(0.58)">
        {[18, 90, 162, 234, 306].map((deg) => (
          <path
            key={deg}
            d="M0 0 C-9 -11, -11 -28, 0 -32 C11 -28, 9 -11, 0 0 Z"
            fill="url(#petalGrad)"
            stroke="#EAB308"
            strokeWidth="0.7"
            transform={`rotate(${deg})`}
          />
        ))}
        <circle cx="0" cy="0" r="11" fill="url(#champaCenter)" />
      </g>
    </svg>
  );
}

export function AngkorBottomPalaceSVG({ className = 'w-full h-36' }: { className?: string }) {
  return (
    <svg viewBox="0 0 260 140" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="palaceGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF2B2" />
          <stop offset="40%" stopColor="#F5C342" />
          <stop offset="80%" stopColor="#C88714" />
          <stop offset="100%" stopColor="#7C4D06" />
        </linearGradient>
        <linearGradient id="palaceShadow" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FDE07B" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#050A17" stopOpacity="0.95" />
        </linearGradient>
      </defs>

      {/* Soft Aura Glow Behind Temple */}
      <ellipse cx="130" cy="72" rx="95" ry="44" fill="#F5B82E" fillOpacity="0.08" />

      {/* Center Grand Prasat */}
      <path
        d="M130 8 L136 22 L142 25 L139 34 L147 38 L144 48 L153 53 L152 68 L160 72 L160 96 L100 96 L100 72 L108 68 L107 53 L116 48 L113 38 L121 34 L118 25 L124 22 Z"
        fill="url(#palaceGold)"
        stroke="#FFF0B3"
        strokeWidth="0.7"
      />
      {/* Left & Right Grand Towers */}
      <path
        d="M74 28 L79 39 L84 42 L81 51 L89 55 L89 96 L59 96 L59 55 L67 51 L64 42 L69 39 Z"
        fill="url(#palaceGold)"
        stroke="#FFF0B3"
        strokeWidth="0.6"
      />
      <path
        d="M186 28 L191 39 L196 42 L193 51 L201 55 L201 96 L171 96 L171 55 L179 51 L176 42 L181 39 Z"
        fill="url(#palaceGold)"
        stroke="#FFF0B3"
        strokeWidth="0.6"
      />
      {/* Outer Gallery Roofs */}
      <path
        d="M28 96 L36 74 L59 68 L59 96 Z M232 96 L224 74 L201 68 L201 96 Z"
        fill="url(#palaceGold)"
        opacity="0.9"
      />
      {/* Temple Staircase & Terraces */}
      <rect x="20" y="96" width="220" height="6" rx="2" fill="url(#palaceGold)" />
      <rect x="34" y="103" width="192" height="5" rx="1.5" fill="#B87C14" />
      <path d="M112 96 L148 96 L156 128 L104 128 Z" fill="url(#palaceGold)" opacity="0.85" />
      <path
        d="M108 104 H152 M106 111 H154 M105 118 H155 M104 125 H156"
        stroke="#523200"
        strokeWidth="1.1"
      />
      {/* Temple Doorways */}
      <rect x="123" y="72" width="14" height="24" rx="2" fill="#2A1903" />
      <rect x="70" y="76" width="8" height="20" rx="1.5" fill="#2A1903" />
      <rect x="182" y="76" width="8" height="20" rx="1.5" fill="#2A1903" />
      <rect x="0" y="128" width="260" height="12" fill="url(#palaceShadow)" />
    </svg>
  );
}

export function AngkorWatermarkSVG({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 360 120"
      fill="none"
      preserveAspectRatio="xMidYMax slice"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M0 120 L0 98 L45 94 L55 76 L64 76 L72 92 L95 90 L105 56 L112 56 L117 40 L122 56 L128 56 L136 86 L158 84 L168 38 L175 38 L180 14 L185 38 L192 38 L202 84 L224 86 L232 56 L238 56 L243 40 L248 56 L255 56 L265 90 L288 92 L296 76 L305 76 L315 94 L360 98 L360 120 Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function KhmerCornerFiligreeSVG({ position }: { position: 'tl' | 'tr' | 'bl' | 'br' }) {
  const rotate =
    position === 'tl' ? '' : position === 'tr' ? 'scale-x-[-1]' : position === 'bl' ? 'scale-y-[-1]' : 'scale-[-1]';
  const posClass =
    position === 'tl'
      ? 'top-0 left-0'
      : position === 'tr'
      ? 'top-0 right-0'
      : position === 'bl'
      ? 'bottom-0 left-0'
      : 'bottom-0 right-0';

  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className={`w-7 h-7 absolute ${posClass} ${rotate} pointer-events-none select-none`}
      aria-hidden="true"
    >
      <path
        d="M2 24 V9 C2 5, 5 2, 9 2 H24 M2 14 C6 14, 9 11, 9 7 C9 5, 7.5 4, 6 5 C5 6, 5.5 8, 7 8 M14 2 C14 6, 11 9, 7 9"
        stroke="#F6D164"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="4.5" cy="4.5" r="1.5" fill="#FFEFA8" />
    </svg>
  );
}

export function KhmerOrnateCard({
  children,
  className = '',
  showFlower = false,
  flowerPosition = 'bl'
}: {
  children: React.ReactNode;
  className?: string;
  showFlower?: boolean;
  flowerPosition?: 'bl' | 'br';
}) {
  return (
    <div
      className={`relative rounded-2xl bg-gradient-to-br from-[#0B152E] via-[#070E20] to-[#040814] border border-[#D4A738]/75 shadow-[0_10px_30px_rgba(0,0,0,0.55),0_0_20px_rgba(212,167,56,0.08)] ring-1 ring-inset ring-[#F9D976]/15 overflow-hidden ${className}`}
    >
      {/* Subtle Angkor Wat Silhouette Watermark */}
      <AngkorWatermarkSVG className="absolute inset-x-0 bottom-0 w-full h-24 text-[#16274D] opacity-40" />

      {/* Ornate Khmer Kbach Gold Corners */}
      <KhmerCornerFiligreeSVG position="tl" />
      <KhmerCornerFiligreeSVG position="tr" />
      <KhmerCornerFiligreeSVG position="bl" />
      <KhmerCornerFiligreeSVG position="br" />

      {/* Optional Champa / Plumeria Corner Blossom */}
      {showFlower && (
        <div
          className={`pointer-events-none select-none absolute ${
            flowerPosition === 'bl' ? '-bottom-2 -left-2' : '-bottom-2 -right-2'
          } z-20 opacity-95`}
        >
          <ChampaFlowerClusterSVG className="w-12 h-11 drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)]" />
        </div>
      )}

      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

export function KhmerTitlePlaque({
  title,
  subtitle
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <div className="relative inline-flex flex-col justify-center px-5 py-2 rounded-xl bg-gradient-to-r from-[#0B152E] via-[#091228] to-[#070E20] border border-[#D4A738]/75 shadow-[0_4px_20px_rgba(212,167,56,0.12)] min-w-[200px]">
      <KhmerCornerFiligreeSVG position="tl" />
      <KhmerCornerFiligreeSVG position="br" />
      <h1 className="text-lg sm:text-xl font-extrabold tracking-tight text-white leading-tight relative z-10">
        {title}
      </h1>
      <p className="text-xs font-semibold text-[#F6CC54] truncate relative z-10 mt-0.5">
        {subtitle}
      </p>
      {/* Golden Ornamental Leaf Accent on Top-Right */}
      <svg
        viewBox="0 0 28 28"
        fill="none"
        className="w-6 h-6 absolute -bottom-1.5 -right-2.5 pointer-events-none"
        aria-hidden="true"
      >
        <path
          d="M4 24 C6 12, 14 6, 25 4 C22 14, 15 21, 4 24 Z"
          fill="#F5C443"
          stroke="#FFF1B8"
          strokeWidth="0.7"
        />
      </svg>
    </div>
  );
}
