import React, { useState } from 'react';
import { divisions } from '../data';
import { divisionPaths, SVG_W, SVG_H } from '../divisionPaths';

const riskFill = {
  outbreak: '#EF4444',
  watch:    '#F59E0B',
  safe:     '#10B981',
};
const riskStroke = {
  outbreak: '#B91C1C',
  watch:    '#B45309',
  safe:     '#047857',
};

// Map division id → display name used in divisionPaths keys
const ID_TO_NAME = {
  dhaka:      'Dhaka',
  chattogram: 'Chattogram',
  rajshahi:   'Rajshahi',
  khulna:     'Khulna',
  barishal:   'Barishal',
  sylhet:     'Sylhet',
  rangpur:    'Rangpur',
  mymensingh: 'Mymensingh',
};

export default function BangladeshMap({ onSelect }) {
  const [hovered, setHovered] = useState(null);

  return (
    <div style={{ width: '100%' }}>
      <svg
        viewBox={`0 0 ${SVG_W} ${SVG_H}`}
        style={{ width: '100%', maxHeight: 420, display: 'block' }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id="divShadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="rgba(0,0,0,0.18)" />
          </filter>
          <filter id="txtShadow">
            <feDropShadow dx="0" dy="1" stdDeviation="1.2" floodColor="rgba(0,0,0,0.55)" />
          </filter>
        </defs>

        {/* Ocean / background */}
        <rect x="0" y="0" width={SVG_W} height={SVG_H} fill="#DBEAFE" rx="6" />

        {/* Country outline hint */}
        <text x="12" y="18" fontSize="9" fill="#93C5FD" fontStyle="italic" fontFamily="Inter,sans-serif">India</text>
        <text x="12" y={SVG_H - 10} fontSize="8" fill="#93C5FD" fontStyle="italic" fontFamily="Inter,sans-serif">Bay of Bengal →</text>
        <text x={SVG_W - 35} y="18" fontSize="9" fill="#93C5FD" fontStyle="italic" fontFamily="Inter,sans-serif">India</text>

        {/* Draw each division */}
        {divisions.map(div => {
          const name = ID_TO_NAME[div.id];
          const pathData = divisionPaths[name];
          if (!pathData) return null;

          const isHover = hovered === div.id;
          const fill = riskFill[div.risk];
          const stroke = riskStroke[div.risk];

          return (
            <g key={div.id} style={{ cursor: 'pointer' }}>
              <path
                d={pathData.path}
                fill={fill}
                fillOpacity={isHover ? 1 : 0.78}
                stroke={stroke}
                strokeWidth={isHover ? 2 : 1}
                filter="url(#divShadow)"
                style={{ transition: 'all 0.15s ease' }}
                onMouseEnter={() => setHovered(div.id)}
                onMouseLeave={() => setHovered(null)}
                onClick={() => onSelect(div)}
              />
              {/* Division label */}
              <text
                x={pathData.labelX}
                y={pathData.labelY - 5}
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize={isHover ? "11" : "10"}
                fontWeight="700"
                fontFamily="Inter, sans-serif"
                filter="url(#txtShadow)"
                style={{ pointerEvents: 'none', transition: 'font-size 0.1s' }}
              >
                {name}
              </text>
              <text
                x={pathData.labelX}
                y={pathData.labelY + 9}
                textAnchor="middle"
                fill="rgba(255,255,255,0.88)"
                fontSize="8.5"
                fontFamily="Inter, sans-serif"
                filter="url(#txtShadow)"
                style={{ pointerEvents: 'none' }}
              >
                {div.reports.toLocaleString()} reports
              </text>
            </g>
          );
        })}
      </svg>

      {/* Legend */}
      <div style={{ display: 'flex', gap: 16, marginTop: 10, flexWrap: 'wrap' }}>
        {[
          { label: 'Outbreak', color: '#EF4444' },
          { label: 'Watch',    color: '#F59E0B' },
          { label: 'Safe',     color: '#10B981' },
        ].map(l => (
          <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11.5, color: '#64748B' }}>
            <div style={{ width: 10, height: 10, borderRadius: 2, background: l.color }} />
            {l.label}
          </div>
        ))}
        <div style={{ marginLeft: 'auto', fontSize: 10.5, color: '#94A3B8', fontStyle: 'italic' }}>
          Click any division for symptom detail
        </div>
      </div>
    </div>
  );
}
