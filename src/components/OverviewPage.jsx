import React, { useState } from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, ReferenceLine, Area, AreaChart,
} from 'recharts';
import { predictionData, divisions, clusters } from '../data';
import BangladeshMap from './BangladeshMap';
import DivisionPopup from './DivisionPopup';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: '#0A1628', border: '1px solid #1E3A5F',
        borderRadius: 6, padding: '10px 14px', fontSize: 12, color: '#E2E8F0'
      }}>
        <div style={{ fontWeight: 600, marginBottom: 4 }}>{label}</div>
        {payload.map(p => p.value !== null && (
          <div key={p.dataKey} style={{ color: p.color }}>
            {p.dataKey === 'actual' ? 'Actual' : 'AI Forecast'}: {p.value?.toLocaleString()}
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function OverviewPage() {
  const [selectedDiv, setSelectedDiv] = useState(null);

  const totalReports = divisions.reduce((s, d) => s + d.reports, 0);
  const outbreakZones = divisions.filter(d => d.risk === 'outbreak').length;
  const highestRisk = divisions.find(d => d.risk === 'outbreak');

  return (
    <div>
      {/* KPI Cards */}
      <div className="kpi-grid mb-5">
        <div className="kpi-card blue">
          <div className="kpi-label">Total Pharmacy Reports</div>
          <div className="kpi-value">{totalReports.toLocaleString()}</div>
          <div className="kpi-meta">This week · 312 pharmacies</div>
        </div>
        <div className="kpi-card red">
          <div className="kpi-label">Active Outbreak Zones</div>
          <div className="kpi-value red">{outbreakZones}</div>
          <div className="kpi-meta">Dhaka, Mymensingh</div>
        </div>
        <div className="kpi-card amber">
          <div className="kpi-label">Highest Risk District</div>
          <div className="kpi-value" style={{ fontSize: 20, paddingTop: 4 }}>{highestRisk?.name}</div>
          <div className="kpi-meta">{highestRisk?.topSymptom} · {highestRisk?.reports} reports</div>
        </div>
        <div className="kpi-card green">
          <div className="kpi-label">Prediction Confidence</div>
          <div className="kpi-value green">87%</div>
          <div className="kpi-meta">LSTM Model · 2-week horizon</div>
        </div>
      </div>

      {/* Map + Chart row */}
      <div className="grid-55-45 mb-4">
        {/* Map */}
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Bangladesh Division Risk Map</div>
              <div className="card-subtitle">Click any division for symptom breakdown</div>
            </div>
            <span className="badge watch">3 Zones Flagged</span>
          </div>
          <div className="card-body">
            <BangladeshMap onSelect={setSelectedDiv} />
          </div>
        </div>

        {/* LSTM Chart */}
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">LSTM Prediction Model</div>
              <div className="card-subtitle">Weekly symptom report volume + 2-week AI forecast</div>
            </div>
            <span className="badge active">Live</span>
          </div>
          <div className="card-body">
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={predictionData} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                <defs>
                  <linearGradient id="actualGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1E5FD8" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#1E5FD8" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="predGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#EF4444" stopOpacity={0.12} />
                    <stop offset="95%" stopColor="#EF4444" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis
                  dataKey="week" tick={{ fontSize: 10, fill: '#94A3B8' }}
                  axisLine={{ stroke: '#E2E8F0' }} tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 10, fill: '#94A3B8' }}
                  axisLine={false} tickLine={false}
                />
                <Tooltip content={<CustomTooltip />} />
                <ReferenceLine x="W-1" stroke="#94A3B8" strokeDasharray="4 4" label={{
                  value: 'Now', position: 'top', fontSize: 10, fill: '#94A3B8'
                }} />
                <Area
                  type="monotone" dataKey="actual" stroke="#1E5FD8" strokeWidth={2.5}
                  fill="url(#actualGrad)" dot={{ fill: '#1E5FD8', r: 3 }}
                  connectNulls={false} name="actual"
                />
                <Area
                  type="monotone" dataKey="predicted" stroke="#EF4444" strokeWidth={2}
                  strokeDasharray="5 4" fill="url(#predGrad)"
                  dot={{ fill: '#EF4444', r: 3 }} connectNulls name="predicted"
                />
              </AreaChart>
            </ResponsiveContainer>
            <div style={{ display: 'flex', gap: 20, marginTop: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11.5, color: '#64748B' }}>
                <div style={{ width: 20, height: 2.5, background: '#1E5FD8', borderRadius: 2 }} />
                Actual Reports
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11.5, color: '#64748B' }}>
                <div style={{ width: 20, height: 2, background: '#EF4444', borderRadius: 2, borderTop: '2px dashed #EF4444' }} />
                AI Forecast
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Cluster Table */}
      <div className="card mb-4">
        <div className="card-header">
          <div>
            <div className="card-title">DBSCAN Symptom Clusters</div>
            <div className="card-subtitle">Geospatial density-based cluster analysis · Active clusters only</div>
          </div>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Cluster ID</th>
              <th>Primary Symptom</th>
              <th>Districts Affected</th>
              <th>Report Count</th>
              <th>Density Score</th>
              <th>Risk Level</th>
            </tr>
          </thead>
          <tbody>
            {clusters.map(c => (
              <tr key={c.id}>
                <td><span className="mono">{c.id}</span></td>
                <td style={{ fontWeight: 500, color: '#0A1628' }}>{c.symptom}</td>
                <td style={{ color: '#64748B' }}>{c.districts}</td>
                <td style={{ fontWeight: 600 }}>{c.count.toLocaleString()}</td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ width: 60, height: 5, background: '#F1F5F9', borderRadius: 3, overflow: 'hidden' }}>
                      <div style={{
                        width: `${c.density * 100}%`, height: '100%', borderRadius: 3,
                        background: c.density > 0.8 ? '#EF4444' : c.density > 0.5 ? '#F59E0B' : '#10B981'
                      }} />
                    </div>
                    <span style={{ fontSize: 12, fontWeight: 600, color: '#0A1628' }}>{c.density}</span>
                  </div>
                </td>
                <td><span className={`badge ${c.risk}`}>{c.risk.toUpperCase()}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Popup */}
      {selectedDiv && <DivisionPopup division={selectedDiv} onClose={() => setSelectedDiv(null)} />}
    </div>
  );
}
