import { Lock, ShieldCheck } from 'lucide-react';
import type { ProfessionalAccessState } from '../types/psychometrics.ts';

export type ActiveRoute =
  | 'self_knowledge'
  | 'professional'
  | 'catalog'
  | 'history'
  | 'integration';

interface TopNavProps {
  activeRoute: ActiveRoute;
  onNavigate: (route: ActiveRoute) => void;
  professionalAccess: ProfessionalAccessState;
  onOpenProfessionalGate: () => void;
}

export function TopNav({
  activeRoute,
  onNavigate,
  professionalAccess,
  onOpenProfessionalGate,
}: TopNavProps) {
  const navItems: Array<{ id: ActiveRoute; label: string }> = [
    { id: 'self_knowledge', label: 'Autoconhecimento' },
    { id: 'professional', label: 'Profissional' },
    { id: 'catalog', label: 'Catálogo' },
    { id: 'history', label: 'Histórico' },
    { id: 'integration', label: 'Integração' },
  ];

  return (
    <header className="no-print sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm dark:border-white/10 dark:bg-[#0B0D10]/95">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('self_knowledge')}
          className="flex shrink-0 items-center gap-2.5 text-left focus:outline-none"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded bg-[#F97316] font-display text-xs font-extrabold tracking-tight text-white">
            CB
          </span>
          <span className="font-display text-sm font-bold tracking-tight whitespace-nowrap text-slate-900 dark:text-slate-100">
            COMET <span className="text-[#F97316]">BÔNUS</span>
          </span>
        </button>

        {/* Zone 2: Primary Navigation (5 concise single-line links) */}
        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-6 md:flex"
        >
          {navItems.map((item) => {
            const isActive = activeRoute === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative py-5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'text-slate-950 dark:text-white'
                    : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute inset-x-0 bottom-0 h-0.5 bg-[#F97316]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex shrink-0 items-center">
          <button
            type="button"
            onClick={onOpenProfessionalGate}
            className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
              professionalAccess.unlocked
                ? 'border border-emerald-500/40 bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/15 dark:text-emerald-400'
                : 'bg-[#F97316] text-white hover:bg-[#EA580C]'
            }`}
          >
            {professionalAccess.unlocked ? (
              <>
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>Modo Profissional Ativo</span>
              </>
            ) : (
              <>
                <Lock className="h-3.5 w-3.5" />
                <span>Acesso Profissional</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Compact mobile nav bar below 768px */}
      <div className="flex items-center gap-4 overflow-x-auto border-t border-slate-100 px-4 py-2 md:hidden dark:border-white/5">
        {navItems.map((item) => {
          const isActive = activeRoute === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`text-xs font-medium whitespace-nowrap shrink-0 ${
                isActive
                  ? 'text-[#EA580C] dark:text-[#F97316]'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </header>
  );
}
