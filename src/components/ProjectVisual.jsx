/* eslint-disable react/jsx-key */
/**
 * Custom, art-directed visual placeholders for each project. These are NOT
 * real screenshots — they are abstract, themed SVG compositions that read
 * as a polished product preview without fabricating UI that doesn't exist.
 *
 * Each variant is driven by `project.id`. The accent colour is taken from
 * `project.accent`.
 */

function WorkflowVisual({ accent }) {
  const nodes = [
    { x: 40, y: 70, label: 'Intake' },
    { x: 180, y: 50, label: 'Validate' },
    { x: 180, y: 150, label: 'Review' },
    { x: 330, y: 100, label: 'Submit' },
  ];
  return (
    <svg viewBox="0 0 400 240" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="240" fill="#0c0c0c" />
      {/* faint grid */}
      {[...Array(8)].map((_, i) => (
        <line key={`v${i}`} x1={i * 50} y1="0" x2={i * 50} y2="240" stroke="#ffffff" strokeOpacity="0.03" />
      ))}
      {[...Array(5)].map((_, i) => (
        <line key={`h${i}`} x1="0" y1={i * 50} x2="400" y2={i * 50} stroke="#ffffff" strokeOpacity="0.03" />
      ))}
      {/* connectors */}
      <path d="M 80 70 C 130 70, 130 50, 180 50" stroke={accent} strokeOpacity="0.5" strokeWidth="1.5" fill="none" />
      <path d="M 80 70 C 130 70, 130 150, 180 150" stroke="#ffffff" strokeOpacity="0.2" strokeWidth="1.5" fill="none" />
      <path d="M 230 50 C 280 50, 280 100, 330 100" stroke={accent} strokeOpacity="0.5" strokeWidth="1.5" fill="none" />
      <path d="M 230 150 C 280 150, 280 100, 330 100" stroke="#ffffff" strokeOpacity="0.2" strokeWidth="1.5" fill="none" />
      {/* nodes */}
      {nodes.map((n, i) => (
        <g key={n.label}>
          <rect
            x={n.x}
            y={n.y}
            width="50"
            height="26"
            rx="2"
            fill={i === 0 || i === 3 ? accent : '#1a1a1a'}
            fillOpacity={i === 0 || i === 3 ? 0.9 : 1}
            stroke={accent}
            strokeOpacity="0.4"
          />
          <text
            x={n.x + 25}
            y={n.y + 17}
            textAnchor="middle"
            fontSize="8"
            fontFamily="Inter, sans-serif"
            fill={i === 0 || i === 3 ? '#080808' : '#f2f2ed'}
            opacity="0.85"
          >
            {n.label}
          </text>
        </g>
      ))}
      {/* case rows */}
      <g transform="translate(40, 200)">
        <rect width="320" height="30" fill="#101010" stroke="#ffffff" strokeOpacity="0.06" />
        {[0, 1, 2].map((r) => (
          <g key={r} transform={`translate(0, ${r * 0})`}>
            <circle cx="12" cy="15" r="3" fill={accent} opacity={0.4 + r * 0.2} />
            <rect x="24" y="11" width="80" height="8" fill="#222" />
            <rect x="120" y="11" width="60" height="8" fill="#1c1c1c" />
            <rect x="200" y="11" width="100" height="8" fill="#1c1c1c" />
          </g>
        ))}
      </g>
    </svg>
  );
}

function SqlVisual({ accent }) {
  return (
    <svg viewBox="0 0 400 240" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="240" fill="#0c0c0c" />
      {/* chat bubble: question */}
      <g transform="translate(24, 24)">
        <rect width="220" height="34" rx="4" fill="#141414" stroke="#ffffff" strokeOpacity="0.06" />
        <circle cx="14" cy="17" r="6" fill={accent} />
        <rect x="28" y="13" width="140" height="4" rx="2" fill="#3a3a3a" />
        <rect x="28" y="21" width="90" height="4" rx="2" fill="#2c2c2c" />
      </g>
      {/* SQL block */}
      <g transform="translate(24, 78)" fontFamily="JetBrains Mono, monospace" fontSize="9">
        <rect width="352" height="70" rx="4" fill="#0a0a0a" stroke={accent} strokeOpacity="0.25" />
        <text x="12" y="18" fill={accent}>SELECT</text>
        <text x="60" y="18" fill="#c9c9c2">column,</text>
        <text x="12" y="34" fill={accent}>FROM</text>
        <text x="60" y="34" fill="#c9c9c2">cases</text>
        <text x="12" y="50" fill={accent}>WHERE</text>
        <text x="60" y="50" fill="#c9c9c2">status = 'review'</text>
        <text x="12" y="64" fill="#5a5a55">-- read-only · validated</text>
      </g>
      {/* result table */}
      <g transform="translate(24, 168)">
        <rect width="352" height="48" fill="#101010" stroke="#ffffff" strokeOpacity="0.06" />
        <rect width="352" height="14" fill={accent} fillOpacity="0.12" />
        {[0, 1, 2].map((c) => (
          <g key={c}>
            <rect x={8 + c * 110} y="4" width="60" height="6" fill={accent} opacity="0.8" />
            <rect x={8 + c * 110} y="22" width="80" height="5" fill="#333" />
            <rect x={8 + c * 110} y="34" width="64" height="5" fill="#2a2a2a" />
          </g>
        ))}
      </g>
    </svg>
  );
}

