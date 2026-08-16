import React from 'react';

interface AnimatedLogoProps {
  onClick?: () => void;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const AnimatedLogo: React.FC<AnimatedLogoProps> = ({
  onClick,
  size = 'md',
  className = '',
}) => {
  // Dimensions based on size
  const iconSizeClass = size === 'sm' ? 'w-7 h-7' : size === 'lg' ? 'w-10 h-10' : 'w-8.5 h-8.5';
  const textClass = size === 'sm' ? 'text-sm' : size === 'lg' ? 'text-lg' : 'text-base';

  return (
    <div
      id="brand-animated-logo"
      role="button"
      tabIndex={0}
      aria-label="ToolsMania Home"
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick?.();
        }
      }}
      className={`group relative inline-flex items-center space-x-3 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1B3A6B] focus-visible:ring-offset-2 rounded-xl p-1 transition-transform duration-200 active:scale-95 ${className}`}
    >
      <div className="relative flex items-center space-x-3">
        {/* ICON MARK */}
        <div className="relative">
          {/* Ambient Glow Aura */}
          <div className="absolute -inset-1 rounded-xl bg-[#1B3A6B]/20 blur-sm pointer-events-none -z-10 group-hover:bg-[#1B3A6B]/40 group-hover:blur-md transition-all duration-300" />

          {/* Icon Wrapper */}
          <div
            className={`relative ${iconSizeClass} rounded-xl bg-gradient-to-br from-[#0D1B2A] via-[#1B3A6B] to-[#0A1624] p-[1px] shadow-sm overflow-hidden flex items-center justify-center group-hover:scale-105 transition-transform duration-300`}
          >
            {/* Shimmer Light Sweep */}
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 pointer-events-none z-20" />

            {/* Inner Dark Surface */}
            <div className="w-full h-full bg-[#0D1B2A] rounded-[11px] flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-radial from-[#1B3A6B]/60 via-transparent to-black/60 pointer-events-none" />

              {/* Geometric Faceted Brand Monogram */}
              <svg
                viewBox="0 0 24 24"
                className="w-4.5 h-4.5 relative z-10 text-white transition-transform duration-300 group-hover:scale-110"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Top Diamond Facet */}
                <path
                  d="M12 2.5L20 8L12 13.5L4 8L12 2.5Z"
                  fill="url(#logo_facet_top)"
                  stroke="rgba(255,255,255,0.7)"
                  strokeWidth="0.75"
                  strokeLinejoin="round"
                />
                {/* Left Prism Facet */}
                <path
                  d="M4 8L12 13.5V21.5L4 16V8Z"
                  fill="url(#logo_facet_left)"
                  stroke="rgba(255,255,255,0.4)"
                  strokeWidth="0.75"
                  strokeLinejoin="round"
                />
                {/* Right Prism Facet */}
                <path
                  d="M12 13.5L20 8V16L12 21.5V13.5Z"
                  fill="url(#logo_facet_right)"
                  stroke="rgba(255,255,255,0.55)"
                  strokeWidth="0.75"
                  strokeLinejoin="round"
                />
                {/* Core Sparkling Center Light */}
                <circle cx="12" cy="13.5" r="1.25" fill="#FFFFFF" />

                <defs>
                  <linearGradient id="logo_facet_top" x1="4" y1="2.5" x2="20" y2="13.5" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#FFFFFF" stopOpacity="0.95" />
                    <stop offset="0.5" stopColor="#CDE1F2" />
                    <stop offset="1" stopColor="#6B8CAE" />
                  </linearGradient>
                  <linearGradient id="logo_facet_left" x1="4" y1="8" x2="12" y2="21.5" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#3D5A80" />
                    <stop offset="1" stopColor="#0D1B2A" />
                  </linearGradient>
                  <linearGradient id="logo_facet_right" x1="20" y1="8" x2="12" y2="21.5" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#A8C5E0" />
                    <stop offset="0.6" stopColor="#1B3A6B" />
                    <stop offset="1" stopColor="#0D1B2A" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
        </div>

        {/* TYPOGRAPHY BRAND TEXT */}
        <div className="flex items-center">
          <div className="flex items-baseline tracking-tight">
            {/* "TOOLS" Segment */}
            <span
              className={`font-serif-display font-extrabold text-[#0D1B2A] tracking-wider uppercase ${textClass} transition-colors duration-200 group-hover:text-[#1B3A6B]`}
            >
              TOOLS
            </span>

            {/* "MANIA" Segment */}
            <span
              className={`font-serif-display font-extrabold bg-gradient-to-r from-[#1B3A6B] via-[#3D5A80] to-[#6B8CAE] bg-clip-text text-transparent tracking-wider uppercase ml-1 ${textClass}`}
            >
              MANIA
            </span>

            {/* Micro Sparkle Accent Dot */}
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#1B3A6B] ml-1 shadow-[0_0_4px_rgba(27,58,107,0.5)]" />
          </div>
        </div>
      </div>
    </div>
  );
};
