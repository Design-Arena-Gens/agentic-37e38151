export default function Page() {
  return (
    <main>
      <div className="sr-only" aria-live="polite">
        Bacha ka hand raised in farewell, eyes slightly watery. Messy hair, wheatish skin, soft lighting. Parrot mid-air flight pose with wings motion blur and a bright red beak. Window frame visible, pastel sky background. Pixar-style emotional glow. 9:16 ratio.
      </div>
      <Illustration />
    </main>
  );
}

function Illustration() {
  return (
    <svg
      role="img"
      aria-label="Child waves goodbye to a parrot by a window under a pastel sky, with soft Pixar-like glow"
      viewBox="0 0 1080 1920"
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="sky" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#ffd1dc" />
          <stop offset="45%" stopColor="#d5c6ff" />
          <stop offset="100%" stopColor="#b9e7ff" />
        </linearGradient>

        <radialGradient id="sunGlow" cx="75%" cy="25%" r="50%">
          <stop offset="0%" stopColor="#fff4d0" stopOpacity="0.9" />
          <stop offset="60%" stopColor="#ffe9c2" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#ffd3a8" stopOpacity="0" />
        </radialGradient>

        <filter id="outerGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="24" result="blur" />
          <feColorMatrix in="blur" type="matrix" values="0 0 0 0 0.95  0 0 0 0 0.85  0 0 0 0 0.99  0 0 0 0.4 0" />
          <feBlend in2="SourceGraphic" mode="screen" />
        </filter>

        <filter id="softShadow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="12" />
        </filter>

        <filter id="motionWing" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="8 2" />
        </filter>

        <linearGradient id="skin" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#cfa77e" />
          <stop offset="100%" stopColor="#b18157" />
        </linearGradient>

        <linearGradient id="hair" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2b2422" />
          <stop offset="100%" stopColor="#1c1715" />
        </linearGradient>

        <linearGradient id="shirt" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6f8cff" />
          <stop offset="100%" stopColor="#4157ff" />
        </linearGradient>

        <linearGradient id="parrotBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1ccf74" />
          <stop offset="100%" stopColor="#088f4a" />
        </linearGradient>

        <radialGradient id="eyeGloss" cx="40%" cy="30%" r="60%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>

        <mask id="windowCut">
          <rect x="0" y="0" width="1080" height="1920" fill="white" />
          <rect x="120" y="220" rx="16" ry="16" width="840" height="1280" fill="black" />
        </mask>
      </defs>

      {/* Sky */}
      <rect x="0" y="0" width="1080" height="1920" fill="url(#sky)" />
      <circle cx="820" cy="420" r="360" fill="url(#sunGlow)" />

      {/* Window frame */}
      <g filter="url(#outerGlow)">
        <rect x="80" y="180" width="920" height="1360" rx="28" ry="28" fill="#ffffff" fillOpacity="0.85" />
        <rect x="120" y="220" width="840" height="1280" rx="16" ry="16" fill="#e9f4ff" />
        <g stroke="#cddff3" strokeWidth="10">
          <line x1="120" y1="860" x2="960" y2="860" />
          <line x1="540" y1="220" x2="540" y2="1500" />
        </g>
      </g>

      {/* Parrot with motion-blurred wings */}
      <g transform="translate(710, 700)">
        {/* wing blur sweeps */}
        <g opacity="0.22" filter="url(#motionWing)">
          <path d="M-40,-10 C-160,-90 -260,-140 -360,-150 C-240,-120 -120,-70 -40,-10 Z" fill="#7ee2ac" />
          <path d="M-36,-6 C-156,-86 -256,-136 -356,-146 C-236,-116 -116,-66 -36,-6 Z" fill="#7ee2ac" />
        </g>
        {/* body */}
        <ellipse cx="0" cy="0" rx="56" ry="78" fill="url(#parrotBody)" />
        {/* head */}
        <circle cx="-40" cy="-54" r="32" fill="#1fb766" />
        {/* beak */}
        <path d="M-68,-54 l-24,12 l24,12 q18,-6 18,-12 q0,-8 -18,-12 Z" fill="#ff2b2b" />
        {/* eye */}
        <circle cx="-48" cy="-60" r="7" fill="#111" />
        {/* tail */}
        <path d="M32,60 l18,42 l-16,50" stroke="#0c6b3c" strokeWidth="12" strokeLinecap="round" />
      </g>

      {/* Child silhouette with details */}
      <g transform="translate(320, 1160)" filter="url(#softShadow)">
        {/* torso */}
        <path d="M0,0 c90,0 160,40 180,130 v110 h-260 v-110 c20,-90 90,-130 180,-130 Z" fill="url(#shirt)" />
        {/* neck */}
        <rect x="70" y="-22" width="40" height="36" rx="12" fill="url(#skin)" />
        {/* head */}
        <ellipse cx="90" cy="-70" rx="80" ry="90" fill="url(#skin)" />
        {/* messy hair */}
        <path d="M20,-110 c40,-30 100,-46 140,-26 c18,10 30,26 38,46 c-34,-10 -60,-8 -86,0 c-18,6 -36,14 -56,10 c-12,-2 -22,-8 -36,-10 Z" fill="url(#hair)" />
        <path d="M16,-108 c12,-22 28,-38 54,-46 c-8,16 -8,30 0,44 c-18,-4 -36,0 -54,2 Z" fill="#1e1917" />
        {/* eye left */}
        <g transform="translate(60,-70)">
          <ellipse rx="16" ry="12" fill="#1a1a1a" />
          <ellipse rx="14" ry="10" fill="#2b2b2b" />
          <circle r="6" fill="#0e0e0e" />
          <circle r="10" fill="url(#eyeGloss)" />
          <ellipse rx="18" ry="14" fill="#7fc1ff" opacity="0.18" />
        </g>
        {/* eye right */}
        <g transform="translate(118,-68)">
          <ellipse rx="16" ry="12" fill="#1a1a1a" />
          <ellipse rx="14" ry="10" fill="#2b2b2b" />
          <circle r="6" fill="#0e0e0e" />
          <circle r="10" fill="url(#eyeGloss)" />
          <ellipse rx="18" ry="14" fill="#7fc1ff" opacity="0.18" />
        </g>
        {/* subtle tears */}
        <path d="M60,-52 q6,10 0,20" stroke="#9bd7ff" strokeWidth="4" strokeLinecap="round" opacity="0.6" />
        <path d="M118,-50 q6,10 0,20" stroke="#9bd7ff" strokeWidth="4" strokeLinecap="round" opacity="0.6" />
        {/* raised hand */}
        <g transform="translate(230,-30)">
          <rect x="-40" y="-20" width="54" height="80" rx="24" fill="url(#skin)" />
          <circle cx="20" cy="-30" r="10" fill="url(#skin)" />
          <circle cx="36" cy="-20" r="10" fill="url(#skin)" />
          <circle cx="40" cy="-2" r="10" fill="url(#skin)" />
          <circle cx="34" cy="16" r="10" fill="url(#skin)" />
          <circle cx="22" cy="30" r="10" fill="url(#skin)" />
        </g>
      </g>

      {/* Foreground light bloom */}
      <g filter="url(#outerGlow)">
        <rect x="120" y="220" width="840" height="1280" rx="16" ry="16" fill="#fff" fillOpacity="0.06" />
      </g>

      {/* Frame highlight overlay */}
      <rect x="80" y="180" width="920" height="1360" rx="28" ry="28" fill="url(#sunGlow)" opacity="0.08" mask="url(#windowCut)" />
    </svg>
  );
}
