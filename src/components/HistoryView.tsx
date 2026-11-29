import { useMemo, useState } from 'react';
import { Download, Eye, RotateCcw, Search, Trash2 } from 'lucide-react';
import type {
  AssessmentSessionRecord,
  InstrumentCatalogEntry,
} from '../types/psychometrics.ts';
import {
  CARLOS_AVATAR_IMAGE,
  CARLOS_AVATAR_NAME,
  CARLOS_AVATAR_ROLE,
} from '../data/carlosDemoSeed.ts';
import { exportSessionToPdf16x9 } from '../utils/pdfExport.ts';

interface HistoryViewProps {
  sessions: AssessmentSessionRecord[];
  instruments: InstrumentCatalogEntry[];
  onOpenReport: (session: AssessmentSessionRecord) => void;
  onDeleteSession: (sessionId: string) => Promise<void>;
  onRestoreCarlosDemo: () => Promise<void>;
}

export function HistoryView({
  sessions,
  instruments,
  onOpenReport,
  onDeleteSession,
  onRestoreCarlosDemo,
}: HistoryViewProps) {
  const [query, setQuery] = useState('');
  const [filterScope, setFilterScope] = useState<'all' | 'carlos' | 'self_knowledge' | 'professional'>('all');
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [restoring, setRestoring] = useState(false);

  const instrumentMap = useMemo(
    () => new Map(instruments.map((i) => [i.id, i])),
    [instruments]
  );

  const carlosSessions = useMemo(
    () => sessions.filter((s) => s.respondentName === CARLOS_AVATAR_NAME),
    [sessions]
  );

  const activeInstrumentCount = useMemo(
    () => instruments.filter((i) => Boolean(i.activeConfig)).length,
    [instruments]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sessions.filter((s) => {
      if (filterScope === 'carlos' && s.respondentName !== CARLOS_AVATAR_NAME) return false;
      if (filterScope === 'self_knowledge' && s.library !== 'self_knowledge') return false;
      if (filterScope === 'professional' && s.library !== 'professional') return false;
      if (q) {
        const hay = `${s.respondentName} ${s.instrumentCode} ${s.instrumentTitle} ${s.report.headlineResult}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [sessions, filterScope, query]);

  return (
    <div className="space-y-6">
      {/* Avatar Demonstrativo: Carlos Algusto Silva */}
      <section className="rounded-lg border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-[#14171D]">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            <img
              src={CARLOS_AVATAR_IMAGE}
              alt={CARLOS_AVATAR_NAME}
              className="h-16 w-16 shrink-0 rounded-lg border border-slate-200 object-cover dark:border-white/15"
            />
            <div className="space-y-1">
              <div className="text-xs font-semibold tracking-wide text-[#EA580C] uppercase dark:text-[#F97316]">
                Avatar de Demonstração Completo
              </div>
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                {CARLOS_AVATAR_NAME}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {CARLOS_AVATAR_ROLE} ·{' '}
                <span className="font-mono font-semibold text-slate-700 dark:text-slate-200">
                  {carlosSessions.length}/{activeInstrumentCount} relatórios respondidos
                </span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setFilterScope(filterScope === 'carlos' ? 'all' : 'carlos')}
              className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors ${
                filterScope === 'carlos'
                  ? 'bg-[#F97316] text-white'
                  : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-[#F97316] dark:border-white/10 dark:bg-[#0B0D10] dark:text-slate-200'
              }`}
            >
              {filterScope === 'carlos'
                ? 'Mostrando apenas Carlos Algusto Silva'
                : `Filtrar testes de Carlos (${carlosSessions.length})`}
            </button>

            {carlosSessions.length < activeInstrumentCount && (
              <button
                type="button"
                disabled={restoring}
                onClick={async () => {
                  setRestoring(true);
                  try {
                    await onRestoreCarlosDemo();
                  } finally {
                    setRestoring(false);
                  }
                }}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-60 dark:border-white/10 dark:text-slate-200 dark:hover:bg-white/5"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>{restoring ? 'Restaurando...' : 'Restaurar todos os exemplos'}</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Filter & Search */}
      <section className="flex flex-col gap-4 rounded-lg border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-[#14171D]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Histórico de Avaliações e Relatórios 16:9
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Abra qualquer relatório individual em formato 16:9 ou baixe o PDF pronto para visualização.
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar participante ou teste..."
              className="w-full rounded-md border border-slate-200 bg-white py-2 pr-3 pl-9 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#F97316] focus:outline-none dark:border-white/10 dark:bg-[#0B0D10] dark:text-slate-100"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1 self-start rounded-md border border-slate-200 bg-slate-100 p-1 dark:border-white/10 dark:bg-[#0B0D10]">
          {(
            [
              { id: 'all', label: `Todos (${sessions.length})` },
              { id: 'carlos', label: `Carlos Algusto Silva (${carlosSessions.length})` },
              { id: 'self_knowledge', label: 'A · Autoconhecimento' },
              { id: 'professional', label: 'B · Profissional' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterScope(tab.id)}
              className={`rounded px-3 py-1.5 text-xs font-medium transition-colors ${
                filterScope === tab.id
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-[#1D222B] dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {filtered.length === 0 ? (
        <div className="rounded-lg border border-dashed border-slate-300 bg-white p-12 text-center dark:border-white/15 dark:bg-[#14171D]">
          <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
            Nenhuma avaliação encontrada neste filtro.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white dark:divide-white/10 dark:border-white/10 dark:bg-[#14171D]">
          {filtered.map((ses) => {
            const inst = instrumentMap.get(ses.instrumentId);
            const isCarlos = ses.respondentName === CARLOS_AVATAR_NAME;
            const dateStr = new Date(ses.createdAt).toLocaleString('pt-BR', {
              day: '2-digit',
              month: '2-digit',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            });

            return (
              <div
                key={ses.sessionId}
                className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-3.5">
                  {isCarlos && (
                    <img
                      src={CARLOS_AVATAR_IMAGE}
                      alt={CARLOS_AVATAR_NAME}
                      className="mt-0.5 hidden h-10 w-10 shrink-0 rounded-md border border-slate-200 object-cover sm:block dark:border-white/10"
                    />
                  )}
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-mono font-bold text-[#EA580C] dark:text-[#F97316]">
                        {ses.instrumentCode}
                      </span>
                      <span className="text-slate-400">·</span>
                      <span className="text-slate-600 dark:text-slate-300">
                        {ses.instrumentTitle}
                      </span>
                      <span className="text-slate-400">·</span>
                      <span className="text-slate-500 dark:text-slate-400">
                        {ses.library === 'professional'
                          ? 'Biblioteca Profissional'
                          : 'Autoconhecimento'}
                      </span>
                      <span className="text-slate-400">·</span>
                      <span className="font-mono text-slate-500 dark:text-slate-400">
                        {dateStr}
                      </span>
                    </div>

                    <div className="font-display text-base font-semibold text-slate-900 dark:text-white">
                      {ses.respondentName} — {ses.report.headlineResult}
                    </div>

                    <div className="text-xs text-slate-600 dark:text-slate-300">
                      {ses.report.primaryMetricLabel}: {ses.report.primaryMetricValue}
                      {ses.professionalContext && (
                        <span className="text-slate-400">
                          {' '}
                          · Resp.: {ses.professionalContext.professionalName} (
                          {ses.professionalContext.registryId})
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenReport(ses)}
                    className="inline-flex items-center gap-1.5 rounded-md bg-[#F97316] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#EA580C]"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>Abrir 16:9</span>
                  </button>

                  {inst && (
                    <button
                      type="button"
                      onClick={() => exportSessionToPdf16x9(ses, inst)}
                      className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-white/10 dark:text-slate-200 dark:hover:bg-white/5"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>PDF</span>
                    </button>
                  )}

                  <button
                    type="button"
                    disabled={deletingId === ses.sessionId}
                    onClick={async () => {
                      setDeletingId(ses.sessionId);
                      try {
                        await onDeleteSession(ses.sessionId);
                      } finally {
                        setDeletingId(null);
                      }
                    }}
                    aria-label="Excluir registro"
                    className="rounded-md border border-slate-200 p-2 text-slate-400 hover:border-red-500/40 hover:text-red-500 dark:border-white/10"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
