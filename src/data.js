// ─── Bangladesh Division Risk Data ───────────────────────────────────────────
export const divisions = [
  {
    id: 'dhaka', name: 'Dhaka', risk: 'outbreak',
    reports: 1847, topSymptom: 'Fever + Diarrhea',
    symptoms: { Fever: 62, Diarrhea: 48, Respiratory: 21, Vomiting: 30, 'Skin Rash': 8 },
    pharmacies: 312, prediction: 'Escalating',
  },
  {
    id: 'chattogram', name: 'Chattogram', risk: 'watch',
    reports: 934, topSymptom: 'Respiratory',
    symptoms: { Fever: 38, Diarrhea: 12, Respiratory: 55, Vomiting: 9, 'Skin Rash': 4 },
    pharmacies: 198, prediction: 'Stable',
  },
  {
    id: 'rajshahi', name: 'Rajshahi', risk: 'safe',
    reports: 241, topSymptom: 'Fever',
    symptoms: { Fever: 28, Diarrhea: 6, Respiratory: 11, Vomiting: 4, 'Skin Rash': 2 },
    pharmacies: 87, prediction: 'Improving',
  },
  {
    id: 'khulna', name: 'Khulna', risk: 'watch',
    reports: 589, topSymptom: 'Diarrhea + Vomiting',
    symptoms: { Fever: 24, Diarrhea: 61, Respiratory: 8, Vomiting: 44, 'Skin Rash': 3 },
    pharmacies: 143, prediction: 'Escalating',
  },
  {
    id: 'barishal', name: 'Barishal', risk: 'safe',
    reports: 178, topSymptom: 'Fever',
    symptoms: { Fever: 21, Diarrhea: 8, Respiratory: 9, Vomiting: 5, 'Skin Rash': 1 },
    pharmacies: 54, prediction: 'Stable',
  },
  {
    id: 'sylhet', name: 'Sylhet', risk: 'watch',
    reports: 412, topSymptom: 'Respiratory',
    symptoms: { Fever: 31, Diarrhea: 9, Respiratory: 48, Vomiting: 7, 'Skin Rash': 5 },
    pharmacies: 96, prediction: 'Stable',
  },
  {
    id: 'rangpur', name: 'Rangpur', risk: 'safe',
    reports: 203, topSymptom: 'Fever',
    symptoms: { Fever: 25, Diarrhea: 7, Respiratory: 12, Vomiting: 6, 'Skin Rash': 2 },
    pharmacies: 71, prediction: 'Improving',
  },
  {
    id: 'mymensingh', name: 'Mymensingh', risk: 'outbreak',
    reports: 721, topSymptom: 'Diarrhea',
    symptoms: { Fever: 44, Diarrhea: 72, Respiratory: 14, Vomiting: 38, 'Skin Rash': 6 },
    pharmacies: 112, prediction: 'Critical',
  },
];

// ─── LSTM Prediction Chart Data ───────────────────────────────────────────────
export const predictionData = [
  { week: 'W-8', actual: 210, predicted: null },
  { week: 'W-7', actual: 245, predicted: null },
  { week: 'W-6', actual: 289, predicted: null },
  { week: 'W-5', actual: 334, predicted: null },
  { week: 'W-4', actual: 398, predicted: null },
  { week: 'W-3', actual: 521, predicted: null },
  { week: 'W-2', actual: 687, predicted: null },
  { week: 'W-1', actual: 834, predicted: 834 },
  { week: 'W+1', actual: null, predicted: 1021 },
  { week: 'W+2', actual: null, predicted: 1289 },
];

// ─── Symptom Cluster Table ─────────────────────────────────────────────────────
export const clusters = [
  { id: 'CL-001', symptom: 'Watery Diarrhea', districts: 'Dhaka, Mymensingh', count: 1247, density: 0.91, risk: 'outbreak' },
  { id: 'CL-002', symptom: 'Acute Respiratory', districts: 'Chattogram, Sylhet', count: 743, density: 0.74, risk: 'watch' },
  { id: 'CL-003', symptom: 'High Fever (>39°C)', districts: 'Dhaka, Khulna', count: 612, density: 0.68, risk: 'watch' },
  { id: 'CL-004', symptom: 'Vomiting + Nausea', districts: 'Mymensingh, Khulna', count: 389, density: 0.55, risk: 'watch' },
  { id: 'CL-005', symptom: 'Skin Rash / Urticaria', districts: 'Chattogram', count: 98, density: 0.21, risk: 'safe' },
];

// ─── Pharmacy Feed ─────────────────────────────────────────────────────────────
export const pharmacyFeedBase = [
  { pharmacy: 'Shefa Pharmacy', location: 'Mirpur, Dhaka', symptom: 'Watery Diarrhea', count: 14, time: '2m ago' },
  { pharmacy: 'Arogya Medical', location: 'Mymensingh Sadar', symptom: 'High Fever', count: 9, time: '4m ago' },
  { pharmacy: 'Noor Drug House', location: 'Agrabad, Chattogram', symptom: 'Respiratory', count: 7, time: '6m ago' },
  { pharmacy: 'Bismillah Pharmacy', location: 'Khulna City', symptom: 'Vomiting', count: 11, time: '9m ago' },
  { pharmacy: 'Popular Pharmacy', location: 'Sylhet Sadar', symptom: 'Respiratory', count: 6, time: '12m ago' },
  { pharmacy: 'Ibn Sina Medical', location: 'Gazipur, Dhaka', symptom: 'Watery Diarrhea', count: 18, time: '15m ago' },
  { pharmacy: 'Medinova Drugs', location: 'Rajshahi City', symptom: 'High Fever', count: 4, time: '18m ago' },
  { pharmacy: 'Al-Shifa Pharmacy', location: 'Rangpur Sadar', symptom: 'Fever', count: 3, time: '21m ago' },
  { pharmacy: 'Desh Drug Store', location: 'Narayanganj', symptom: 'Diarrhea', count: 16, time: '24m ago' },
  { pharmacy: 'Healer Pharmacy', location: 'Barishal Sadar', symptom: 'Vomiting', count: 5, time: '27m ago' },
  { pharmacy: 'Jibon Drug House', location: 'Tangail', symptom: 'Respiratory', count: 8, time: '31m ago' },
  { pharmacy: 'Swasthya Medical', location: 'Comilla Sadar', symptom: 'High Fever', count: 12, time: '35m ago' },
];

