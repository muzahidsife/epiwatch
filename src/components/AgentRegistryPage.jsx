import React, { useState } from 'react';
import { agents, permissions, permissionActions } from '../data';

const roleColors = {
  admin: { bg: '#EFF6FF', color: '#1D4ED8', border: '#BFDBFE' },
  user: { bg: '#F0FDF4', color: '#166534', border: '#BBF7D0' },
  auditor: { bg: '#F5F3FF', color: '#6D28D9', border: '#DDD6FE' },
  guest: { bg: '#F8FAFC', color: '#64748B', border: '#E2E8F0' },
};

const knownDIDs = {
  'did:example:9f3a2c1d-7e4b-4f8a-b2c3-1a2b3c4d5e6f': {
    name: 'EpiWatch-PredictorAgent', role: 'admin', trust: 97, status: 'active',
    issuer: 'EpiWatch Root CA', issued: '2025-01-15', expires: '2026-01-15',
  },
  'did:example:2b4d6f8a-1c3e-5g7i-9k1m-3n5p7r9t1v3x': {
    name: 'PharmacyIngestAgent', role: 'user', trust: 94, status: 'active',
    issuer: 'EpiWatch Root CA', issued: '2025-02-10', expires: '2026-02-10',
  },
  'did:example:8e4h2c6f-3g1i-7k9m-1o3q-5s7u9w1y4b': {
    name: 'UnverifiedAgent-X', role: 'guest', trust: 12, status: 'suspended',
    issuer: 'UNKNOWN', issued: 'N/A', expires: 'N/A',
  },
};

function TrustBar({ score }) {
  const color = score > 80 ? '#10B981' : score > 50 ? '#F59E0B' : '#EF4444';
  const cls = score > 80 ? '' : score > 50 ? 'mid' : 'low';
  return (
    <div className="trust-bar">
      <div className="trust-track">
        <div className={`trust-fill ${cls}`} style={{ width: `${score}%`, background: color }} />
      </div>
      <span className="trust-val">{score}</span>
    </div>
  );
}

