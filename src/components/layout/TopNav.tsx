import { Shield, Menu, Power, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';

interface TopNavProps {
  onMenuToggle: () => void;
}

export default function TopNav({ onMenuToggle }: TopNavProps) {
  const { user, signOut } = useAuth();

  return (
    <header className="h-14 border-b border-border bg-card flex items-center justify-between px-4 sticky top-0 z-50">
      <div className="flex items-center gap-3">
        <button onClick={onMenuToggle} className="lg:hidden text-text-secondary hover:text-foreground">
          <Menu className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-md border border-accent-teal/40 bg-accent-teal/10 flex items-center justify-center">
            <span className="text-sm font-semibold text-accent-teal leading-none">P</span>
          </div>
          <div className="hidden sm:block">
            <h1 className="text-base font-semibold tracking-tight text-foreground leading-none">Pellorn</h1>
            <p className="text-[11px] tracking-wide text-text-secondary mt-1 leading-none whitespace-nowrap">AI Governance &amp; Intelligence</p>
          </div>
        </div>
      </div>

      <div className="hidden 2xl:flex items-center gap-2">
        <span className="text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full border border-border text-text-secondary">
          Mapped to: OSFI E-23 · B-13 · B-10
        </span>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden xl:flex items-center gap-2 whitespace-nowrap">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-accent-amber">Prototype · Sample data</span>
        </div>

        <Button
          size="sm"
          disabled
          className="bg-muted text-muted-foreground border border-border hover:bg-muted disabled:opacity-60 disabled:cursor-not-allowed text-[11px] uppercase tracking-wider font-semibold h-7 px-3"
        >
          <Power className="w-3 h-3 mr-1" />
          Intervention workflow (simulated)
        </Button>

        {user ? (
          <>
            <span className="hidden md:inline text-[11px] uppercase tracking-wider text-text-secondary truncate max-w-[160px]">
              {user.email}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={signOut}
              className="border-border text-text-secondary hover:text-foreground h-7 text-xs"
            >
              <LogOut className="w-3 h-3 mr-1" /> Sign Out
            </Button>
          </>
        ) : (
          <Button disabled variant="outline" size="sm" className="border-border text-text-secondary h-7 text-xs">
            Design Partner Preview
          </Button>
        )}
      </div>
    </header>
  );
}
