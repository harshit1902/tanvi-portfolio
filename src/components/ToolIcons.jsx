// Glossy "3D" design-tool illustrations that float around the About section.

export function PenTool(props) {
  return (
    <svg viewBox="0 0 120 160" {...props}>
      <defs>
        <linearGradient id="pt-body" x1="0" x2="1">
          <stop offset="0" stopColor="#1d1f6b" />
          <stop offset=".45" stopColor="#4f5bff" />
          <stop offset="1" stopColor="#151650" />
        </linearGradient>
        <linearGradient id="pt-nib" x1="0" x2="1">
          <stop offset="0" stopColor="#9aa0b4" />
          <stop offset=".5" stopColor="#ffffff" />
          <stop offset="1" stopColor="#7c8296" />
        </linearGradient>
      </defs>
      <path d="M60 156 L30 92 Q60 70 90 92 Z" fill="url(#pt-nib)" />
      <circle cx="60" cy="112" r="7" fill="#1b1c3f" />
      <path d="M60 119 V150" stroke="#1b1c3f" strokeWidth="3" />
      <rect x="32" y="18" width="56" height="74" rx="14" fill="url(#pt-body)" />
      <rect x="40" y="24" width="8" height="60" rx="4" fill="#fff" opacity=".35" />
      <rect x="44" y="4" width="32" height="20" rx="8" fill="#ff6fa3" />
    </svg>
  )
}

export function Brush(props) {
  return (
    <svg viewBox="0 0 80 220" {...props}>
      <defs>
        <linearGradient id="br-handle" x1="0" x2="1">
          <stop offset="0" stopColor="#7a3b10" />
          <stop offset=".45" stopColor="#d9843f" />
          <stop offset="1" stopColor="#6b300a" />
        </linearGradient>
        <linearGradient id="br-ferrule" x1="0" x2="1">
          <stop offset="0" stopColor="#8b8f99" />
          <stop offset=".5" stopColor="#f4f5f7" />
          <stop offset="1" stopColor="#7d818b" />
        </linearGradient>
        <linearGradient id="br-tip" y1="0" y2="1" x1="0" x2="0">
          <stop offset="0" stopColor="#3a2a1d" />
          <stop offset="1" stopColor="#ff4f8b" />
        </linearGradient>
      </defs>
      <path d="M28 8 Q40 0 52 8 L50 120 L30 120 Z" fill="url(#br-handle)" />
      <rect x="33" y="14" width="5" height="96" rx="2.5" fill="#fff" opacity=".3" />
      <rect x="25" y="118" width="30" height="34" rx="5" fill="url(#br-ferrule)" />
      <path d="M26 150 Q40 146 54 150 Q58 186 40 216 Q22 186 26 150 Z" fill="url(#br-tip)" />
    </svg>
  )
}

// Icons for the editor-style tool panel, each drawn in a 24×24 box.
const ICON = '#dcdce0'
const toolbarIcons = [
  // move
  <g key="move" fill="none" stroke={ICON} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3M19 9l3 3-3 3" />
  </g>,
  // rectangular marquee (selected)
  <rect key="marquee" x="3" y="4" width="18" height="16" fill="none" stroke={ICON} strokeWidth="2" strokeDasharray="3.5 2.5" />,
  // lasso
  <g key="lasso" fill="none" stroke={ICON} strokeWidth="2" strokeLinecap="round">
    <path d="M7 15C2 12 4 3 12 3s11 7 4 10c-3 1.4-7 1-8 0" />
    <path d="M8 13c-2 2 1 4-1 8" />
  </g>,
  // magic wand
  <g key="wand" stroke={ICON} strokeLinecap="round">
    <path d="M4 20 14 10" strokeWidth="3" />
    <path d="M17 2v5M14.5 4.5h5M21 9v3M19.5 10.5h3M10 3v2M9 4h2" strokeWidth="1.6" />
  </g>,
  // crop
  <path key="crop" d="M7 2v15h15M2 7h15v15" fill="none" stroke={ICON} strokeWidth="2.4" strokeLinejoin="round" />,
  // eyedropper
  <g key="eyedropper" stroke={ICON} strokeLinecap="round" strokeLinejoin="round">
    <path d="M15.5 3.5a2.8 2.8 0 0 1 4 4l-2 2-4-4z" fill={ICON} strokeWidth="1.6" />
    <path d="M13 7 5 15v4h4l8-8" fill="none" strokeWidth="2" />
  </g>,
  // brush
  <g key="brush" fill={ICON}>
    <path d="M21 3 12 12" stroke={ICON} strokeWidth="3" strokeLinecap="round" />
    <path d="M11 11c-3 0-5 2-5 4.5 0 1.8-1 3-3 4 4.5 1.5 10 .5 10-4.5z" />
  </g>,
  // clone stamp
  <g key="stamp" fill={ICON}>
    <path d="M9 3h6v4c0 2 4 2.5 4 7H5c0-4.5 4-5 4-7z" />
    <rect x="4" y="15" width="16" height="3" rx="1" />
    <rect x="5" y="20" width="14" height="1.6" rx=".8" />
  </g>,
  // eraser
  <g key="eraser" fill="none" stroke={ICON} strokeWidth="2" strokeLinejoin="round">
    <path d="M14 4l6 6-9 9H7l-4-4z" />
    <path d="M8 10l6 6" />
    <path d="M12 20h9" strokeLinecap="round" />
  </g>,
  // gradient
  <rect key="gradient" x="3" y="4" width="18" height="16" fill="url(#tb-grad)" stroke={ICON} strokeWidth="1.6" />,
  // paint bucket
  <g key="bucket" stroke={ICON} strokeLinejoin="round">
    <path d="M4 11l7-7 7 7-7 7z" fill="none" strokeWidth="2" />
    <path d="M4 11h14l-7 7z" fill={ICON} strokeWidth="1" />
    <path d="M20 14c1.2 2 2 3 2 4.2a2 2 0 0 1-4 0c0-1.2.8-2.2 2-4.2z" fill={ICON} strokeWidth="1" />
  </g>,
  // type
  <path key="type" d="M5 5V3h14v2M12 3v18M9 21h6" fill="none" stroke={ICON} strokeWidth="2.4" strokeLinecap="round" />,
]

