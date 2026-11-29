import { useMemo, useState } from 'react';
import { BookOpen, Search } from 'lucide-react';
import type {
  InstrumentCatalogEntry,
  InstrumentStatus,
} from '../types/psychometrics.ts';

interface CatalogDossierViewProps {
  instruments: InstrumentCatalogEntry[];
  onInspectDossier: (instrument: InstrumentCatalogEntry) => void;
}

const STATUS_FILTERS: Array<{ id: InstrumentStatus | 'all'; label: string }> = [
  { id: 'all', label: 'Todos' },
  { id: 'approved', label: 'Aprovados' },
  { id: 'conditional_non_commercial', label: 'Uso Não Comercial' },
  { id: 'pending_license', label: 'Pendentes de Licença' },
  { id: 'pending_validation', label: 'Pendentes de Validação' },
  { id: 'insufficient_material', label: 'Sem Material Público' },
  { id: 'future_reference', label: 'Referências Futuras' },
];

export function CatalogDossierView({
  instruments,
  onInspectDossier,
}: CatalogDossierViewProps) {
  const [statusFilter, setStatusFilter] = useState<InstrumentStatus | 'all'>('all');
  const [libraryFilter, setLibraryFilter] = useState<'all' | 'self_knowledge' | 'professional'>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return instruments.filter((inst) => {
      if (statusFilter !== 'all' && inst.status !== statusFilter) return false;
      if (libraryFilter !== 'all' && inst.library !== libraryFilter) return false;
      if (q) {
        const hay = `${inst.code} ${inst.title} ${inst.sourceRepository} ${inst.dossier.usageRightsStatus}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [instruments, statusFilter, libraryFilter, query]);

  return (
    <div className="space-y-6">
      <section className="rounded-lg border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-[#14171D]">
        <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
          Matriz Técnica, Licenciamento e Validação PT-BR
        </h1>
        <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          Registro transparente de todos os {instruments.length} instrumentos mapeados para o COMET BÔNUS — incluindo origem nos repositórios auditados, direitos autorais, adaptação brasileira e justificativa explícita para itens bloqueados ou futuros.
        </p>

        <div className="mt-5 flex flex-col gap-3 border-t border-slate-200 pt-4 dark:border-white/10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1 rounded-md border border-slate-200 bg-slate-100 p-1 dark:border-white/10 dark:bg-[#0B0D10]">
              {(
                [
                  { id: 'all', label: 'Ambas as bibliotecas' },
                  { id: 'self_knowledge', label: 'A · Autoconhecimento' },
                  { id: 'professional', label: 'B · Profissional' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setLibraryFilter(tab.id)}
                  className={`rounded px-3 py-1.5 text-xs font-medium transition-colors ${
                    libraryFilter === tab.id
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-[#1D222B] dark:text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filtrar por código, repositório ou licença..."
                className="w-full rounded-md border border-slate-200 bg-white py-2 pr-3 pl-9 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#F97316] focus:outline-none dark:border-white/10 dark:bg-[#0B0D10] dark:text-slate-100"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {STATUS_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setStatusFilter(f.id)}
                className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  statusFilter === f.id
                    ? 'bg-[#F97316] text-white'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-white/10 dark:bg-[#0B0D10] dark:text-slate-300'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-white/10 dark:bg-[#14171D]">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold tracking-wide text-slate-500 uppercase dark:border-white/10 dark:bg-[#0B0D10] dark:text-slate-400">
                <th className="px-4 py-3">Instrumento</th>
                <th className="px-4 py-3">Biblioteca / Eixo</th>
                <th className="px-4 py-3">Situação e Direitos</th>
                <th className="px-4 py-3">Adaptação PT-BR</th>
                <th className="px-4 py-3 text-right">Dossiê</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-white/10">
              {filtered.map((inst) => (
                <tr
                  key={inst.id}
                  className="hover:bg-slate-50/70 dark:hover:bg-white/[0.02]"
                >
                  <td className="px-4 py-3.5 align-top">
                    <div className="font-mono font-bold text-slate-900 dark:text-white">
                      {inst.code}
                    </div>
                    <div className="mt-0.5 font-medium text-slate-700 dark:text-slate-300">
                      {inst.title}
                    </div>
                    <div className="mt-1 font-mono text-[11px] text-slate-400">
                      {inst.dossier.questionCount > 0
                        ? `${inst.dossier.questionCount} itens`
                        : 'Sem itens liberados'}{' '}
                      · {inst.sourceRepository}
                    </div>
                  </td>

                  <td className="px-4 py-3.5 align-top text-slate-600 dark:text-slate-300">
                    <div className="font-medium">
                      {inst.library === 'professional'
                        ? 'B · Biblioteca Profissional'
                        : 'A · Autoconhecimento'}
                    </div>
                    <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                      {inst.categoryLabel}
                    </div>
                  </td>

                  <td className="max-w-xs px-4 py-3.5 align-top">
                    <div
                      className={`font-semibold ${
                        inst.status === 'approved'
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : inst.status === 'conditional_non_commercial'
                          ? 'text-[#EA580C] dark:text-[#F97316]'
                          : 'text-amber-600 dark:text-amber-400'
                      }`}
                    >
                      {inst.statusLabel}
                    </div>
                    <p className="mt-1 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                      {inst.dossier.usageRightsStatus}
                    </p>
                  </td>

                  <td className="max-w-xs px-4 py-3.5 align-top text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
                    {inst.dossier.brazilianAdaptationStatus}
                  </td>

                  <td className="px-4 py-3.5 text-right align-top">
                    <button
                      type="button"
                      onClick={() => onInspectDossier(inst)}
                      className="inline-flex items-center gap-1.5 rounded border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-[#F97316] hover:text-[#EA580C] dark:border-white/10 dark:text-slate-200 dark:hover:text-[#F97316]"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>Abrir 13 campos</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
