const nodes = [
  { x: 260, y: 94, l: 'W', filled: true, gold: false },
  { x: 397, y: 197, l: 'I', filled: false, gold: true },
  { x: 346, y: 365, l: 'R', filled: false, gold: false },
  { x: 174, y: 365, l: 'K', filled: false, gold: true },
  { x: 123, y: 197, l: 'T', filled: false, gold: false },
];

export default function WirktOrbit() {
  return (
    <svg className="orbit-svg" viewBox="-40 0 600 520" role="img" aria-labelledby="orbit-title orbit-desc">
      <title id="orbit-title">WIRKT – gemeinsame Arbeitslogik</title>
      <desc id="orbit-desc">
        Fünf miteinander verbundene Schritte: Wahrnehmen, Identifizieren, Reflektieren, Konzipieren, Testen und Lernen.
      </desc>
      <defs>
        <radialGradient id="glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#fbfaf7" stopOpacity="1" />
          <stop offset="1" stopColor="#eceeec" stopOpacity=".15" />
        </radialGradient>
      </defs>
      <circle cx="260" cy="260" r="202" fill="url(#glow)" stroke="#dfe3e2" strokeWidth="1" />
      <circle cx="260" cy="260" r="154" fill="none" stroke="#c3cac9" strokeWidth="1" />
      <circle cx="260" cy="260" r="116" fill="none" stroke="#E19B1E" strokeOpacity=".55" strokeWidth="1" strokeDasharray="3 8" />
      <path
        d="M260 58 C390 72 454 165 451 260 C448 374 369 454 260 462 C145 466 66 385 63 260 C60 150 134 70 260 58Z"
        fill="none"
        stroke="#95a19f"
        strokeWidth="1.2"
        strokeDasharray="2 7"
      />
      <polygon points="260,94 397,197 346,365 174,365 123,197" fill="none" stroke="#cfd5d4" />
      <circle cx="260" cy="260" r="71" fill="#495A58" />
      <text className="serif" x="260" y="256" textAnchor="middle" fill="#fff" fontSize="34">
        WIRKT
      </text>
      <text x="260" y="280" textAnchor="middle" fill="#e3e7e6" fontSize="7" letterSpacing=".5">
        VERSTEHEN · GESTALTEN · LERNEN
      </text>
      <g textAnchor="middle">
        {nodes.map((n) => (
          <g key={n.l}>
            <circle
              cx={n.x}
              cy={n.y}
              r="27"
              fill={n.filled ? '#495A58' : '#fbfaf7'}
              stroke={n.filled ? '#fbfaf7' : n.gold ? '#E19B1E' : '#495A58'}
              strokeWidth={n.filled ? 5 : 2}
            />
            <text className="serif" x={n.x} y={n.y + 7} fontSize="21" fill={n.filled ? '#fff' : n.gold ? '#94640f' : '#495A58'}>
              {n.l}
            </text>
          </g>
        ))}
      </g>
      <g fill="#5f6c6a" fontSize="10" textAnchor="middle" letterSpacing=".6">
        <text x="260" y="49">WAHRNEHMEN</text>
        <text x="432" y="201" textAnchor="start">IDENTIFIZIEREN</text>
        <text x="382" y="412">REFLEKTIEREN</text>
        <text x="138" y="412">KONZIPIEREN</text>
        <text x="88" y="201" textAnchor="end">TESTEN &amp; LERNEN</text>
      </g>
    </svg>
  );
}
