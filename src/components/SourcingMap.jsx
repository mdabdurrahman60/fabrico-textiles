// Stylised sourcing network: China -> Bangladesh. Only these two points are shown.
export default function SourcingMap() {
  return (
    <svg viewBox="0 0 800 420" role="img" aria-label="Fabric sourcing route from China to Bangladesh" className="w-full">
      <defs>
        <pattern id="dots" width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.4" fill="#C49B28" opacity=".28" />
        </pattern>
        <radialGradient id="glow">
          <stop offset="0" stopColor="#C49B28" stopOpacity=".55" />
          <stop offset="1" stopColor="#C49B28" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="800" height="420" fill="url(#dots)" />
      <path d="M610 150 Q460 170 520 270" fill="none" stroke="#E3C770" strokeWidth="2" strokeDasharray="6 8" className="route" />
      {[[610, 150], [520, 270]].map(([x, y]) => (
        <g key={x}>
          <circle cx={x} cy={y} r="44" fill="url(#glow)" />
          <circle cx={x} cy={y} r="8" fill="none" stroke="#C49B28">
            <animate attributeName="r" values="8;28" dur="2.4s" repeatCount="indefinite" />
            <animate attributeName="opacity" values=".8;0" dur="2.4s" repeatCount="indefinite" />
          </circle>
          <circle cx={x} cy={y} r="7" fill="#C49B28" stroke="#fff" strokeWidth="2" />
        </g>
      ))}
      <text x="630" y="146" fill="#fff" fontFamily="Cinzel, serif" fontSize="20" letterSpacing="4">CHINA</text>
      <text x="542" y="296" fill="#fff" fontFamily="Cinzel, serif" fontSize="20" letterSpacing="4">BANGLADESH</text>
    </svg>
  )
}
