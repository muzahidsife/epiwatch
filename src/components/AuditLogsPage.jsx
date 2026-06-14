import React, { useState, useEffect } from 'react';
import { auditLogsBase } from '../data';

const newAuditEntries = [
  { time: null, agent: 'did:example:9f3a...5e6f', action: 'run_prediction', resource: 'AllZones/LSTM', decision: 'ALLOWED' },
  { time: null, agent: 'did:example:2b4d...1v3x', action: 'ingest_data', resource: 'PharmacyAPI/AminDrugs', decision: 'ALLOWED' },
  { time: null, agent: 'did:example:8e4h...3a5c', action: 'trigger_alert', resource: 'Dhaka/Level3', decision: 'DENIED' },
];

function getNow() {
  return new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

export default function AuditLogsPage() {
  const [logs, setLogs] = useState(auditLogsBase);
  const [newIdx, setNewIdx] = useState(null);
  const [filter, setFilter] = useState('ALL');

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      const entry = { ...newAuditEntries[i % newAuditEntries.length], time: getNow(), isNew: true };
      setLogs(prev => [entry, ...prev.slice(0, 29)]);
      setNewIdx(0);
      setTimeout(() => setNewIdx(null), 600);
      i++;
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  const filtered = filter === 'ALL' ? logs
    : filter === 'ALLOWED' ? logs.filter(l => l.decision === 'ALLOWED')
    : logs.filter(l => l.decision === 'DENIED');

  const allowed = logs.filter(l => l.decision === 'ALLOWED').length;
  const denied = logs.filter(l => l.decision === 'DENIED').length;

  return (
    <div>
      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 20 }}>
        <div className="kpi-card blue">
          <div className="kpi-label">Total Log Entries</div>
          <div className="kpi-value">{logs.length}</div>
          <div className="kpi-meta">This session</div>
        </div>
        <div className="kpi-card green">
          <div className="kpi-label">Allowed Actions</div>
          <div className="kpi-value green">{allowed}</div>
          <div className="kpi-meta">{Math.round((allowed / logs.length) * 100)}% of total</div>
        </div>
        <div className="kpi-card red">
          <div className="kpi-label">Denied Actions</div>
          <div className="kpi-value red">{denied}</div>
          <div className="kpi-meta">Access control blocks</div>
        </div>
        <div className="kpi-card amber">
          <div className="kpi-label">Unique Agents</div>
          <div className="kpi-value">5</div>
          <div className="kpi-meta">Active this session</div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div>
            <div className="card-title">Agent Audit Log</div>
            <div className="card-subtitle">Tamper-evident action log · All agent interactions recorded</div>
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            {['ALL', 'ALLOWED', 'DENIED'].map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                style={{
                  padding: '4px 12px', borderRadius: 4, fontSize: 11, fontWeight: 600,
                  cursor: 'pointer', border: '1px solid',
                  background: filter === f ? (f === 'DENIED' ? '#EF4444' : f === 'ALLOWED' ? '#10B981' : '#1E5FD8') : '#F8FAFC',
                  color: filter === f ? '#FFFFFF' : '#64748B',
                  borderColor: filter === f ? 'transparent' : '#E2E8F0',
                  transition: 'all 0.15s',
                }}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div style={{ maxHeight: 480, overflowY: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Timestamp</th>
                <th>Agent DID</th>
                <th>Action</th>
                <th>Resource</th>
                <th>Decision</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((log, i) => (
                <tr key={i} className={i === newIdx ? 'feed-new' : ''}>
                  <td>
                    <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11.5, color: '#64748B' }}>
                      {log.time}
                    </span>
                  </td>
                  <td><span className="mono">{log.agent}</span></td>
                  <td>
                    <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11.5, color: '#0A1628', fontWeight: 500 }}>
                      {log.action}
                    </span>
                  </td>
                  <td style={{ color: '#64748B', fontSize: 12 }}>{log.resource}</td>
                  <td>
                    <span className={`badge ${log.decision.toLowerCase()}`}>
                      {log.decision}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Audit integrity notice */}
      <div style={{
        marginTop: 16, padding: '12px 16px', background: '#F0F6FF',
        border: '1px solid #BFDBFE', borderRadius: 8, display: 'flex', gap: 12, alignItems: 'flex-start'
      }}>
        <span style={{ fontSize: 18 }}>🔒</span>
        <div>
          <div style={{ fontSize: 12.5, fontWeight: 600, color: '#1E40AF', marginBottom: 2 }}>
            Audit Log Integrity Guaranteed
          </div>
          <div style={{ fontSize: 12, color: '#3B82F6', lineHeight: 1.6 }}>
            All entries are SHA-256 hashed and chained. Tampering with any record invalidates the entire chain.
            Logs are immutable and append-only. Compliant with ISO/IEC 27001 audit trail requirements.
          </div>
        </div>
      </div>
    </div>
  );
}
