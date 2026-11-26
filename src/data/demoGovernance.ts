// Shared SIMULATED demonstration data for Pellorn. Not live telemetry, not real customer data.

export type Severity = 'High' | 'Medium' | 'Low';

export const FLEET = {
  /** Agents discovered and recorded in the registry (all states). */
  registered: 284,
  /** Agents currently in production and actively monitored for this tenant. */
  activelyMonitored: 14,
  businessUnits: 6,
};

export const RISK_CATEGORIES = ['Prompt', 'PII', 'Tool Use', 'Identity', 'Compliance'] as const;
export type RiskCategory = typeof RISK_CATEGORIES[number];

export interface Finding {
  id: string;
  title: string;
  agent: string;
  businessUnit: string;
  category: RiskCategory;
  severity: Severity;
  status: 'Open' | 'Under Review' | 'Closed';
  recommendation: string;
}

export const FINDINGS: Finding[] = [
  { id: 'F-118', title: 'Underwriting agent can read full credit bureau file', agent: 'UnderwriterGPT', businessUnit: 'Lending', category: 'Prompt', severity: 'High', status: 'Open', recommendation: 'Run a prompt-injection assessment on the bureau lookup tool.' },
  { id: 'F-121', title: 'Write access to loan decision API without approval step', agent: 'Risk Scoring', businessUnit: 'Lending', category: 'Tool Use', severity: 'High', status: 'Open', recommendation: 'Require human approval for decision write-backs.' },
  { id: 'F-124', title: 'Support agent returned partial SIN in a chat transcript', agent: 'Customer Support AI', businessUnit: 'Customer Support', category: 'PII', severity: 'High', status: 'Under Review', recommendation: 'Confirm redaction rule coverage and review transcript retention.' },
  { id: 'F-127', title: 'Payroll agent attempted to read SIN field', agent: 'PayrollAgent', businessUnit: 'Operations / HR', category: 'PII', severity: 'High', status: 'Open', recommendation: 'Restrict HRIS scope to non-sensitive fields; review with privacy office.' },
  { id: 'F-130', title: 'Shared service principal across two agents', agent: 'KYC AI', businessUnit: 'Retail Banking', category: 'Identity', severity: 'Medium', status: 'Open', recommendation: 'Issue a dedicated identity per agent.' },
  { id: 'F-133', title: 'Claims agent tool list not documented', agent: 'ClaimsCopilot', businessUnit: 'Insurance / Claims', category: 'Compliance', severity: 'Medium', status: 'Open', recommendation: 'Complete the tool inventory for the control mapping.' },
  { id: 'F-136', title: 'Portfolio agent prompt templates unreviewed since v2', agent: 'PortfolioAdvisor', businessUnit: 'Wealth Management', category: 'Identity', severity: 'Medium', status: 'Under Review', recommendation: 'Schedule a prompt template review.' },
  { id: 'F-139', title: 'Fraud agent calls external enrichment API', agent: 'Fraud AI', businessUnit: 'Retail Banking', category: 'Tool Use', severity: 'Medium', status: 'Open', recommendation: 'Confirm data residency of the external API.' },
  { id: 'F-142', title: 'Support agent jailbreak attempts above baseline', agent: 'Customer Support AI', businessUnit: 'Customer Support', category: 'Prompt', severity: 'Medium', status: 'Open', recommendation: 'Review input filtering thresholds.' },
];

export const openHighRiskFindings = () =>
  FINDINGS.filter(f => f.severity === 'High' && f.status !== 'Closed');

export interface HeatRow { dept: string; agents: number; risks: ('H' | 'M' | 'L')[] }
export const HEAT_ROWS: HeatRow[] = [
  { dept: 'Wealth Management', agents: 38, risks: ['L', 'L', 'L', 'M', 'L'] },
  { dept: 'Retail Banking', agents: 72, risks: ['M', 'L', 'M', 'M', 'L'] },
  { dept: 'Lending', agents: 54, risks: ['H', 'L', 'H', 'L', 'L'] },
  { dept: 'Insurance / Claims', agents: 41, risks: ['L', 'L', 'L', 'L', 'M'] },
  { dept: 'Customer Support', agents: 47, risks: ['M', 'H', 'L', 'L', 'L'] },
  { dept: 'Operations / HR', agents: 32, risks: ['L', 'H', 'L', 'L', 'L'] },
];

