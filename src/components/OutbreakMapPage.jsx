import React, { useState } from 'react';
import { divisions } from '../data';
import BangladeshMap from './BangladeshMap';
import DivisionPopup from './DivisionPopup';

export default function OutbreakMapPage() {
  const [selectedDiv, setSelectedDiv] = useState(null);

  return (
    <div>
      <div className="grid-60-40 mb-4">
        {/* Large Map */}
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Bangladesh Division Risk Map</div>
              <div className="card-subtitle">Pharmacy-sourced outbreak detection · Click a division to inspect</div>
            </div>
            <span className="badge outbreak">2 Outbreak Zones</span>
          </div>
          <div className="card-body">
            <BangladeshMap onSelect={setSelectedDiv} />
          </div>
        </div>

        {/* Division List */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">Division Risk Summary</div>
            <div className="card-subtitle">Sorted by report volume</div>
          </div>
          <div className="card-body" style={{ padding: 0 }}>
            {[...divisions].sort((a, b) => b.reports - a.reports).map(div => (
              <div
                key={div.id}
                onClick={() => setSelectedDiv(div)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 14,
                  padding: '13px 20px', borderBottom: '1px solid #F1F5F9',
                  cursor: 'pointer', transition: 'background 0.1s'
                }}
                onMouseEnter={e => e.currentTarget.style.background = '#F8FAFC'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <div style={{
                  width: 10, height: 10, borderRadius: 2, flexShrink: 0,
                  background: div.risk === 'outbreak' ? '#EF4444' : div.risk === 'watch' ? '#F59E0B' : '#10B981'
                }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: '#0A1628' }}>{div.name}</div>
                  <div style={{ fontSize: 11.5, color: '#64748B', marginTop: 1 }}>
                    {div.topSymptom} · {div.pharmacies} pharmacies
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: '#0A1628' }}>
                    {div.reports.toLocaleString()}
                  </div>
                  <div style={{ marginTop: 3 }}>
                    <span className={`badge ${div.risk}`} style={{ fontSize: 10 }}>
                      {div.risk.toUpperCase()}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Prediction trend cards per division */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
        {divisions.filter(d => d.risk !== 'safe').map(div => (
          <div key={div.id} className="card" style={{ cursor: 'pointer' }} onClick={() => setSelectedDiv(div)}>
            <div style={{ padding: '14px 16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: '#0A1628' }}>{div.name}</span>
                <span className={`badge ${div.risk}`} style={{ fontSize: 10 }}>{div.risk.toUpperCase()}</span>
              </div>
              <div style={{ fontSize: 22, fontWeight: 700, color: '#0A1628', marginBottom: 4 }}>
                {div.reports.toLocaleString()}
              </div>
              <div style={{ fontSize: 11.5, color: '#94A3B8', marginBottom: 10 }}>prescription reports</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5 }}>
                <span style={{ color: '#64748B' }}>Trend</span>
                <span style={{
                  fontWeight: 600,
                  color: div.prediction === 'Critical' || div.prediction === 'Escalating' ? '#EF4444' : '#10B981'
                }}>
                  {div.prediction === 'Escalating' || div.prediction === 'Critical' ? '↑ ' : '↓ '}
                  {div.prediction}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedDiv && <DivisionPopup division={selectedDiv} onClose={() => setSelectedDiv(null)} />}
    </div>
  );
}
