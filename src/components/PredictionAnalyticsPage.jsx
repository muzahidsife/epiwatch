import React from 'react';
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { predictionData, divisions } from '../data';

const weeklyBySymptom = [
  { week: 'W-6', Diarrhea: 120, Fever: 95, Respiratory: 60, Vomiting: 40 },
  { week: 'W-5', Diarrhea: 145, Fever: 110, Respiratory: 72, Vomiting: 55 },
  { week: 'W-4', Diarrhea: 180, Fever: 130, Respiratory: 80, Vomiting: 68 },
  { week: 'W-3', Diarrhea: 240, Fever: 155, Respiratory: 110, Vomiting: 88 },
  { week: 'W-2', Diarrhea: 320, Fever: 190, Respiratory: 130, Vomiting: 110 },
  { week: 'W-1', Diarrhea: 410, Fever: 245, Respiratory: 160, Vomiting: 140 },
];

const divisionReports = divisions.map(d => ({ name: d.name, reports: d.reports, risk: d.risk }));

const CustomTT = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: '#0A1628', border: '1px solid #1E3A5F', borderRadius: 6, padding: '10px 14px', fontSize: 12, color: '#E2E8F0' }}>
      <div style={{ fontWeight: 600, marginBottom: 6 }}>{label}</div>
      {payload.map(p => (
        <div key={p.dataKey} style={{ color: p.color, marginBottom: 2 }}>
          {p.dataKey}: {p.value?.toLocaleString()}
        </div>
      ))}
    </div>
  );
};

export default function PredictionAnalyticsPage() {
  return (
    <div>
      {/* Model Info Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 20 }}>
        {[
          { label: 'Model', value: 'LSTM v2.1', meta: 'Time-series forecasting', color: 'blue' },
          { label: 'Clustering', value: 'DBSCAN', meta: 'ε=0.5, minPts=10', color: 'blue' },
          { label: 'Accuracy', value: '87.4%', meta: 'On held-out test set', color: 'green' },
          { label: 'Forecast Horizon', value: '14 Days', meta: '±3 day confidence interval', color: 'amber' },
        ].map(c => (
          <div key={c.label} className={`kpi-card ${c.color}`}>
            <div className="kpi-label">{c.label}</div>
            <div className="kpi-value" style={{ fontSize: c.value.length > 6 ? 20 : 28 }}>{c.value}</div>
            <div className="kpi-meta">{c.meta}</div>
          </div>
        ))}
      </div>

      {/* LSTM Full Chart */}
      <div className="card mb-4">
        <div className="card-header">
          <div>
            <div className="card-title">LSTM Outbreak Prediction — All Bangladesh</div>
            <div className="card-subtitle">8-week historical + 2-week AI forecast · Pharmacy prescription volume</div>
          </div>
          <span className="badge active">Model Active</span>
        </div>
        <div className="card-body">
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={predictionData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <defs>
                <linearGradient id="ag1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1E5FD8" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#1E5FD8" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="ag2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#EF4444" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#EF4444" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="week" tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={{ stroke: '#E2E8F0' }} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTT />} />
              <Area type="monotone" dataKey="actual" stroke="#1E5FD8" strokeWidth={2.5} fill="url(#ag1)" connectNulls={false} name="actual" />
              <Area type="monotone" dataKey="predicted" stroke="#EF4444" strokeWidth={2} strokeDasharray="5 4" fill="url(#ag2)" connectNulls name="predicted" />
            </AreaChart>
          </ResponsiveContainer>
          <div style={{
            marginTop: 14, padding: '10px 16px', background: '#FFFBEB',
            border: '1px solid #FDE68A', borderRadius: 6, fontSize: 12.5, color: '#92400E'
          }}>
            ⚠️ <strong>AI Forecast Alert:</strong> Model predicts a <strong>54% increase</strong> in outbreak-level symptoms
            within 14 days. Dhaka and Mymensingh divisions flagged as highest risk.
          </div>
        </div>
      </div>

      <div className="grid-2">
        {/* Symptom trend */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">Weekly Symptom Trends by Category</div>
            <div className="card-subtitle">6-week pharmacy prescription breakdown</div>
          </div>
          <div className="card-body">
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={weeklyBySymptom} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="week" tick={{ fontSize: 10, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTT />} />
                <Bar dataKey="Diarrhea" fill="#EF4444" radius={[2, 2, 0, 0]} />
                <Bar dataKey="Fever" fill="#F59E0B" radius={[2, 2, 0, 0]} />
                <Bar dataKey="Respiratory" fill="#1E5FD8" radius={[2, 2, 0, 0]} />
                <Bar dataKey="Vomiting" fill="#8B5CF6" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Division comparison */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">Report Volume by Division</div>
            <div className="card-subtitle">Total prescription reports this week</div>
          </div>
          <div className="card-body">
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={divisionReports} layout="vertical" margin={{ top: 5, right: 20, left: 40, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 10, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: '#334155' }} axisLine={false} tickLine={false} width={70} />
                <Tooltip content={<CustomTT />} />
                <Bar dataKey="reports" radius={[0, 3, 3, 0]}
                  fill="#1E5FD8"
                  label={false}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