// ─── AI Agents ─────────────────────────────────────────────────────────────────
export const agents = [
  {
    name: 'EpiWatch-PredictorAgent',
    did: 'did:example:9f3a2c1d-7e4b-4f8a-b2c3-1a2b3c4d5e6f',
    role: 'admin',
    trustScore: 97,
    status: 'active',
    lastAction: 'run_prediction on Dhaka cluster',
    lastTime: '1m ago',
    credHash: 'a3f8c2e1b4d7...',
  },
  {
    name: 'PharmacyIngestAgent',
    did: 'did:example:2b4d6f8a-1c3e-5g7i-9k1m-3n5p7r9t1v3x',
    role: 'user',
    trustScore: 94,
    status: 'active',
    lastAction: 'ingest_data from Shefa Pharmacy',
    lastTime: '2m ago',
    credHash: 'b9e1d3f5a7c2...',
  },
  {
    name: 'DistrictAlertAgent',
    did: 'did:example:4c8e2a6d-9b1f-3h5j-7l9n-1p3r5t7v9x2z',
    role: 'user',
    trustScore: 91,
    status: 'active',
    lastAction: 'trigger_alert in Mymensingh zone',
    lastTime: '8m ago',
    credHash: 'c4a7e2b9f1d3...',
  },
  {
    name: 'AuditWatchAgent',
    did: 'did:example:6d2f8b4c-1e3g-5i7k-9m1o-3q5s7u9w1y4b',
    role: 'auditor',
    trustScore: 99,
    status: 'active',
    lastAction: 'view_audit_log all zones',
    lastTime: '3m ago',
    credHash: 'd1f4b8e3c6a9...',
  },
  {
    name: 'UnverifiedAgent-X',
    did: 'did:example:8e4h2c6f-3g1i-7k9m-1o3q-5s7u9w1y3a5c',
    role: 'guest',
    trustScore: 12,
    status: 'suspended',
    lastAction: 'BLOCKED: export_data attempt',
    lastTime: '47m ago',
    credHash: 'INVALID_HASH',
  },
];

// ─── ABAC Permission Matrix ────────────────────────────────────────────────────
export const permissions = {
  admin:   { ingest_data: true,  run_prediction: true,  trigger_alert: true,  view_audit_log: true,  export_data: true,  modify_policy: true  },
  user:    { ingest_data: true,  run_prediction: true,  trigger_alert: true,  view_audit_log: false, export_data: false, modify_policy: false },
  auditor: { ingest_data: false, run_prediction: false, trigger_alert: false, view_audit_log: true,  export_data: true,  modify_policy: false },
  guest:   { ingest_data: false, run_prediction: false, trigger_alert: false, view_audit_log: false, export_data: false, modify_policy: false },
};

export const permissionActions = ['ingest_data', 'run_prediction', 'trigger_alert', 'view_audit_log', 'export_data', 'modify_policy'];

// ─── Audit Logs ────────────────────────────────────────────────────────────────
export const auditLogsBase = [
  { time: '14:32:01', agent: 'did:example:9f3a...5e6f', action: 'run_prediction', resource: 'Dhaka/ClusterCL-001', decision: 'ALLOWED' },
  { time: '14:31:47', agent: 'did:example:2b4d...1v3x', action: 'ingest_data', resource: 'PharmacyAPI/ShefaMirpur', decision: 'ALLOWED' },
  { time: '14:30:12', agent: 'did:example:8e4h...3a5c', action: 'export_data', resource: 'AllZones/FullReport', decision: 'DENIED' },
  { time: '14:29:58', agent: 'did:example:4c8e...9x2z', action: 'trigger_alert', resource: 'Mymensingh/Level3', decision: 'ALLOWED' },
  { time: '14:28:33', agent: 'did:example:6d2f...1y4b', action: 'view_audit_log', resource: 'System/AllLogs', decision: 'ALLOWED' },
  { time: '14:27:11', agent: 'did:example:8e4h...3a5c', action: 'modify_policy', resource: 'ABAC/PolicyEngine', decision: 'DENIED' },
  { time: '14:26:44', agent: 'did:example:2b4d...1v3x', action: 'ingest_data', resource: 'PharmacyAPI/NoorDrugCTG', decision: 'ALLOWED' },
  { time: '14:25:19', agent: 'did:example:9f3a...5e6f', action: 'export_data', resource: 'Chattogram/WeeklyReport', decision: 'ALLOWED' },
  { time: '14:24:02', agent: 'did:example:4c8e...9x2z', action: 'trigger_alert', resource: 'Dhaka/Level2', decision: 'ALLOWED' },
  { time: '14:23:38', agent: 'did:example:8e4h...3a5c', action: 'run_prediction', resource: 'AllZones/LSTM', decision: 'DENIED' },
  { time: '14:22:15', agent: 'did:example:6d2f...1y4b', action: 'view_audit_log', resource: 'Dhaka/Logs', decision: 'ALLOWED' },
  { time: '14:21:44', agent: 'did:example:9f3a...5e6f', action: 'modify_policy', resource: 'ABAC/ZonePolicy', decision: 'ALLOWED' },
];