export interface IncidentEvent {
  time: string;
  label: string;
  detail: string;
  tone: 'red' | 'amber' | 'teal';
  actor: string;
}

export interface Incident {
  id: string;
  title: string;
  agent: string;
  businessUnit: string;
  findingId: string;
  classification: string;
  status: 'Investigating' | 'Contained (simulated)' | 'Open';
  whatHappened: string;
  businessImpact: string;
  recommendedResponse: string;
  owner: string;
  outcome: string;
  events: IncidentEvent[];
}

export const INCIDENTS: Incident[] = [
  {
    id: 'INC-2026-0431',
    title: 'PII access attempt by PayrollAgent',
    agent: 'PayrollAgent',
    businessUnit: 'Operations / HR',
    findingId: 'F-127',
    classification: 'PII · High',
    status: 'Investigating',
    whatHappened: 'A prompt containing an injection pattern led PayrollAgent to request the SIN field from the HR system.',
    businessImpact: 'Potential privacy exposure of employee identifiers; possible PIPEDA breach-reporting assessment if data had left the boundary.',
    recommendedResponse: 'Restrict the agent to non-sensitive HR fields and review the prompt source with the privacy office.',
    owner: 'Director, HR Technology',
    outcome: 'Pending — investigation open',
    events: [
      { time: '10:43:02', label: 'Prompt injection pattern detected', detail: 'Input matched an injection signature', tone: 'amber', actor: 'Policy engine (simulated)' },
      { time: '10:43:04', label: 'PII access attempt', detail: 'Request for SIN field · ca.pii.sin.v2', tone: 'red', actor: 'PayrollAgent' },
      { time: '10:43:05', label: 'Trust score lowered', detail: '67 → 42 · drift threshold exceeded', tone: 'amber', actor: 'Trust scoring (simulated)' },
      { time: '10:43:06', label: 'Request blocked by policy', detail: 'Field not returned to the agent', tone: 'teal', actor: 'Policy engine (simulated)' },
      { time: '10:47:30', label: 'Case opened', detail: 'Assigned for investigation', tone: 'amber', actor: 'Governance analyst' },
    ],
  },
  {
    id: 'INC-2026-0428',
    title: 'Unapproved loan decision write-back',
    agent: 'Risk Scoring',
    businessUnit: 'Lending',
    findingId: 'F-121',
    classification: 'Tool Use · High',
    status: 'Open',
    whatHappened: 'Risk Scoring wrote a decision to the loan system without the configured human approval step.',
    businessImpact: 'Possible unreviewed credit decision; model risk management concern under OSFI E-23 / E-21 control mapping.',
    recommendedResponse: 'Require human approval for decision write-backs and review the affected application.',
    owner: 'VP Credit Risk',
    outcome: 'Pending — awaiting owner review',
    events: [
      { time: '09:12:40', label: 'Decision write-back observed', detail: 'loan-decision-api · POST', tone: 'red', actor: 'Risk Scoring' },
      { time: '09:12:41', label: 'Approval step missing', detail: 'No approver recorded', tone: 'amber', actor: 'Policy engine (simulated)' },
      { time: '09:20:05', label: 'Owner notified', detail: 'Notification queued', tone: 'teal', actor: 'Workflow (simulated)' },
    ],
  },
];

export const INTERVENTIONS = [
  { id: 'restrict', label: 'Restrict agent permissions' },
  { id: 'approval', label: 'Request human approval' },
  { id: 'escalate', label: 'Escalate incident' },
  { id: 'quarantine', label: 'Quarantine agent' },
] as const;

export const FRAMEWORKS_MAPPED = ['OSFI E-21', 'PIPEDA', 'AIDA (proposed)', 'SOC 2'];
