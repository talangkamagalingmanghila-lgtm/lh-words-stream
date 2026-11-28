/**
 * Lively, colorful animated SVG dancing girl character celebrating level completion
 * with rhythmic dancing arms, swaying hips/dress, bouncing hair, and joyful musical notes.
 */
export function DancingGirlCelebration() {
  return (
    <div className="relative mx-auto flex h-44 w-48 items-center justify-center select-none" aria-hidden="true">
      {/* Radiant celebration aura behind character */}
      <div className="pointer-events-none absolute h-32 w-32 rounded-full bg-gradient-to-tr from-amber-400/35 via-rose-400/30 to-sky-400/35 blur-2xl" />

      <svg viewBox="0 0 200 185" className="relative z-10 h-full w-full overflow-visible">
        <defs>
          <linearGradient id="dressGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FB7185" />
            <stop offset="55%" stopColor="#F43F5E" />
            <stop offset="100%" stopColor="#A855F7" />
          </linearGradient>
          <linearGradient id="hairGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#3B1F2B" />
            <stop offset="100%" stopColor="#1E1B4B" />
          </linearGradient>
          <linearGradient id="goldStar" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>
        </defs>

        {/* Ground disco shadow */}
        <ellipse cx="100" cy="172" rx="34" ry="7" fill="rgba(0,0,0,0.35)" />

        {/* Joyful Floating Musical Notes & Sparkles */}
        <g className="animate-dance-note" style={{ animationDelay: '0s' }}>
          <text x="22" y="54" fill="#FDE047" fontSize="20" fontWeight="bold">♪</text>
        </g>
        <g className="animate-dance-note" style={{ animationDelay: '0.55s' }}>
          <text x="162" y="48" fill="#38BDF8" fontSize="22" fontWeight="bold">♫</text>
        </g>
        <g className="animate-dance-note" style={{ animationDelay: '1.1s' }}>
          <text x="168" y="96" fill="#FB7185" fontSize="18" fontWeight="bold">♪</text>
        </g>
        <g className="animate-dance-note" style={{ animationDelay: '0.85s' }}>
          <path
            d="M32 95 L34.2 100 L39.5 101.2 L34.2 102.5 L32 107.5 L29.8 102.5 L24.5 101.2 L29.8 100 Z"
            fill="url(#goldStar)"
          />
        </g>
        <g className="animate-dance-note" style={{ animationDelay: '0.25s' }}>
          <path
            d="M156 26 L157.8 30 L162 31 L157.8 32 L156 36 L154.2 32 L150 31 L154.2 30 Z"
            fill="#FDE047"
          />
        </g>

        {/* Whole dancing character bouncing smoothly to the rhythm */}
        <g className="animate-dance-bounce">
          {/* Bouncing Left & Right Pigtails */}
          <g className="animate-dance-hair-l">
            <path
              d="M74 52 C56 54, 48 74, 56 88 C62 96, 72 88, 72 74 Z"
              fill="url(#hairGrad)"
            />
            <circle cx="71" cy="53" r="4.5" fill="#FBBF24" />
          </g>
          <g className="animate-dance-hair-r">
            <path
              d="M126 52 C144 54, 152 74, 144 88 C138 96, 128 88, 128 74 Z"
              fill="url(#hairGrad)"
            />
            <circle cx="129" cy="53" r="4.5" fill="#FBBF24" />
          </g>

          {/* Left Dancing Arm (raised cheerfully) */}
          <g className="animate-dance-arm-l">
            <path
              d="M82 90 Q60 76 52 54"
              fill="none"
              stroke="#FDBA8C"
              strokeWidth="9.5"
              strokeLinecap="round"
            />
            <circle cx="51" cy="52" r="5.5" fill="#FDBA8C" />
            <circle cx="55" cy="60" r="3.5" fill="#FDE047" />
          </g>

          {/* Right Dancing Arm (raised cheerfully) */}
          <g className="animate-dance-arm-r">
            <path
              d="M118 90 Q140 76 148 54"
              fill="none"
              stroke="#FDBA8C"
              strokeWidth="9.5"
              strokeLinecap="round"
            />
            <circle cx="149" cy="52" r="5.5" fill="#FDBA8C" />
            <circle cx="145" cy="60" r="3.5" fill="#38BDF8" />
          </g>

          {/* Dancing Legs & Festive Shoes */}
          <path
            d="M90 132 Q84 150 78 164"
            fill="none"
            stroke="#FDBA8C"
            strokeWidth="9"
            strokeLinecap="round"
          />
          <ellipse cx="75" cy="166" rx="8" ry="4.5" fill="#F43F5E" />

          <path
            d="M110 132 Q117 148 124 162"
            fill="none"
            stroke="#FDBA8C"
            strokeWidth="9"
            strokeLinecap="round"
          />
          <ellipse cx="127" cy="164" rx="8" ry="4.5" fill="#F43F5E" />

          {/* Swaying Dress & Hips */}
          <g className="animate-dance-sway">
            {/* Upper Bodice */}
            <path
              d="M84 84 L116 84 L112 107 L88 107 Z"
              fill="url(#dressGrad)"
            />
            {/* Flared Twirling Skirt */}
            <path
              d="M88 106 L112 106 L132 138 Q100 146 68 138 Z"
              fill="url(#dressGrad)"
            />
            {/* Golden Waist Ribbon */}
            <rect x="86" y="102" width="28" height="6" rx="3" fill="#FDE047" />
            {/* Sparkling Hem Trim */}
            <path
              d="M70 135 Q100 142 130 135"
              fill="none"
              stroke="#FEF08A"
              strokeWidth="2.5"
              strokeDasharray="4 4"
              strokeLinecap="round"
            />
          </g>

          {/* Neck */}
          <rect x="95" y="75" width="10" height="11" rx="4" fill="#FDBA8C" />

          {/* Head & Hair Crown */}
          <circle cx="100" cy="56" r="24" fill="#FDBA8C" />
          {/* Stylish Bangs */}
          <path
            d="M76 54 C76 34, 124 34, 124 54 C118 44, 108 42, 100 46 C92 42, 82 44, 76 54 Z"
            fill="url(#hairGrad)"
          />
          {/* Little Golden Celebration Tiara */}
          <path
            d="M90 36 L94 28 L100 33 L106 28 L110 36 Z"
            fill="url(#goldStar)"
            stroke="#FEF9C3"
            strokeWidth="1"
            strokeLinejoin="round"
          />

          {/* Joyful Smiling Eyes */}
          <path
            d="M88 57 Q92 52 96 57"
            fill="none"
            stroke="#1E293B"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            d="M104 57 Q108 52 112 57"
            fill="none"
            stroke="#1E293B"
            strokeWidth="2.6"
            strokeLinecap="round"
          />

          {/* Rosy Cheeks */}
          <ellipse cx="85" cy="63" rx="4.2" ry="2.6" fill="#FB7185" opacity="0.65" />
          <ellipse cx="115" cy="63" rx="4.2" ry="2.6" fill="#FB7185" opacity="0.65" />

          {/* Big Happy Open Grin */}
          <path
            d="M93 65 Q100 74 107 65 Z"
            fill="#BE123C"
          />
          <path
            d="M95 65.5 L105 65.5"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </div>
  );
}
