import { useState } from 'react';
import {
  FLEET, FINDINGS, HEAT_ROWS, RISK_CATEGORIES, INCIDENTS, INTERVENTIONS, openHighRiskFindings,
  type Incident, type Finding,
} from '@/data/demoGovernance';
import {
  ShieldCheck, Users, Scale, DollarSign, AlertTriangle, Activity,
  Sparkles, TrendingUp, ArrowUpRight, Building2, ChevronRight,
  Settings, Info, Lock, KeyRound, Search, ShieldOff, FlaskConical, X,
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger,
} from '@/components/ui/dialog';
import { Checkbox } from '@/components/ui/checkbox';
import { toast } from 'sonner';

/* ---------------- KPI HERO ---------------- */
function KpiCard({
  label, value, status, statusTone = 'teal', sub, icon: Icon, accent = 'teal', tooltip,
}: {
  label: string;
  value: string;
  status?: string;
  statusTone?: 'teal' | 'amber' | 'red' | 'blue';
  sub?: string;
  icon: any;
  accent?: 'teal' | 'amber' | 'red' | 'blue';
  tooltip?: string;
}) {
  const accentClass = {
    teal: 'text-accent-teal',
    amber: 'text-accent-amber',
    red: 'text-accent-red',
    blue: 'text-accent-blue',
  }[accent];
  const toneClass = {
    teal: 'bg-accent-teal/10 text-accent-teal border-accent-teal/30',
    amber: 'bg-accent-amber/10 text-accent-amber border-accent-amber/30',
    red: 'bg-accent-red/10 text-accent-red border-accent-red/30',
    blue: 'bg-accent-blue/10 text-accent-blue border-accent-blue/30',
  }[statusTone];
  const card = (
    <div className="bg-card border border-border rounded-xl p-4 relative overflow-hidden group hover:border-accent-teal/40 transition-colors h-full">
      <div className={`absolute -right-6 -top-6 w-24 h-24 rounded-full opacity-[0.06] ${accentClass.replace('text-', 'bg-')}`} />
      <div className="flex items-start justify-between mb-3">
        <span className="text-[11px] uppercase tracking-widest text-text-secondary font-semibold flex items-center gap-1">
          {label}
          {tooltip && <Info className="w-3 h-3 text-text-secondary/70 group-hover:text-accent-teal transition-colors" />}
        </span>
        <Icon className={`w-4 h-4 ${accentClass}`} />
      </div>
      <p className="text-3xl font-bold text-foreground tabular-nums leading-none">{value}</p>
      <div className="flex items-center justify-between mt-3">
        {status && (
          <span className={`text-[10.5px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded border ${toneClass}`}>
            {status}
          </span>
        )}
        {sub && <span className="text-[11px] text-text-secondary font-mono ml-auto">{sub}</span>}
      </div>
    </div>
  );
  if (!tooltip) return card;
  return (
    <Tooltip delayDuration={150}>
      <TooltipTrigger asChild>
        <div className="cursor-help">{card}</div>
      </TooltipTrigger>
      <TooltipContent side="bottom" className="max-w-xs bg-surface-raised border-border text-foreground text-[11px] leading-relaxed">
        {tooltip}
      </TooltipContent>
    </Tooltip>
  );
}


/* ---------------- SIMULATED LABEL ---------------- */
function SimTag({ children = 'Simulated' }: { children?: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold uppercase tracking-wider text-accent-amber bg-accent-amber/10 border border-accent-amber/30 px-1.5 py-0.5 rounded">
      <FlaskConical className="w-3 h-3" /> {children}
    </span>
  );
}

/* ---------------- RISK HEAT MAP ---------------- */
const cellTone = (r: string) =>
  r === 'H' ? 'bg-accent-red/30 text-accent-red border-accent-red/40'
  : r === 'M' ? 'bg-accent-amber/25 text-accent-amber border-accent-amber/40'
  : 'bg-accent-teal/15 text-accent-teal border-accent-teal/30';
const sevLabel = (r: string) => (r === 'H' ? 'High' : r === 'M' ? 'Medium' : 'Low');