function RagVisual({ accent }) {
  const docs = [
    { x: 30, y: 40, h: 70 },
    { x: 80, y: 60, h: 50 },
    { x: 130, y: 30, h: 80 },
  ];
  const dots = [
    [200, 60], [220, 90], [240, 50], [260, 110], [210, 120], [250, 70], [200, 140], [240, 130],
  ];
  return (
    <svg viewBox="0 0 400 240" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="240" fill="#0c0c0c" />
      {/* documents */}
      {docs.map((d, i) => (
        <g key={i} transform={`translate(${d.x}, ${d.y})`}>
          <rect width="36" height={d.h} fill="#141414" stroke="#ffffff" strokeOpacity="0.08" />
          <rect x="4" y="8" width="28" height="3" fill="#2a2a2a" />
          <rect x="4" y="16" width="22" height="3" fill="#222" />
          <rect x="4" y="24" width="28" height="3" fill="#222" />
          <rect x="4" y="32" width="18" height="3" fill="#222" />
        </g>
      ))}
      {/* embedding arrows */}
      <path d="M 170 75 C 185 75, 190 80, 205 85" stroke={accent} strokeOpacity="0.5" strokeWidth="1" fill="none" />
      <path d="M 170 110 C 185 110, 195 100, 210 95" stroke={accent} strokeOpacity="0.5" strokeWidth="1" fill="none" />
      {/* vector cluster */}
      <g>
        {dots.map(([x, y], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={i % 3 === 0 ? 4 : 2.5}
            fill={accent}
            opacity={0.3 + (i % 4) * 0.18}
          />
        ))}
        <circle cx="225" cy="90" r="22" fill="none" stroke={accent} strokeOpacity="0.35" strokeDasharray="3 3" />
      </g>
      {/* answer block */}
      <g transform="translate(24, 180)">
        <rect width="352" height="40" rx="4" fill="#141414" stroke={accent} strokeOpacity="0.2" />
        <circle cx="16" cy="20" r="6" fill={accent} />
        <rect x="30" y="14" width="180" height="4" rx="2" fill="#3a3a3a" />
        <rect x="30" y="24" width="120" height="4" rx="2" fill="#2c2c2c" />
        <text x="300" y="24" fontSize="8" fontFamily="Inter, sans-serif" fill={accent}>cited</text>
      </g>
    </svg>
  );
}

function PulseVisual({ accent }) {
  const bars = [40, 65, 50, 80, 55, 90, 70, 60];
  const linePts = [
    [10, 40], [50, 28], [90, 34], [130, 18], [170, 24],
    [210, 12], [250, 20], [290, 10], [330, 16], [350, 8],
  ];
  const linePath = linePts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x} ${y}`).join(' ');
  return (
    <svg viewBox="0 0 400 240" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="240" fill="#0c0c0c" />
      {/* faint grid */}
      {[...Array(8)].map((_, i) => (
        <line key={`v${i}`} x1={i * 50} y1="0" x2={i * 50} y2="240" stroke="#ffffff" strokeOpacity="0.03" />
      ))}
      {/* top stat cards */}
      <g transform="translate(20, 20)">
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${i * 120}, 0)`}>
            <rect width="104" height="42" rx="4" fill="#141414" stroke="#ffffff" strokeOpacity="0.06" />
            <circle cx="14" cy="21" r="4" fill={accent} opacity={0.45 + i * 0.2} />
            <rect x="26" y="14" width="54" height="4" rx="2" fill="#3a3a3a" />
            <rect x="26" y="23" width="34" height="3" rx="2" fill="#2c2c2c" />
          </g>
        ))}
      </g>
      {/* bar chart */}
      <g transform="translate(20, 80)">
        <rect width="360" height="80" rx="4" fill="#101010" stroke="#ffffff" strokeOpacity="0.05" />
        {bars.map((h, i) => (
          <rect
            key={i}
            x={12 + i * 44}
            y={70 - h}
            width="24"
            height={h}
            rx="2"
            fill={accent}
            opacity={0.4 + (i % 3) * 0.2}
          />
        ))}
      </g>
      {/* line chart */}
      <g transform="translate(20, 172)">
        <rect width="360" height="52" rx="4" fill="#101010" stroke="#ffffff" strokeOpacity="0.05" />
        <path d={linePath} stroke={accent} strokeWidth="2" fill="none" />
        {linePts.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="2" fill={accent} />
        ))}
      </g>
    </svg>
  );
}

const variants = {
  pharmacovigilance: WorkflowVisual,
  'rag-knowledge-assistant': RagVisual,
};

export default function ProjectVisual({ project, className = '' }) {
  const Variant = variants[project.id] || WorkflowVisual;
  return (
    <div className={`relative h-full w-full overflow-hidden ${className}`}>
      <Variant accent={project.accent} />
    </div>
  );
}
