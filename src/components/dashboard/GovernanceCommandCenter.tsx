import { useState } from 'react';
import {
  FINDINGS, HEAT_ROWS, RISK_CATEGORIES,
  type Finding,
} from '@/data/demoGovernance';
import {
  ShieldCheck, Users, Scale, AlertTriangle, Activity,
  Sparkles, TrendingUp, ArrowUpRight, Building2, ChevronRight,
  Settings, Info, Lock, KeyRound, Search, ShieldOff, FlaskConical, FileText,
} from 'lucide-react';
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
        <span className="text-[11px] font-mono text-text-secondary">Sample data · prepared for preview</span>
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

const timeline: Array<{ time: string; label: string; detail: string; tone: string; action?: 'investigate' | 'isolate' }> = [
  { time: '10:43:02', label: 'Prompt Injection Attempt', detail: 'PayrollAgent · payload pattern match', tone: 'amber', action: 'investigate' },
  { time: '10:43:04', label: 'PII Access Attempt', detail: 'Attempt to read SIN field · ca.pii.sin.v2', tone: 'red', action: 'isolate' },
  { time: '10:43:05', label: 'Risk Score Increased', detail: '42 → 67 · drift threshold exceeded', tone: 'amber' },
  { time: '10:43:06', label: 'Recommended action', detail: 'Suspend tool calls (simulated)', tone: 'red' },
  { time: '10:43:07', label: 'Simulated outcome', detail: 'Agent flagged for restriction, pending human approval', tone: 'red' },
  { time: '10:43:09', label: 'Simulated outcome', detail: 'Access blocked in this scenario', tone: 'teal' },
];
function IncidentTimeline() {
  return (
    <div className="bg-card border border-border rounded-xl p-5 h-full">
      <div className="flex items-start justify-between mb-4 gap-2">
        <div>
          <h3 className="text-sm font-bold text-foreground">Sample Incident Timeline — simulated scenario</h3>
          <p className="text-[11px] text-text-secondary uppercase tracking-widest">INC-2026-0431 · PayrollAgent</p>
        </div>
        <span className={`shrink-0 text-[10.5px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded border ${tonePill('amber')}`}>Simulated</span>
      </div>
      <ol className="relative ml-3 border-l border-border space-y-3">
        {timeline.map((t, i) => (
          <li key={i} className="pl-4 relative">
            <span className={`absolute -left-[7px] top-1.5 w-3 h-3 rounded-full ring-4 ${toneDot(t.tone)}`} />
            <div className="flex items-center gap-3 flex-wrap">
              <span className="font-mono text-[11px] text-text-secondary tabular-nums">{t.time}</span>
              <span className="text-xs text-foreground font-semibold">{t.label}</span>
              {t.action && (
                <button disabled title="Disabled in prototype" className="ml-auto inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded border border-border text-text-secondary opacity-60 cursor-not-allowed">
                  {t.action === 'investigate' ? <><Search className="w-3 h-3" /> Investigate</> : <><ShieldOff className="w-3 h-3" /> Isolate Agent</>}
                </button>
              )}
            </div>
            <p className="text-[11px] text-text-secondary mt-0.5">{t.detail}</p>
          </li>
        ))}
      </ol>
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
  {
    bu: 'Customer Support', count: 47, color: 'accent-blue',
    agents: ['Support Copilot', 'Chat Triage', 'Complaints AI'],
  },
  {
    bu: 'Operations / HR', count: 32, color: 'accent-teal',
    agents: ['PayrollAgent', 'HR Helpdesk', 'Onboarding AI'],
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
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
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
  return (
    <div className="bg-card border border-border rounded-xl p-5 h-full">
      <div className="flex items-center justify-between mb-3 gap-2 flex-wrap">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-accent-purple bg-accent-purple/10 border border-accent-purple/30 px-2 py-0.5 rounded-full">
          <Sparkles className="w-3 h-3" /> Executive Summary (sample)
        </span>
      </div>
      <p className="text-xs text-foreground/90 leading-relaxed">
        Sample summary: 284 agents inventoried across six business units. Seven agents carry elevated risk ratings in this scenario, including three simulated PII-access events. Identity and permission findings are summarized for review. Framework mapping shown for OSFI E-23, B-13 and B-10 is illustrative and does not constitute a compliance assessment.
      </p>
    </div>
  );
}

/* ---------------- LAYOUT ---------------- */
export default function GovernanceCommandCenter({ onNavigate }: { onNavigate?: (tab: string) => void }) {
  return (
    <div className="space-y-5">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-foreground tracking-tight">AI Governance Command Center</h2>
          <p className="text-xs text-text-secondary">Prototype preview of AI agent oversight — sample data.</p>
        </div>
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-accent-teal bg-accent-teal/10 border border-accent-teal/30 px-2 py-1 rounded-full">
          Sample tenant · Canada Central (illustrative)
        </span>
      </div>

      <div className="bg-accent-amber/10 border border-accent-amber/30 rounded-xl p-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <AlertTriangle className="w-4 h-4 text-accent-amber shrink-0" />
          <p className="text-xs text-foreground">Interactive prototype — all agents, metrics and incidents shown are simulated sample data.</p>
        </div>
        <Button size="sm" disabled variant="outline" className="text-xs h-7 border-border">Design Partner Preview</Button>
      </div>

      <div>
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
          <KpiCard label="Sample governance score" value="92/100" sub="illustrative" icon={ShieldCheck} accent="teal" />
          <KpiCard label="Agents inventoried (sample)" value="284" sub="6 business units" icon={Users} accent="blue" />
          <KpiCard label="Open governance gaps (sample)" value="12" icon={Scale} accent="amber" />
          <KpiCard label="Evidence readiness (sample)" value="18" sub="packs" icon={FileText} accent="teal" />
          <KpiCard label="High-risk agents (sample)" value="7" sub="review recommended" icon={AlertTriangle} accent="red" />
          <KpiCard label="Open cases (sample)" value="12" icon={Activity} accent="blue" />
        </div>
        <p className="text-[11px] text-text-secondary mt-2">Scores and ratings in this prototype are illustrative. Scoring methodology will be validated with design partners.</p>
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
        <CtaCard icon={Users} title="Agent Registry" desc="Inspect every agent's identity, ownership, permissions and risk rating." onClick={() => onNavigate?.('agent-registry')} />
        <CtaCard icon={TrendingUp} title="Executive Exposure" desc="Governance gaps and evidence readiness, in board-ready form (sample)." onClick={() => onNavigate?.('executive-exposure')} />
        <CtaCard icon={Building2} title="Scenario Preview (concept)" desc="Explore how the agent workforce could change over time." />
      </div>
    </div>
  );
}

function CtaCard({ icon: Icon, title, desc, onClick }: { icon: any; title: string; desc: string; onClick?: () => void }) {
  const content = (
    <>
      <div className="w-9 h-9 rounded-lg bg-accent-teal/10 border border-accent-teal/30 flex items-center justify-center shrink-0">
        <Icon className="w-4 h-4 text-accent-teal" />
      </div>
      <div className="flex-1">
        <div className="flex items-center justify-between">
          <p className="text-sm font-bold text-foreground">{title}</p>
          {onClick && <ArrowUpRight className="w-4 h-4 text-text-secondary group-hover:text-accent-teal transition-colors" />}
        </div>
        <p className="text-[11px] text-text-secondary mt-1 leading-relaxed">{desc}</p>
      </div>
    </>
  );
  if (!onClick) return <div className="bg-card border border-border rounded-xl p-4 flex items-start gap-3">{content}</div>;
  return (
    <button type="button" onClick={onClick} className="bg-card border border-border rounded-xl p-4 flex items-start gap-3 text-left hover:border-accent-teal/40 transition-colors group">
      {content}
    </button>
  );
}
