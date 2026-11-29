import { Moon, Sun } from 'lucide-react';
import type { ActiveRoute } from './TopNav.tsx';

interface WorkspaceToolbarProps {
  activeRoute: ActiveRoute;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  sessionCount: number;
  activeInstrumentCount: number;
  totalCatalogCount: number;
}

const ROUTE_CONTEXT: Record<ActiveRoute, { libraryLabel: string; description: string }> = {
  self_knowledge: {
    libraryLabel: 'Biblioteca A · Autoconhecimento Psicográfico',
    description: 'Público geral · Identidade, forças pessoais, motivação, cognição, bem-estar e conexões',
  },
  professional: {
    libraryLabel: 'Biblioteca B · COMET BÔNUS — Aplicação Profissional',
    description: 'Uso restrito e especializado · Triagem quantitativa com critérios de encaminhamento e não diagnóstico',
  },
  catalog: {
    libraryLabel: 'Dossiê Técnico, Licenças e Validação PT-BR',
    description: 'Transparência psicométrica integral das duas bibliotecas',
  },
  history: {
    libraryLabel: 'Histórico de Avaliações e Relatórios 16:9',
    description: 'Sessões salvas para reabertura e exportação individual em PDF',
  },
  integration: {
    libraryLabel: 'Arquitetura Modular · Integração Assessment COMET',
    description: 'Contrato de IDs únicos, separação de escopo e compatibilidade sem duplicação dos 20 testes principais',
  },
};

export function WorkspaceToolbar({
  activeRoute,
  theme,
  onToggleTheme,
  sessionCount,
  activeInstrumentCount,
  totalCatalogCount,
}: WorkspaceToolbarProps) {
  const ctx = ROUTE_CONTEXT[activeRoute];

  return (
    <div className="no-print border-b border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-[#14171D]">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-xs">
          <span
            className={`font-semibold ${
              activeRoute === 'professional'
                ? 'text-amber-600 dark:text-amber-400'
                : 'text-[#EA580C] dark:text-[#F97316]'
            }`}
          >
            {ctx.libraryLabel}
          </span>
          <span className="hidden text-slate-400 sm:inline dark:text-slate-600">·</span>
          <span className="text-slate-600 dark:text-slate-400">{ctx.description}</span>
        </div>

        <div className="flex items-center gap-5 text-xs text-slate-500 dark:text-slate-400">
          <span className="hidden font-mono sm:inline">
            {activeInstrumentCount}/{totalCatalogCount} ativos · {sessionCount} registros
          </span>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Alternar para modo claro' : 'Alternar para modo escuro'}
            className="inline-flex items-center gap-1.5 rounded border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:text-slate-900 dark:border-white/10 dark:bg-[#1D222B] dark:text-slate-200 dark:hover:border-white/20"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-3.5 w-3.5 text-[#F97316]" />
                <span>Claro</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-slate-600" />
                <span>Escuro</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