export default function AgentRegistryPage() {
  const [verifyDID, setVerifyDID] = useState('');
  const [verifyHash, setVerifyHash] = useState('');
  const [verifyResult, setVerifyResult] = useState(null);
  const [verifying, setVerifying] = useState(false);

  const handleVerify = () => {
    setVerifying(true);
    setVerifyResult(null);
    setTimeout(() => {
      const match = knownDIDs[verifyDID.trim()];
      if (match && match.status !== 'suspended') {
        setVerifyResult({ valid: true, ...match });
      } else if (match && match.status === 'suspended') {
        setVerifyResult({ valid: false, reason: 'Agent identity is SUSPENDED. Access revoked by system administrator.', ...match });
      } else {
        setVerifyResult({ valid: false, reason: 'DID not found in registry. Credential hash could not be verified.' });
      }
      setVerifying(false);
    }, 1200);
  };

  const roleLabel = { admin: 'ADMIN', user: 'USER', auditor: 'AUDITOR', guest: 'GUEST' };

  return (
    <div>
      {/* Agent Table */}
      <div className="card mb-4">
        <div className="card-header">
          <div>
            <div className="card-title">Registered AI Agents</div>
            <div className="card-subtitle">DID-based identity registry · ABAC role assignments</div>
          </div>
          <span className="badge active">{agents.filter(a => a.status === 'active').length} Active</span>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Agent Name</th>
              <th>DID</th>
              <th>Role</th>
              <th>Trust Score</th>
              <th>Status</th>
              <th>Last Action</th>
            </tr>
          </thead>
          <tbody>
            {agents.map(agent => {
              const rc = roleColors[agent.role];
              return (
                <tr key={agent.did}>
                  <td style={{ fontWeight: 600, color: '#0A1628' }}>{agent.name}</td>
                  <td>
                    <span className="mono" style={{ fontSize: 10.5 }}>
                      {agent.did.slice(0, 30)}...
                    </span>
                  </td>
                  <td>
                    <span style={{
                      display: 'inline-flex', alignItems: 'center', padding: '2px 8px',
                      borderRadius: 4, fontSize: 10.5, fontWeight: 700, letterSpacing: '0.4px',
                      background: rc.bg, color: rc.color, border: `1px solid ${rc.border}`
                    }}>
                      {roleLabel[agent.role]}
                    </span>
                  </td>
                  <td><TrustBar score={agent.trustScore} /></td>
                  <td><span className={`badge ${agent.status}`}>{agent.status.toUpperCase()}</span></td>
                  <td>
                    <div style={{ fontSize: 12, color: '#334155' }}>{agent.lastAction}</div>
                    <div style={{ fontSize: 11, color: '#94A3B8', marginTop: 1 }}>{agent.lastTime}</div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="grid-60-40">
        {/* Permission Matrix */}
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">ABAC Permission Matrix</div>
              <div className="card-subtitle">Attribute-Based Access Control · Role × Action grid</div>
            </div>
          </div>
          <div className="card-body perm-matrix">
            <table className="perm-table">
              <thead>
                <tr>
                  <th>Action</th>
                  <th>ADMIN</th>
                  <th>USER</th>
                  <th>AUDITOR</th>
                  <th>GUEST</th>
                </tr>
              </thead>
              <tbody>
                {permissionActions.map(action => (
                  <tr key={action}>
                    <td>{action}</td>
                    {['admin', 'user', 'auditor', 'guest'].map(role => (
                      <td key={role}>
                        {permissions[role][action]
                          ? <span className="check">✓</span>
                          : <span className="cross">✗</span>
                        }
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Verification Panel */}
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Agent Identity Verifier</div>
              <div className="card-subtitle">DID + Verifiable Credential check</div>
            </div>
          </div>
          <div className="card-body">
            <div className="verify-form">
              <div className="form-field">
                <label>Agent DID</label>
                <input
                  type="text"
                  placeholder="did:example:9f3a2c1d-7e4b..."
                  value={verifyDID}
                  onChange={e => setVerifyDID(e.target.value)}
                />
              </div>
              <div className="form-field">
                <label>Credential Hash (SHA-256)</label>
                <input
                  type="text"
                  placeholder="a3f8c2e1b4d7..."
                  value={verifyHash}
                  onChange={e => setVerifyHash(e.target.value)}
                />
              </div>
              <button
                className="btn-verify"
                onClick={handleVerify}
                disabled={!verifyDID || verifying}
                style={{ opacity: !verifyDID ? 0.6 : 1 }}
              >
                {verifying ? 'Verifying...' : 'Verify Identity'}
              </button>

              {verifyResult && (
                <div className={`verify-result ${verifyResult.valid ? 'valid' : 'invalid'}`}>
                  <div className="result-title">
                    {verifyResult.valid ? '✓ Identity Verified' : '✗ Verification Failed'}
                  </div>
                  {verifyResult.valid ? (
                    <>
                      {[
                        ['Agent Name', verifyResult.name],
                        ['Role', verifyResult.role?.toUpperCase()],
                        ['Trust Score', `${verifyResult.trust}/100`],
                        ['Status', verifyResult.status?.toUpperCase()],
                        ['Issuer', verifyResult.issuer],
                        ['Expires', verifyResult.expires],
                      ].map(([k, v]) => (
                        <div className="result-row" key={k}>
                          <span style={{ opacity: 0.8 }}>{k}</span>
                          <strong>{v}</strong>
                        </div>
                      ))}
                    </>
                  ) : (
                    <div style={{ marginTop: 4 }}>{verifyResult.reason}</div>
                  )}
                </div>
              )}

              {/* Sample DIDs hint */}
              <div style={{ background: '#F8FAFC', borderRadius: 6, padding: 12, border: '1px solid #E2E8F0' }}>
                <div style={{ fontSize: 10.5, fontWeight: 600, color: '#94A3B8', marginBottom: 6, letterSpacing: '0.4px', textTransform: 'uppercase' }}>
                  Try these DIDs
                </div>
                {[
                  'did:example:9f3a2c1d-7e4b-4f8a-b2c3-1a2b3c4d5e6f',
                  'did:example:2b4d6f8a-1c3e-5g7i-9k1m-3n5p7r9t1v3x',
                  'did:example:8e4h2c6f-3g1i-7k9m-1o3q-5s7u9w1y4b',
                ].map(did => (
                  <div
                    key={did}
                    onClick={() => setVerifyDID(did)}
                    style={{
                      fontSize: 10.5, fontFamily: 'JetBrains Mono, monospace',
                      color: '#1E5FD8', cursor: 'pointer', marginBottom: 3,
                      whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'
                    }}
                  >
                    {did}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
