import { FileText, Download, RefreshCw, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const threatBreakdown = [
  { month: 'Oct', 'Prompt Injection': 18, 'PII Leakage': 9, Jailbreak: 4, 'Tool Misuse': 3 },
  { month: 'Nov', 'Prompt Injection': 22, 'PII Leakage': 11, Jailbreak: 6, 'Tool Misuse': 2 },
  { month: 'Dec', 'Prompt Injection': 25, 'PII Leakage': 8, Jailbreak: 5, 'Tool Misuse': 4 },
  { month: 'Jan', 'Prompt Injection': 31, 'PII Leakage': 13, Jailbreak: 7, 'Tool Misuse': 5 },
  { month: 'Feb', 'Prompt Injection': 38, 'PII Leakage': 15, Jailbreak: 8, 'Tool Misuse': 3 },
  { month: 'Mar', 'Prompt Injection': 42, 'PII Leakage': 14, Jailbreak: 7, 'Tool Misuse': 4 },
];

const frameworks = [
  { name: 'OSFI E-23', sub: 'Model Risk Management', status: 'Review recommended', readiness: 72, detail: '4 sample gaps identified' },
  { name: 'OSFI B-13', sub: 'Technology & Cyber Risk', status: 'Gap identified (sample)', readiness: 58, detail: '5 sample gaps identified' },
  { name: 'OSFI B-10', sub: 'Third-Party Risk', status: 'Review recommended', readiness: 66, detail: '2 sample gaps identified' },
  { name: 'PIPEDA', sub: 'Privacy', status: 'Not assessed', readiness: 0, detail: 'Mapping not yet started' },
];

export default function BoardReport() {
  return (
    <div className="space-y-4">
      <div className="bg-card border border-border rounded-xl p-6">
        <div className="flex items-center justify-between mb-4 gap-3">
          <div className="flex items-center gap-3">
            <FileText className="w-6 h-6 text-accent-blue" />
            <div>
              <h2 className="text-lg font-bold text-foreground">Board Report Preview (sample)</h2>
              <p className="text-xs text-text-secondary">Simulated sample data · not a compliance or certification conclusion</p>
            </div>
          </div>
          <Button variant="outline" size="sm" disabled className="border-border text-foreground text-xs h-8">
            <Download className="w-3 h-3 mr-1" /> Export (concept)
          </Button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <MetricCard label="Agents inventoried (sample)" value="284" sub="6 business units" subColor="text-accent-blue" />
          <MetricCard label="Open governance gaps (sample)" value="12" sub="review recommended" subColor="text-accent-amber" />
          <MetricCard label="Evidence packs (sample)" value="18" sub="evidence readiness" subColor="text-accent-teal" />
          <MetricCard label="High-risk agents (sample)" value="7" sub="12 open cases" subColor="text-accent-red" />
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl p-5">
        <h3 className="text-sm font-bold text-foreground mb-1">Evidence Readiness by Framework (sample)</h3>
        <p className="text-[11px] text-text-secondary mb-4">Illustrative mapping only — not a compliance assessment.</p>
        <div className="space-y-4">
          {frameworks.map(f => (
            <div key={f.name} className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
              <div className="w-40 flex-shrink-0">
                <p className="text-xs font-semibold text-foreground">{f.name}</p>
                <p className="text-[11px] text-text-secondary">{f.sub}</p>
              </div>
              <span className={`text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full w-fit ${
                f.status === 'Not assessed' ? 'bg-border text-text-secondary' : 'bg-accent-amber/10 text-accent-amber'
              }`}>
                {f.status}
              </span>
              <div className="flex-1 h-2 bg-border rounded-full overflow-hidden">
                <div className="h-full bg-accent-teal/70 rounded-full" style={{ width: `${f.readiness}%` }} />
              </div>
              <div className="text-right flex-shrink-0">
                <span className="text-sm font-bold text-foreground">{f.readiness ? `${f.readiness}%` : '—'}</span>
                <p className="text-[11px] text-text-secondary">{f.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-card border border-border rounded-xl p-5">
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-accent-purple bg-accent-purple/10 px-2 py-0.5 rounded-full mb-3">
            <Sparkles className="w-3 h-3" /> Sample narrative
          </span>
          <p className="text-xs text-text-secondary leading-relaxed mb-4">
            In this sample scenario, Pellorn inventories <span className="text-foreground font-semibold">284 simulated agents</span> across six business units. <span className="text-foreground font-semibold">7 agents</span> carry elevated risk ratings and <span className="text-foreground font-semibold">12 governance gaps</span> are open, with <span className="text-foreground font-semibold">12 cases</span> under review.
          </p>
          <p className="text-xs text-text-secondary leading-relaxed mb-4">
            <span className="text-foreground font-semibold">18 evidence packs</span> are assembled for review. Framework mapping to OSFI E-23, B-13, B-10 and PIPEDA is illustrative and does not constitute a compliance assessment. Recommended actions are pending human approval.
          </p>
          <Button variant="outline" size="sm" disabled className="border-border text-text-secondary text-xs h-8">
            <RefreshCw className="w-3 h-3 mr-1" /> Regenerate (concept)
          </Button>
        </div>

        <div className="bg-card border border-border rounded-xl p-5">
          <h3 className="text-sm font-bold text-foreground mb-4">Simulated Scenario Events — Last 6 Months (sample)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={threatBreakdown}>
                <XAxis dataKey="month" tick={{ fontSize: 10, fill: 'hsl(207, 29%, 40%)' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: 'hsl(207, 29%, 40%)' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: 'hsl(210, 53%, 17%)', border: '1px solid hsl(207, 48%, 22%)', borderRadius: '8px', fontSize: '11px', color: 'hsl(210, 27%, 93%)' }} />
                <Legend wrapperStyle={{ fontSize: '10px' }} />
                <Bar dataKey="Prompt Injection" fill="hsl(0, 79%, 58%)" radius={[2, 2, 0, 0]} />
                <Bar dataKey="PII Leakage" fill="hsl(34, 82%, 54%)" radius={[2, 2, 0, 0]} />
                <Bar dataKey="Jailbreak" fill="hsl(211, 79%, 57%)" radius={[2, 2, 0, 0]} />
                <Bar dataKey="Tool Misuse" fill="hsl(246, 72%, 67%)" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ label, value, sub, subColor }: { label: string; value: string; sub: string; subColor: string }) {
  return (
    <div className="bg-surface-raised border border-border rounded-lg p-4">
      <p className="text-[11px] uppercase tracking-widest text-text-secondary mb-1">{label}</p>
      <p className="text-2xl font-bold text-foreground">{value}</p>
      <p className={`text-[11px] ${subColor} mt-1`}>{sub}</p>
    </div>
  );
}