export function Toolbar(props) {
  const cols = [36, 84]
  const rowY = (r) => 68 + r * 48
  return (
    <svg viewBox="0 0 120 344" {...props}>
      <defs>
        <linearGradient id="tb-panel" x1="0" x2="1">
          <stop offset="0" stopColor="#56565b" />
          <stop offset=".5" stopColor="#4d4d52" />
          <stop offset="1" stopColor="#434347" />
        </linearGradient>
        <linearGradient id="tb-grad" x1="0" x2="1">
          <stop offset="0" stopColor="#111" />
          <stop offset="1" stopColor="#f4f4f6" />
        </linearGradient>
      </defs>
      {/* panel */}
      <rect x="2" y="2" width="116" height="340" rx="9" fill="url(#tb-panel)" stroke="#2e2e32" strokeWidth="2" />
      {/* header with collapse chevrons */}
      <path d="M3 11a9 9 0 0 1 9-9h96a9 9 0 0 1 9 9v13H3z" fill="#3a3a3e" />
      <path d="M97 8l-4 5 4 5M104 8l-4 5 4 5" fill="none" stroke={ICON} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      {/* grip */}
      {Array.from({ length: 9 }, (_, i) => (
        <rect key={i} x={42 + i * 4} y="32" width="1.6" height="6" fill="#77777c" />
      ))}
      {/* selected tile */}
      <rect x={cols[1] - 22} y={rowY(0) - 21} width="44" height="42" rx="5" fill="#2f2f33" stroke="#252528" />
      {toolbarIcons.map((icon, i) => {
        const cx = cols[i % 2]
        const cy = rowY(Math.floor(i / 2))
        return (
          <g key={i}>
            <g transform={`translate(${cx - 12} ${cy - 12})`}>{icon}</g>
            <path d={`M${cx + 18} ${cy + 11} v5 h-5 z`} fill={ICON} opacity=".85" />
          </g>
        )
      })}
    </svg>
  )
}

export function Bucket(props) {
  return (
    <svg viewBox="0 0 150 150" {...props}>
      <defs>
        <linearGradient id="bk-body" x1="0" x2="1">
          <stop offset="0" stopColor="#b8bccc" />
          <stop offset=".45" stopColor="#ffffff" />
          <stop offset="1" stopColor="#9fa3b4" />
        </linearGradient>
        <radialGradient id="bk-paint" cx=".35" cy=".3">
          <stop offset="0" stopColor="#d6b8ff" />
          <stop offset="1" stopColor="#7c3aed" />
        </radialGradient>
      </defs>
      <g transform="rotate(-20 75 75)">
        <path d="M30 40 H110 L100 126 Q70 136 40 126 Z" fill="url(#bk-body)" />
        <ellipse cx="70" cy="40" rx="40" ry="11" fill="#8a8fa1" />
        <ellipse cx="70" cy="42" rx="34" ry="8" fill="url(#bk-paint)" />
        <path d="M34 40 Q70 -20 106 40" fill="none" stroke="#6f7385" strokeWidth="5" />
      </g>
      <path d="M118 70 Q138 96 128 122 Q118 136 108 122 Q102 100 118 70 Z" fill="url(#bk-paint)" />
    </svg>
  )
}
