import { Scale, ShieldAlert, FileText, AlertTriangle, Users, ClipboardList } from 'lucide-react';

const gaps = [
  { label: 'Open governance gaps (sample)', value: '12', icon: Scale, tone: 'amber', desc: 'Control gaps identified against illustrative OSFI E-23 / B-13 / B-10 mapping.' },
  { label: 'High-risk agents (sample)', value: '7', icon: AlertTriangle, tone: 'red', desc: 'Review recommended — actions pending human approval.' },
  { label: 'Evidence packs (sample)', value: '18', icon: FileText, tone: 'teal', desc: 'Assembled for review; evidence readiness, not certification.' },
  { label: 'Open cases (sample)', value: '12', icon: ClipboardList, tone: 'blue', desc: 'Investigations tracked in Case Management.' },
];

const tone = (t: string) =>
  t === 'red' ? 'border-accent-red/40 text-accent-red'
  : t === 'amber' ? 'border-accent-amber/40 text-accent-amber'
  : t === 'teal' ? 'border-accent-teal/40 text-accent-teal'
  : 'border-accent-blue/40 text-accent-blue';

const byUnit = [
  { unit: 'Wealth Management', agents: 38, gaps: 1 },
  { unit: 'Retail Banking', agents: 72, gaps: 3 },
  { unit: 'Lending', agents: 54, gaps: 4 },
  { unit: 'Insurance / Claims', agents: 41, gaps: 2 },
  { unit: 'Customer Support', agents: 47, gaps: 1 },
  { unit: 'Operations / HR', agents: 32, gaps: 1 },
];

export default function ExecutiveExposure() {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-accent-blue" /> Executive Exposure (sample)
        </h2>
        <p className="text-xs text-text-secondary">Governance gaps and evidence readiness, in board-ready form. Simulated sample data — no financial estimates.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3">
        {gaps.map(e => {
          const Icon = e.icon;
          return (
            <div key={e.label} className={`bg-card border rounded-xl p-5 ${tone(e.tone)}`}>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] uppercase tracking-widest text-text-secondary font-semibold">{e.label}</span>
                <Icon className="w-4 h-4" />
              </div>
              <p className="text-3xl font-bold text-foreground tabular-nums leading-none">{e.value}</p>
              <p className="text-[11px] text-text-secondary mt-3 leading-relaxed">{e.desc}</p>
            </div>
          );
        })}
      </div>

      <div className="bg-card border border-border rounded-xl p-5">
        <div className="flex items-center gap-2 mb-4">
          <Users className="w-4 h-4 text-accent-teal" />
          <h3 className="text-sm font-bold text-foreground">Governance gaps by business unit (sample)</h3>
        </div>
        <div className="grid grid-cols-[1fr_80px_80px] gap-2 text-[11px] uppercase tracking-widest text-text-secondary pb-2 border-b border-border">
          <span>Business unit</span><span className="text-right">Agents</span><span className="text-right">Gaps</span>
        </div>
        {byUnit.map(r => (
          <div key={r.unit} className="grid grid-cols-[1fr_80px_80px] gap-2 py-2 border-b border-border/50 last:border-0 text-xs">
            <span className="text-foreground">{r.unit}</span>
            <span className="text-right tabular-nums text-text-secondary">{r.agents}</span>
            <span className="text-right tabular-nums text-accent-amber">{r.gaps}</span>
          </div>
        ))}
        <div className="grid grid-cols-[1fr_80px_80px] gap-2 pt-2 text-xs font-semibold">
          <span className="text-foreground">Total</span><span className="text-right tabular-nums">284</span><span className="text-right tabular-nums">12</span>
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl p-5">
        <h3 className="text-sm font-bold text-foreground mb-2">What this means for the Board (sample)</h3>
        <p className="text-xs text-text-secondary leading-relaxed">
          In this sample scenario, 12 governance gaps remain open across 284 simulated agents, with 7 agents flagged for review and 18 evidence packs assembled. Framework mapping is illustrative and does not constitute a compliance assessment. Recommended actions are pending human approval.
        </p>
      </div>
    </div>
  );
}