function ScannerRulesDialog() {
  const [sin, setSin] = useState(true);
  const [pci, setPci] = useState(true);
  const [code, setCode] = useState(false);
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          aria-label="Sensitive data scanning rules"
          className="inline-flex items-center justify-center w-6 h-6 rounded-md border border-border hover:border-accent-teal/60 hover:text-accent-teal text-text-secondary transition-colors"
        >
          <Settings className="w-3.5 h-3.5" />
        </button>
      </DialogTrigger>
      <DialogContent className="max-w-md bg-card border-border">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-foreground">
            <Search className="w-4 h-4 text-accent-teal" /> Sensitive Data Scanning Rules
          </DialogTitle>
          <DialogDescription className="text-text-secondary text-xs">
            Demonstration settings: choose which patterns the scanner would flag. Changes are not saved.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-2 mt-2">
          <ScanRow label="Social Insurance Numbers (SIN)" sub="ca.pii.sin.v2 · 9-digit Luhn" checked={sin} onChange={setSin} />
          <ScanRow label="PCI-DSS (Credit Cards)" sub="Visa / MC / Amex · BIN-verified" checked={pci} onChange={setPci} />
          <ScanRow label="Internal Source Code / Proprietary Repos" sub="Regex + entropy · flags stack traces & keys" checked={code} onChange={setCode} />
        </div>
        <div className="mt-3 rounded-lg border border-accent-teal/30 bg-accent-teal/10 p-3 space-y-1.5">
          <p className="text-[11px] uppercase tracking-widest text-accent-teal font-semibold">Intended Configuration</p>
          <div className="flex items-center gap-2 text-[11px] text-foreground">
            <Lock className="w-3 h-3 text-accent-teal" /> TLS 1.3 in transit <span className="text-text-secondary">— proposed architecture, not verified</span>
          </div>
          <div className="flex items-center gap-2 text-[11px] text-foreground">
            <KeyRound className="w-3 h-3 text-accent-teal" /> AES-256 at rest <span className="text-text-secondary">— planned Canada Central key isolation</span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function ScanRow({ label, sub, checked, onChange }: { label: string; sub: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex items-start gap-3 bg-surface-raised border border-border rounded-lg p-2.5 cursor-pointer hover:border-accent-teal/40 transition-colors">
      <Checkbox checked={checked} onCheckedChange={(v) => onChange(!!v)} className="mt-0.5" />
      <div>
        <p className="text-xs font-semibold text-foreground">{label}</p>
        <p className="text-[11px] text-text-secondary">{sub}</p>
      </div>
    </label>
  );
}

type HeatSel = { dept?: string; cat?: string };

function RiskHeatMap() {
  const [sel, setSel] = useState<HeatSel>({ dept: 'Lending', cat: 'Tool Use' });
  const matches: Finding[] = FINDINGS.filter(f =>
    (!sel.dept || f.businessUnit === sel.dept) && (!sel.cat || f.category === sel.cat));
  const row = HEAT_ROWS.find(r => r.dept === sel.dept);
  const catIdx = sel.cat ? RISK_CATEGORIES.indexOf(sel.cat as any) : -1;
  const cell = row && catIdx >= 0 ? row.risks[catIdx] : undefined;
  const agents = Array.from(new Set(matches.map(f => f.agent)));
  const isSel = (d?: string, c?: string) => sel.dept === d && sel.cat === c;

  return (
    <div className="bg-card border border-border rounded-xl p-5 h-full">
      <div className="flex items-center justify-between mb-3 gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <h3 className="text-sm font-bold text-foreground">AI Risk Heat Map</h3>
          <ScannerRulesDialog />
        </div>
        <SimTag>Simulated data</SimTag>
      </div>
      <p className="text-[11px] text-text-secondary mb-3">Select a business unit, a category, or a cell to see the findings behind it.</p>
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr>
              <th className="text-left text-[11px] uppercase tracking-wider text-text-secondary pb-1.5 font-semibold">Business Unit</th>
              <th className="text-left text-[11px] uppercase tracking-wider text-text-secondary pb-1.5 font-semibold">Agents</th>
              {RISK_CATEGORIES.map(c => (
                <th key={c} className="pb-1.5">
                  <button
                    onClick={() => setSel({ cat: c })}
                    aria-pressed={isSel(undefined, c)}
                    className={`w-full text-center text-[11px] uppercase tracking-wider font-semibold rounded px-1 py-0.5 hover:text-foreground ${isSel(undefined, c) ? 'text-foreground bg-surface-raised' : 'text-text-secondary'}`}
                  >{c}</button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {HEAT_ROWS.map(r => (
              <tr key={r.dept} className="border-t border-border/60">
                <td className="py-1">
                  <button
                    onClick={() => setSel({ dept: r.dept })}
                    aria-pressed={isSel(r.dept, undefined)}
                    className={`text-left text-xs rounded px-1 -mx-1 hover:text-accent-teal ${isSel(r.dept, undefined) ? 'text-accent-teal font-semibold' : 'text-foreground'}`}
                  >{r.dept}</button>
                </td>
                <td className="py-1 font-mono text-text-secondary">{r.agents}</td>
                {r.risks.map((c, i) => (
                  <td key={i} className="py-1 px-1">
                    <button
                      onClick={() => setSel({ dept: r.dept, cat: RISK_CATEGORIES[i] })}
                      aria-label={`${r.dept}, ${RISK_CATEGORIES[i]}: ${sevLabel(c)} risk`}
                      aria-pressed={isSel(r.dept, RISK_CATEGORIES[i])}
                      className={`w-full h-6 rounded border flex items-center justify-center text-[11px] font-bold font-mono transition-shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-teal ${cellTone(c)} ${isSel(r.dept, RISK_CATEGORIES[i]) ? 'ring-2 ring-foreground/70' : ''}`}
                    >{c}</button>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 rounded-lg border border-border bg-surface-raised p-3" aria-live="polite">
        <div className="flex items-center justify-between gap-2 flex-wrap mb-2">
          <p className="text-xs font-semibold text-foreground">
            {[sel.dept, sel.cat].filter(Boolean).join(' · ') || 'All'}
            {cell && <span className={`ml-2 text-[10.5px] px-1.5 py-0.5 rounded border ${cellTone(cell)}`}>{sevLabel(cell)} severity</span>}
          </p>
          <span className="text-[11px] text-text-secondary">{matches.length} finding{matches.length === 1 ? '' : 's'} · {agents.length} agent{agents.length === 1 ? '' : 's'}</span>
        </div>
        {matches.length === 0 ? (
          <p className="text-[11px] text-text-secondary">No open findings recorded for this selection. Recommended: keep the scheduled periodic assessment.</p>
        ) : (
          <ul className="space-y-2">
            {matches.map(f => (
              <li key={f.id} className="text-[11px] border-l-2 border-border pl-2">
                <p className="text-foreground"><span className="font-mono text-text-secondary">{f.id}</span> · {f.title}</p>
                <p className="text-text-secondary">{f.agent} · {f.businessUnit} · {f.category} · {f.severity} · {f.status}</p>
                <p className="text-accent-teal">Next step: {f.recommendation}</p>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="flex items-center gap-4 mt-3 pt-2.5 border-t border-border">
        <span className="text-[11px] uppercase tracking-widest text-text-secondary">Legend</span>
        <span className="flex items-center gap-1.5 text-[11px] text-text-secondary"><span className="w-3 h-3 rounded bg-accent-teal/30 border border-accent-teal/40" /> Low</span>
        <span className="flex items-center gap-1.5 text-[11px] text-text-secondary"><span className="w-3 h-3 rounded bg-accent-amber/30 border border-accent-amber/40" /> Medium</span>
        <span className="flex items-center gap-1.5 text-[11px] text-text-secondary"><span className="w-3 h-3 rounded bg-accent-red/30 border border-accent-red/40" /> High</span>
      </div>
    </div>
  );
}

/* ---------------- INTERVENTION CENTRE / TIMELINE ---------------- */
function tonePill(t: string) {
  return t === 'red' ? 'bg-accent-red/15 text-accent-red border-accent-red/40'
    : t === 'amber' ? 'bg-accent-amber/15 text-accent-amber border-accent-amber/40'
    : 'bg-accent-teal/15 text-accent-teal border-accent-teal/40';
}
function toneDot(t: string) {
  return t === 'red' ? 'bg-accent-red ring-accent-red/30'
    : t === 'amber' ? 'bg-accent-amber ring-accent-amber/30'
    : 'bg-accent-teal ring-accent-teal/30';
}

function IncidentDialog({ incident }: { incident: Incident }) {
  const [actions, setActions] = useState<{ time: string; label: string }[]>([]);
  const run = (label: string) => {
    const time = new Date().toLocaleTimeString('en-CA', { hour12: false });
    setActions(a => [...a, { time, label }]);
    toast(`Simulated: ${label}`, { description: `${incident.agent} · ${incident.id} · no real system was changed` });
  };
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider px-2 py-1 rounded border border-accent-amber/50 bg-accent-amber/10 text-accent-amber hover:bg-accent-amber/20 transition-colors">
          <Search className="w-3 h-3" /> Open incident
        </button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl bg-card border-border max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-foreground flex items-center gap-2 flex-wrap">
            {incident.id} · {incident.title} <SimTag>Demonstration</SimTag>
          </DialogTitle>
          <DialogDescription className="text-text-secondary text-xs">
            Simulated incident record. Actions below are demonstrations and do not change any real agent or system.
          </DialogDescription>
        </DialogHeader>
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <Field k="Agent involved" v={`${incident.agent} · ${incident.businessUnit}`} />
          <Field k="Identified risk" v={`${incident.classification} · finding ${incident.findingId}`} />
          <Field k="Investigation status" v={incident.status} />
          <Field k="Responsible party" v={incident.owner} />
          <Field k="What happened" v={incident.whatHappened} wide />
          <Field k="Potential business impact (estimate)" v={incident.businessImpact} wide />
          <Field k="Recommended response" v={incident.recommendedResponse} wide />
          <Field k="Investigation outcome" v={incident.outcome} wide />
        </dl>
        <div>
          <p className="text-[11px] uppercase tracking-widest text-text-secondary font-semibold mb-2">Event history</p>
          <ol className="relative ml-2 border-l border-border space-y-2.5">
            {[...incident.events, ...actions.map(a => ({ time: a.time, label: `Simulated action: ${a.label}`, detail: 'Demonstration only — not executed on a real system', tone: 'amber' as const, actor: 'You (demo session)' }))].map((e, i) => (
              <li key={i} className="pl-4 relative">
                <span className={`absolute -left-[6px] top-1.5 w-2.5 h-2.5 rounded-full ring-4 ${toneDot(e.tone)}`} />
                <p className="text-xs text-foreground"><span className="font-mono text-text-secondary mr-2">{e.time}</span>{e.label}</p>
                <p className="text-[11px] text-text-secondary">{e.detail} · {e.actor}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="rounded-lg border border-accent-amber/30 bg-accent-amber/5 p-3">
          <p className="text-[11px] uppercase tracking-widest text-accent-amber font-semibold mb-2">Intervention options · simulated</p>
          <div className="flex flex-wrap gap-2">
            {INTERVENTIONS.map(a => (
              <Button key={a.id} size="sm" variant="outline" className="h-7 text-xs border-border" onClick={() => run(a.label)}>
                {a.id === 'quarantine' ? <ShieldOff className="w-3 h-3 mr-1" /> : null}{a.label}
              </Button>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function Field({ k, v, wide }: { k: string; v: string; wide?: boolean }) {
  return (
    <div className={wide ? 'sm:col-span-2' : ''}>
      <dt className="text-[11px] uppercase tracking-wider text-text-secondary font-semibold">{k}</dt>
      <dd className="text-foreground mt-0.5 leading-relaxed">{v}</dd>
    </div>
  );
}

function IncidentTimeline() {
  return (
    <div className="bg-card border border-border rounded-xl p-5 h-full">
      <div className="flex items-start justify-between mb-4 gap-2">
        <div>
          <h3 className="text-sm font-bold text-foreground">Intervention Centre</h3>
          <p className="text-[11px] text-text-secondary">Open incidents and their recorded history</p>
        </div>
        <SimTag />
      </div>
      <div className="space-y-4">
        {INCIDENTS.map(inc => (
          <div key={inc.id} className="border border-border rounded-lg p-3 bg-surface-raised">
            <div className="flex items-start justify-between gap-2 mb-2">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-foreground">{inc.title}</p>
                <p className="text-[11px] text-text-secondary font-mono">{inc.id} · {inc.agent}</p>
              </div>
              <span className={`shrink-0 text-[10.5px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded border ${tonePill('amber')}`}>{inc.status}</span>
            </div>
            <ol className="relative ml-2 border-l border-border space-y-1.5 mb-3">
              {inc.events.slice(0, 3).map((e, i) => (
                <li key={i} className="pl-3 relative">
                  <span className={`absolute -left-[5px] top-1.5 w-2 h-2 rounded-full ${toneDot(e.tone)}`} />
                  <p className="text-[11px] text-foreground"><span className="font-mono text-text-secondary mr-1.5">{e.time}</span>{e.label}</p>
                </li>
              ))}
            </ol>
            <IncidentDialog incident={inc} />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- ORG CHART ---------------- */
const orgUnits = [
  {
    bu: 'Retail Banking', count: 72, color: 'accent-blue',
    agents: ['Customer Support AI', 'Fraud AI', 'KYC AI', 'Lending AI'],
  },
  {
    bu: 'Wealth Management', count: 38, color: 'accent-teal',
    agents: ['Portfolio Advisor', 'Tax Optimizer', 'Client Reporting'],
  },
  {
    bu: 'Lending', count: 54, color: 'accent-amber',
    agents: ['UnderwriterGPT', 'Risk Scoring', 'Doc Verification', 'Collections'],
  },
  {
    bu: 'Insurance', count: 41, color: 'accent-purple',
    agents: ['ClaimsCopilot', 'Underwriting AI', 'Fraud Detection'],
  },
];

function OrgChart() {
  return (
    <div className="bg-card border border-border rounded-xl p-5">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-sm font-bold text-foreground">Corporate AI Workforce</h3>
          <p className="text-[11px] text-text-secondary uppercase tracking-widest">Autonomous Agents Reporting Structure</p>
        </div>
      </div>
      <div className="flex flex-col items-center mb-4">
        <div className="bg-surface-raised border border-accent-teal/40 px-4 py-2 rounded-lg shadow-[0_0_24px_-8px_hsl(var(--accent-teal)/0.6)]">
          <p className="text-[10.5px] uppercase tracking-widest text-accent-teal">Office of the CIO / CRO</p>
          <p className="text-xs font-bold text-foreground text-center">AI Governance Authority</p>
        </div>
        <div className="w-px h-5 bg-border" />
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {orgUnits.map(u => (
          <div key={u.bu} className="bg-surface-raised border border-border rounded-lg p-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] uppercase tracking-wider text-text-secondary font-semibold">{u.bu}</span>
              <span className="text-[11px] font-mono text-foreground">{u.count}</span>
            </div>
            <ul className="space-y-1">
              {u.agents.map(a => (
                <li key={a} className="flex items-center gap-1.5 text-[11px] text-text-secondary">
                  <ChevronRight className="w-3 h-3 text-accent-teal" /> {a}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- NARRATIVE ---------------- */
function NarrativeEngine() {
  const high = openHighRiskFindings();
  const sections = [
    { title: 'What Happened', tag: 'Simulated findings', body: `In the demonstration period, ${INCIDENTS.length} incidents were recorded: ${INCIDENTS.map(i => `${i.title} (${i.id})`).join('; ')}.` },
    { title: 'Business Impact', tag: 'Estimated exposure', body: 'Potential privacy exposure of employee identifiers and one unreviewed credit decision. No confirmed data loss or financial loss is recorded; impact is an estimate.' },
    { title: 'Actions Taken', tag: 'Recorded actions', body: 'One request was blocked by policy (simulated) and both incidents were assigned to owners. No quarantine or permission change has been recorded.' },
    { title: 'Outstanding Risks', tag: 'Recommended actions', body: `${high.length} high-risk findings remain open, including ${high.slice(0, 2).map(f => f.id).join(' and ')}. Recommended: add a human approval step for decision write-backs and narrow HR data scopes.` },
  ];
  return (
    <div className="bg-card border border-border rounded-xl p-5 h-full">
      <div className="flex items-center justify-between mb-1 gap-2 flex-wrap">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-accent-purple bg-accent-purple/10 border border-accent-purple/30 px-2 py-0.5 rounded-full">
          <Sparkles className="w-3 h-3" /> Executive Narrative Engine
        </span>
        <SimTag />
      </div>
      <p className="text-[11px] text-text-secondary mb-3">Summary drawn only from the records on this page. Template text — not AI-verified conclusions.</p>
      <div className="space-y-3">
        {sections.map(s => (
          <section key={s.title} className="border-l-2 border-accent-teal/40 pl-3">
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-xs font-bold text-foreground">{s.title}</h4>
              <span className="text-[10.5px] uppercase tracking-wider text-text-secondary">{s.tag}</span>
            </div>
            <p className="text-xs text-foreground/85 leading-relaxed mt-1">{s.body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}

/* ---------------- LAYOUT ---------------- */
export default function GovernanceCommandCenter() {
  const { user } = useAuth();
  const highOpen = openHighRiskFindings().length;
  return (
    <div className="space-y-5">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-foreground tracking-tight">AI Governance Command Center</h2>
          <p className="text-xs text-text-secondary">Discover → Assess → Control → Evidence, across your AI agents</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-mono text-text-secondary uppercase tracking-wider">Region: CA-Central (planned)</span>
          <SimTag>Simulated data</SimTag>
        </div>
      </div>

      {!user && (
        <div className="bg-accent-amber/10 border border-accent-amber/30 rounded-xl p-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-4 h-4 text-accent-amber shrink-0" />
            <p className="text-xs text-foreground">Sign in to bind governance actions to your account & industry profile.</p>
          </div>
          <Button asChild size="sm" className="bg-accent-teal hover:bg-accent-teal-lt text-foreground text-xs h-7">
            <Link to="/auth">Sign In</Link>
          </Button>
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
        <KpiCard label="Governance Score" value="92/100" status="Simulated" statusTone="blue" sub="Weighted index" icon={ShieldCheck} accent="teal"
          tooltip="Illustrative composite of the Trust Score inputs (behaviour, identity, control mapping, prompt safety, data handling). Scope: all registered agents. Source: simulated data." />
        <KpiCard label="Registered Agents" value={String(FLEET.registered)} status={`${FLEET.businessUnits} BUs`} statusTone="blue" sub={`${FLEET.activelyMonitored} actively monitored`} icon={Users} accent="blue"
          tooltip={`Agents discovered and recorded in the registry, in any state. ${FLEET.activelyMonitored} of them are in production and actively monitored for this tenant (shown in the sidebar). Source: simulated data.`} />
        <KpiCard label="Est. Regulatory Exposure" value="$3.4M" status="Estimate" statusTone="amber" sub="if unmitigated" icon={Scale} accent="amber"
          tooltip="Illustrative estimate of potential penalties if open findings were left unmitigated. Not a legal assessment. Scope: open findings. Source: simulated data." />
        <KpiCard label="Open High-Risk Findings" value={String(highOpen)} status="Open" statusTone="red" sub={`of ${FINDINGS.length} findings`} icon={AlertTriangle} accent="red"
          tooltip="Findings rated High severity that are Open or Under Review. Scope: all registered agents. Source: simulated data — see the heat map for details." />
        <KpiCard label="Agents with Findings" value={String(new Set(FINDINGS.map(f => f.agent)).size)} status="Review" statusTone="amber" sub="any severity" icon={Activity} accent="amber"
          tooltip="Distinct agents that have at least one open or in-review finding. Source: simulated data." />
        <KpiCard label="Open Incidents" value={String(INCIDENTS.length)} status="Investigate" statusTone="red" sub="Intervention Centre" icon={Search} accent="red"
          tooltip="Incidents not yet closed. Open one in the Intervention Centre to see its history. Source: simulated data." />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2"><RiskHeatMap /></div>
        <NarrativeEngine />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2"><OrgChart /></div>
        <IncidentTimeline />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <CtaCard icon={Users} title="Agent Registry" desc="Discover: every agent, its owner, identity, tools and findings." />
        <CtaCard icon={TrendingUp} title="Executive Exposure" desc="Assess: illustrative regulatory, privacy and operational exposure." />
        <CtaCard icon={Building2} title="Digital Twin Mode" desc="Simulate the AI workforce 30 / 90 / 365 days forward." />
      </div>
    </div>
  );
}

function CtaCard({ icon: Icon, title, desc }: { icon: any; title: string; desc: string }) {
  return (
    <div className="bg-card border border-border rounded-xl p-4 flex items-start gap-3 hover:border-accent-teal/40 transition-colors group ">
      <div className="w-9 h-9 rounded-lg bg-accent-teal/10 border border-accent-teal/30 flex items-center justify-center shrink-0">
        <Icon className="w-4 h-4 text-accent-teal" />
      </div>
      <div className="flex-1">
        <div className="flex items-center justify-between">
          <p className="text-sm font-bold text-foreground">{title}</p>
          <ArrowUpRight className="w-4 h-4 text-text-secondary group-hover:text-accent-teal transition-colors" />
        </div>
        <p className="text-[11px] text-text-secondary mt-1 leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}
