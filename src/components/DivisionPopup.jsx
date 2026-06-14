import React from 'react';

const symptomColors = ['#EF4444', '#F59E0B', '#1E5FD8', '#8B5CF6', '#10B981'];

export default function DivisionPopup({ division, onClose }) {
  if (!division) return null;

  const maxVal = Math.max(...Object.values(division.symptoms));

  const riskLabel = { outbreak: 'OUTBREAK', watch: 'WATCH', safe: 'SAFE' };
  const riskClass = { outbreak: 'outbreak', watch: 'watch', safe: 'safe' };

  return (
    <div className="map-popup-overlay" onClick={onClose}>
      <div className="map-popup" onClick={e => e.stopPropagation()}>
        <div className="map-popup-header">
          <div>
            <div className="map-popup-title">{division.name} Division</div>
            <div style={{ marginTop: 4 }}>
              <span className={`badge ${riskClass[division.risk]}`}>{riskLabel[division.risk]}</span>
            </div>
          </div>
          <div className="map-popup-close" onClick={onClose}>✕</div>
        </div>

        {/* Stats row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginBottom: 18 }}>
          {[
            { label: 'Reports', value: division.reports.toLocaleString() },
            { label: 'Pharmacies', value: division.pharmacies },
            { label: 'Trend', value: division.prediction },
          ].map(s => (
            <div key={s.label} style={{
              background: '#F8FAFC', borderRadius: 6, padding: '10px 12px',
              border: '1px solid #E2E8F0', textAlign: 'center'
            }}>
              <div style={{ fontSize: 11, color: '#94A3B8', marginBottom: 3 }}>{s.label}</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#0A1628' }}>{s.value}</div>
            </div>
          ))}
        </div>

        {/* Symptom breakdown */}
        <div style={{ fontSize: 11.5, fontWeight: 600, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: 10 }}>
          Symptom Breakdown
        </div>

        {Object.entries(division.symptoms).map(([sym, count], i) => (
          <div className="symptom-bar-row" key={sym}>
            <div className="symptom-bar-label">{sym}</div>
            <div className="symptom-bar-track">
              <div
                className="symptom-bar-fill"
                style={{
                  width: `${(count / maxVal) * 100}%`,
                  background: symptomColors[i % symptomColors.length],
                }}
              />
            </div>
            <div className="symptom-bar-count">{count}</div>
          </div>
        ))}

        <div style={{
          marginTop: 16, padding: '10px 12px', background: '#F0F6FF',
          borderRadius: 6, border: '1px solid #BFDBFE', fontSize: 12, color: '#1E40AF'
        }}>
          <strong>Primary concern:</strong> {division.topSymptom}
        </div>
      </div>
    </div>
  );
}
