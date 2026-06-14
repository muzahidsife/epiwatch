import React, { useState, useEffect } from 'react';
import { pharmacyFeedBase } from '../data';

const symptomRisk = {
  'Watery Diarrhea': 'outbreak',
  'Diarrhea': 'outbreak',
  'High Fever': 'watch',
  'Fever': 'watch',
  'Respiratory': 'watch',
  'Vomiting': 'watch',
  'Skin Rash': 'safe',
};

const newReports = [
  { pharmacy: 'Seba Pharmacy', location: 'Demra, Dhaka', symptom: 'Watery Diarrhea', count: 21, time: 'Just now' },
  { pharmacy: 'Amin Drugs', location: 'Netrokona, Mymensingh', symptom: 'Diarrhea', count: 15, time: '1m ago' },
  { pharmacy: 'Care Plus Medical', location: 'Naogaon, Rajshahi', symptom: 'Fever', count: 5, time: '2m ago' },
];

export default function PharmacyFeedPage() {
  const [feed, setFeed] = useState(pharmacyFeedBase);
  const [newIdx, setNewIdx] = useState(null);
  const [stats, setStats] = useState({ total: 4125, today: 312, pending: 8 });

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      const report = newReports[i % newReports.length];
      setFeed(prev => [{ ...report, time: 'Just now', isNew: true }, ...prev.slice(0, 19)]);
      setNewIdx(0);
      setStats(prev => ({ ...prev, today: prev.today + 1, total: prev.total + 1 }));
      setTimeout(() => setNewIdx(null), 800);
      i++;
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      {/* Stats */}
      <div className="kpi-grid mb-5">
        <div className="kpi-card blue">
          <div className="kpi-label">Total API Calls</div>
          <div className="kpi-value">{stats.total.toLocaleString()}</div>
          <div className="kpi-meta">All registered pharmacies</div>
        </div>
        <div className="kpi-card green">
          <div className="kpi-label">Reports Today</div>
          <div className="kpi-value green">{stats.today}</div>
          <div className="kpi-meta">Across {stats.today} pharmacies</div>
        </div>
        <div className="kpi-card amber">
          <div className="kpi-label">Pending Verification</div>
          <div className="kpi-value amber">{stats.pending}</div>
          <div className="kpi-meta">New pharmacy registrations</div>
        </div>
        <div className="kpi-card blue">
          <div className="kpi-label">API Uptime</div>
          <div className="kpi-value">99.8%</div>
          <div className="kpi-meta">Last 30 days</div>
        </div>
      </div>

      <div className="grid-60-40">
        {/* Live Feed */}
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Live Pharmacy API Feed</div>
              <div className="card-subtitle">Real-time prescription data ingestion via EpiWatch API</div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <span className="badge active">Live</span>
              <span className="badge" style={{ background: '#F0FDF4', color: '#166534', border: '1px solid #BBF7D0' }}>
                {feed.length} Reports
              </span>
            </div>
          </div>
          <div className="card-body" style={{ padding: 0 }}>
            <div style={{ maxHeight: 460, overflowY: 'auto', padding: '4px 20px 16px' }}>
              {feed.map((item, i) => {
                const risk = symptomRisk[item.symptom] || 'watch';
                const dotClass = risk === 'outbreak' ? 'alert' : '';
                return (
                  <div
                    key={i}
                    className={`feed-item ${i === newIdx ? 'feed-new' : ''}`}
                  >
                    <div className={`feed-dot ${dotClass}`} />
                    <div className="feed-main">
                      <div className="feed-pharmacy">{item.pharmacy}</div>
                      <div className="feed-detail">
                        📍 {item.location} &nbsp;·&nbsp;
                        <span style={{
                          color: risk === 'outbreak' ? '#DC2626' : risk === 'watch' ? '#D97706' : '#16A34A',
                          fontWeight: 500
                        }}>{item.symptom}</span>
                        &nbsp;·&nbsp; {item.count} prescriptions
                      </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
                      <div className="feed-time">{item.time}</div>
                      <span className={`badge ${risk}`} style={{ fontSize: 10 }}>{risk.toUpperCase()}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* API Integration Info */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card">
            <div className="card-header">
              <div className="card-title">API Integration Model</div>
            </div>
            <div className="card-body">
              <div style={{ fontSize: 12.5, color: '#334155', lineHeight: 1.7, marginBottom: 14 }}>
                Pharmacies submit anonymized prescription data via a registered REST API endpoint during
                each prescription print cycle. No manual entry required.
              </div>

              <div style={{ background: '#0A1628', borderRadius: 6, padding: 14, marginBottom: 14 }}>
                <div style={{ fontSize: 10.5, color: '#4A7FA5', marginBottom: 8, fontWeight: 600, letterSpacing: '0.6px' }}>
                  SAMPLE API PAYLOAD
                </div>
                <pre style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: '#7DD3FC', lineHeight: 1.6, margin: 0 }}>
{`{
  "pharmacy_id": "PH-0142",
  "district": "Dhaka",
  "upazila": "Mirpur",
  "symptoms": [
    "fever",
    "diarrhea"
  ],
  "prescription_count": 14,
  "timestamp": "2025-06-11T14:32:01Z"
}`}
                </pre>
              </div>

              {[
                { label: 'Endpoint', value: 'POST /api/v1/ingest' },
                { label: 'Auth', value: 'API Key + DID Token' },
                { label: 'Format', value: 'JSON / REST' },
                { label: 'Anonymization', value: 'Patient PII stripped' },
              ].map(row => (
                <div key={row.label} style={{
                  display: 'flex', justifyContent: 'space-between',
                  padding: '7px 0', borderBottom: '1px solid #F1F5F9',
                  fontSize: 12.5
                }}>
                  <span style={{ color: '#94A3B8', fontWeight: 500 }}>{row.label}</span>
                  <span style={{ color: '#0A1628', fontWeight: 600, fontFamily: 'JetBrains Mono, monospace', fontSize: 11.5 }}>{row.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <div className="card-title">Top Reporting Symptom Categories</div>
            </div>
            <div className="card-body">
              {[
                { label: 'Diarrhea / GI', pct: 82, color: '#EF4444' },
                { label: 'High Fever', pct: 71, color: '#F59E0B' },
                { label: 'Respiratory', pct: 58, color: '#1E5FD8' },
                { label: 'Vomiting', pct: 44, color: '#8B5CF6' },
                { label: 'Skin Rash', pct: 18, color: '#10B981' },
              ].map(s => (
                <div key={s.label} style={{ marginBottom: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 5 }}>
                    <span style={{ color: '#334155', fontWeight: 500 }}>{s.label}</span>
                    <span style={{ color: '#0A1628', fontWeight: 700 }}>{s.pct}%</span>
                  </div>
                  <div style={{ height: 6, background: '#F1F5F9', borderRadius: 3 }}>
                    <div style={{ width: `${s.pct}%`, height: '100%', background: s.color, borderRadius: 3, transition: 'width 0.6s ease' }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
