"use client";

export default function RevenueChart({ days }) {
  const W = 900;
  const H = 280;
  const padX = 40;
  const padY = 30;
  const max = Math.max(...days.map((d) => d.revenue), 1);
  const xStep = (W - padX * 2) / (days.length - 1);

  const pts = days.map((d, i) => {
    const x = padX + i * xStep;
    const y = H - padY - (d.revenue / max) * (H - padY * 2);
    return { x, y, ...d };
  });

  const linePath = pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
  const areaPath = `${linePath} L ${pts[pts.length - 1].x.toFixed(1)} ${H - padY} L ${padX} ${H - padY} Z`;

  // gridlines (4 horizontal)
  const grid = [0.25, 0.5, 0.75, 1].map((p) => ({
    y: H - padY - p * (H - padY * 2),
    label: Math.round(max * p),
  }));

  return (
    <div className="w-full overflow-x-auto">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full min-w-[700px] h-[280px]">
        <defs>
          <linearGradient id="revGrad" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#D4A24C" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#D4A24C" stopOpacity="0" />
          </linearGradient>
          <pattern id="dotGrid" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="0.6" fill="rgba(245,240,232,0.08)" />
          </pattern>
        </defs>

        <rect width={W} height={H} fill="url(#dotGrid)" />

        {/* gridlines */}
        {grid.map((g, i) => (
          <g key={i}>
            <line x1={padX} y1={g.y} x2={W - padX} y2={g.y} stroke="rgba(245,240,232,0.06)" strokeDasharray="2 4" />
            <text x={padX - 6} y={g.y + 3} fontSize="10" fill="rgba(245,240,232,0.3)" fontFamily="JetBrains Mono" textAnchor="end">
              €{g.label}
            </text>
          </g>
        ))}

        {/* area + line */}
        <path d={areaPath} fill="url(#revGrad)" />
        <path d={linePath} fill="none" stroke="#D4A24C" strokeWidth="2" />

        {/* points */}
        {pts.map((p, i) => (
          <g key={i}>
            {(i === pts.length - 1 || i % 5 === 0) && (
              <>
                <circle cx={p.x} cy={p.y} r="4" fill="#0A1628" stroke="#D4A24C" strokeWidth="2" />
                {i === pts.length - 1 && (
                  <text x={p.x + 8} y={p.y - 8} fontSize="11" fill="#D4A24C" fontFamily="JetBrains Mono">
                    €{p.revenue}
                  </text>
                )}
              </>
            )}
          </g>
        ))}

        {/* x-axis labels (every 5th) */}
        {pts.map((p, i) => (
          i % 5 === 0 && (
            <text key={i} x={p.x} y={H - 8} fontSize="9" fill="rgba(245,240,232,0.4)" fontFamily="JetBrains Mono" textAnchor="middle">
              {new Date(p.date).toLocaleDateString("en-GB", { day: "2-digit", month: "short" }).toUpperCase()}
            </text>
          )
        ))}
      </svg>
    </div>
  );
}
