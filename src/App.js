import React, { useState } from 'react';
import './styles.css';
import OverviewPage from './components/OverviewPage';
import OutbreakMapPage from './components/OutbreakMapPage';
import PredictionAnalyticsPage from './components/PredictionAnalyticsPage';
import PharmacyFeedPage from './components/PharmacyFeedPage';
import AgentRegistryPage from './components/AgentRegistryPage';
import AuditLogsPage from './components/AuditLogsPage';

const navItems = [
  {
    section: 'EpiWatch',
    items: [
      { id: 'overview', label: 'Overview', icon: '⬡' },
      { id: 'map', label: 'Outbreak Map', icon: '◈' },
      { id: 'analytics', label: 'Prediction Analytics', icon: '◇' },
      { id: 'pharmacy', label: 'Pharmacy Feed', icon: '◉' },
    ]
  },
  {
    section: 'MedAgent',
    items: [
      { id: 'agents', label: 'Agent Registry', icon: '◆' },
      { id: 'audit', label: 'Audit Logs', icon: '▣' },
      { id: 'settings', label: 'Settings', icon: '◎' },
    ]
  }
];

const pageTitles = {
  overview: 'System Overview',
  map: 'Outbreak Map',
  analytics: 'Prediction Analytics',
  pharmacy: 'Pharmacy API Feed',
  agents: 'MedAgent · Agent Registry',
  audit: 'MedAgent · Audit Logs',
  settings: 'System Settings',
};

function SettingsPage() {
  return (
    <div className="card" style={{ maxWidth: 640 }}>
      <div className="card-header">
        <div className="card-title">System Settings</div>
        <div className="card-subtitle">EpiWatch configuration · MedAgent policy</div>
      </div>
      <div className="card-body">
        {[
          { label: 'LSTM Model Version', value: 'v2.1.4', type: 'text' },
          { label: 'Prediction Horizon (days)', value: '14', type: 'number' },
          { label: 'DBSCAN Epsilon (ε)', value: '0.5', type: 'number' },
          { label: 'DBSCAN Min Points', value: '10', type: 'number' },
          { label: 'Alert Threshold (reports)', value: '500', type: 'number' },
          { label: 'API Rate Limit (req/min)', value: '1000', type: 'number' },
        ].map(s => (
          <div key={s.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #F1F5F9' }}>
            <div style={{ fontSize: 13, color: '#334155', fontWeight: 500 }}>{s.label}</div>
            <input
              defaultValue={s.value}
              type={s.type}
              style={{
                width: 120, padding: '6px 10px', border: '1px solid #E2E8F0', borderRadius: 5,
                fontSize: 12.5, fontFamily: 'JetBrains Mono, monospace', color: '#0A1628',
                background: '#F8FAFC', textAlign: 'right', outline: 'none'
              }}
            />
          </div>
        ))}
        <div style={{ marginTop: 16 }}>
          <button style={{
            padding: '10px 24px', background: '#1E5FD8', color: '#fff',
            border: 'none', borderRadius: 6, fontSize: 13, fontWeight: 600, cursor: 'pointer'
          }}>
            Save Configuration
          </button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [activePage, setActivePage] = useState('overview');

  const renderPage = () => {
    switch (activePage) {
      case 'overview': return <OverviewPage />;
      case 'map': return <OutbreakMapPage />;
      case 'analytics': return <PredictionAnalyticsPage />;
      case 'pharmacy': return <PharmacyFeedPage />;
      case 'agents': return <AgentRegistryPage />;
      case 'audit': return <AuditLogsPage />;
      case 'settings': return <SettingsPage />;
      default: return <OverviewPage />;
    }
  };

  return (
    <div className="app-shell">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="logo-badge">
            <div className="logo-dot" />
            <h1>EpiWatch</h1>
          </div>
          <p>Predictive Epidemiology · MedAgent</p>
        </div>

        {navItems.map(section => (
          <div className="nav-section" key={section.section}>
            <div className="nav-label">{section.section}</div>
            {section.items.map(item => (
              <div
                key={item.id}
                className={`nav-item ${activePage === item.id ? 'active' : ''}`}
                onClick={() => setActivePage(item.id)}
              >
                <span style={{ fontSize: 14, width: 16, textAlign: 'center' }}>{item.icon}</span>
                {item.label}
              </div>
            ))}
          </div>
        ))}

        <div className="sidebar-footer">
          <div>Bangladesh Health Surveillance</div>
          <div style={{ marginTop: 4 }}>
            Version <span className="version">1.0.0-alpha</span>
          </div>
          <div style={{ marginTop: 8, fontSize: 10, color: '#1E3A5F' }}>
            IEEE Research Prototype<br />
            QuantumSolve × ShikkhaAI
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="main-content">
        {/* Topbar */}
        <div className="topbar">
          <div className="topbar-title">{pageTitles[activePage]}</div>
          <div className="topbar-right">
            <div style={{ fontSize: 12, color: '#94A3B8' }}>
              {new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
            </div>
            <div className="topbar-badge live">
              <div className="dot" />
              Live Data
            </div>
            <div className="topbar-badge system">
              <div className="dot" style={{ background: '#1E5FD8' }} />
              MedAgent Active
            </div>
          </div>
        </div>

        {/* Page body */}
        <div className="page-body">
          {renderPage()}
        </div>
      </main>
    </div>
  );
}
