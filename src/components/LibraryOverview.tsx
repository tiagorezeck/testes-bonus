import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Eye,
  Lock,
  Search,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import type {
  AssessmentSessionRecord,
  CategoryId,
  InstrumentCatalogEntry,
  InstrumentStatus,
  LibraryType,
  ProfessionalAccessState,
} from '../types/psychometrics.ts';
import {
  CARLOS_AVATAR_IMAGE,
  CARLOS_AVATAR_NAME,
} from '../data/carlosDemoSeed.ts';
import { CATEGORY_META } from '../data/catalog.ts';

interface LibraryOverviewProps {
  library: LibraryType;
  instruments: InstrumentCatalogEntry[];
  professionalAccess: ProfessionalAccessState;
  carlosSessionsByInstrument: Map<string, AssessmentSessionRecord>;
  onStartInstrument: (instrument: InstrumentCatalogEntry) => void;
  onInspectDossier: (instrument: InstrumentCatalogEntry) => void;
  onOpenDemoReport: (session: AssessmentSessionRecord) => void;
  onOpenHistory: () => void;
  onOpenProfessionalGate: () => void;
}

function getStatusAccentClass(status: InstrumentStatus): string {
  switch (status) {
    case 'approved':
      return 'text-emerald-600 dark:text-emerald-400';
    case 'conditional_non_commercial':
      return 'text-[#EA580C] dark:text-[#F97316]';
    case 'pending_license':
    case 'pending_validation':
      return 'text-amber-600 dark:text-amber-400';
    default:
      return 'text-slate-500 dark:text-slate-400';
  }
}

export function LibraryOverview({
  library,
  instruments,
  professionalAccess,
  carlosSessionsByInstrument,
  onStartInstrument,
  onInspectDossier,
  onOpenDemoReport,
  onOpenHistory,
  onOpenProfessionalGate,
}: LibraryOverviewProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [availabilityFilter, setAvailabilityFilter] = useState<'all' | 'active' | 'pending'>('all');
  const [query, setQuery] = useState('');

  const libraryInstruments = useMemo(
    () => instruments.filter((inst) => inst.library === library),
    [instruments, library]
  );

  const categories = useMemo(() => {
    return Object.values(CATEGORY_META).filter((c) => c.library === library);
  }, [library]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return libraryInstruments.filter((inst) => {
      if (selectedCategory !== 'all' && inst.category !== selectedCategory) return false;
      if (availabilityFilter === 'active' && !inst.activeConfig) return false;
      if (availabilityFilter === 'pending' && Boolean(inst.activeConfig)) return false;
      if (q) {
        const hay = `${inst.code} ${inst.title} ${inst.shortDescription} ${inst.categoryLabel}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [libraryInstruments, selectedCategory, availabilityFilter, query]);

  const activeCount = libraryInstruments.filter((i) => Boolean(i.activeConfig)).length;
  const pendingCount = libraryInstruments.length - activeCount;

  // Group filtered items by category when viewing 'all'
  const grouped = useMemo(() => {
    const map = new Map<string, InstrumentCatalogEntry[]>();
    for (const item of filtered) {
      const list = map.get(item.category) ?? [];
      list.push(item);
      map.set(item.category, list);
    }
    return categories
      .map((cat) => ({
        category: cat,
        items: map.get(cat.id) ?? [],
      }))
      .filter((g) => g.items.length > 0);
  }, [filtered, categories]);

  return (
    <div className="space-y-8">
      {/* Library Identity Hero Banner — Distinct Visual Separation between A and B */}
      {library === 'self_knowledge' ? (
        <section className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8 dark:border-white/10 dark:bg-[#14171D]">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl space-y-2">
              <div className="text-xs font-semibold tracking-wide text-[#EA580C] uppercase dark:text-[#F97316]">
                Biblioteca A · Uso Pessoal e Desenvolvimento
              </div>
              <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                Biblioteca de Autoconhecimento Psicográfico
              </h1>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Instrumentos complementares aos 20 testes principais do Assessment COMET para mapear identidade, forças de caráter, motivação e bem-estar recente em relatórios visuais claros de 16:9.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 border-t border-slate-200 pt-4 text-xs text-slate-600 lg:border-t-0 lg:pt-0 dark:border-white/10 dark:text-slate-300">
              <div>
                <div className="font-mono text-xl font-bold text-slate-900 dark:text-white">
                  {activeCount}
                </div>
                <div>Ativos agora</div>
              </div>
              <div>
                <div className="font-mono text-xl font-bold text-slate-400">
                  {pendingCount}
                </div>
                <div>Em licenciamento / ref.</div>
              </div>
              <div>
                <div className="font-mono text-xl font-bold text-[#EA580C] dark:text-[#F97316]">
                  06
                </div>
                <div>Eixos temáticos</div>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className="rounded-lg border border-amber-500/35 bg-[#111318] p-6 text-slate-100 sm:p-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
            <div className="max-w-2xl space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-amber-400 uppercase">
                <ShieldAlert className="h-4 w-4" />
                <span>Biblioteca B · Acesso Controlado e Finalidade Especializada</span>
              </div>
              <h1 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                COMET BÔNUS — Biblioteca Profissional
              </h1>
              <p className="text-sm leading-relaxed text-slate-300">
                Rastreamentos clínicos e funcionais padronizados para apoio à avaliação psicológica, médica ou pesquisa. Os resultados são indicadores quantitativos de triagem — nunca substituem diagnóstico clínico nem entrevista presencial.
              </p>
            </div>

            <div className="flex shrink-0 flex-col items-start gap-3 rounded-md border border-white/10 bg-white/5 p-4 lg:min-w-72">
              {professionalAccess.unlocked ? (
                <>
                  <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
                    <ShieldCheck className="h-4 w-4" />
                    <span>Acesso Profissional Liberado</span>
                  </div>
                  <div className="text-xs text-slate-300">
                    {professionalAccess.professionalName} ·{' '}
                    <span className="font-mono">
                      {professionalAccess.registryType} {professionalAccess.registryNumber}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={onOpenProfessionalGate}
                    className="text-xs font-medium text-slate-300 underline decoration-slate-500 underline-offset-4 hover:text-white"
                  >
                    Gerenciar credencial ou bloquear
                  </button>
                </>
              ) : (
                <>
                  <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
                    <Lock className="h-4 w-4" />
                    <span>Aplicação bloqueada até habilitação</span>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-300">
                    Informe seu registro profissional/acadêmico e aceite o termo de uso ético não diagnóstico para liberar os {activeCount} rastreadores ativos.
                  </p>
                  <button
                    type="button"
                    onClick={onOpenProfessionalGate}
                    className="inline-flex items-center gap-2 rounded-md bg-[#F97316] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#EA580C]"
                  >
                    <Lock className="h-3.5 w-3.5" />
                    <span>Desbloquear Biblioteca Profissional</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Carlos Algusto Silva — Avatar Demonstrativo com Exemplos Respondidos */}
      {carlosSessionsByInstrument.size > 0 && (
        <section className="flex flex-col justify-between gap-4 rounded-lg border border-slate-200 bg-white px-5 py-4 sm:flex-row sm:items-center dark:border-white/10 dark:bg-[#14171D]">
          <div className="flex items-center gap-3.5">
            <img
              src={CARLOS_AVATAR_IMAGE}
              alt={CARLOS_AVATAR_NAME}
              className="h-11 w-11 shrink-0 rounded-lg border border-slate-200 object-cover dark:border-white/15"
            />
            <div>
              <div className="text-xs font-semibold text-slate-900 dark:text-white">
                Avatar de Exemplo: {CARLOS_AVATAR_NAME}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Todos os {carlosSessionsByInstrument.size} testes ativos já respondidos — clique em "Ver exemplo" em qualquer card ou explore o histórico completo.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenHistory}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-800 hover:border-[#F97316] hover:text-[#EA580C] dark:border-white/10 dark:bg-[#0B0D10] dark:text-slate-200 dark:hover:text-[#F97316]"
          >
            <Eye className="h-3.5 w-3.5" />
            <span>Ver todos os relatórios de Carlos</span>
          </button>
        </section>
      )}

      {/* Filter & Search Bar */}
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-4 dark:border-white/10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Segmented availability buttons */}
          <div className="flex flex-wrap items-center gap-1 rounded-md border border-slate-200 bg-slate-100 p-1 dark:border-white/10 dark:bg-[#14171D]">
            {(
              [
                { id: 'all', label: `Todos (${libraryInstruments.length})` },
                { id: 'active', label: `Prontos para aplicar (${activeCount})` },
                { id: 'pending', label: `Licença / Futuros (${pendingCount})` },
              ] as const
            ).map((tab) => {
              const active = availabilityFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setAvailabilityFilter(tab.id)}
                  className={`rounded px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-[#1D222B] dark:text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Search input */}
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar por sigla, nome ou tema..."
              className="w-full rounded-md border border-slate-200 bg-white py-2 pr-3 pl-9 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#F97316] focus:outline-none dark:border-white/10 dark:bg-[#14171D] dark:text-slate-100"
            />
          </div>
        </div>

        {/* Category tabs for Library A */}
        {categories.length > 1 && (
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-[#F97316] text-white'
                  : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-white/10 dark:bg-[#14171D] dark:text-slate-300'
              }`}
            >
              Todas as categorias (01–06)
            </button>
            {categories.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id as CategoryId)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-[#F97316] text-white'
                      : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-white/10 dark:bg-[#14171D] dark:text-slate-300'
                  }`}
                >
                  {cat.number}. {cat.title}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Instrument Listings grouped by Category */}
      {grouped.length === 0 ? (
        <div className="rounded-lg border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500 dark:border-white/15 dark:text-slate-400">
          Nenhum instrumento encontrado para o filtro selecionado.
        </div>
      ) : (
        <div className="space-y-10">
          {grouped.map(({ category, items }) => (
            <section key={category.id} className="space-y-4">
              <div className="border-b border-slate-200 pb-2.5 dark:border-white/10">
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  <span className="mr-2 font-mono text-[#EA580C] dark:text-[#F97316]">
                    {category.number}.
                  </span>
                  {category.title}
                </h2>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {category.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {items.map((inst) => {
                  const isActive = Boolean(inst.activeConfig);
                  const needsProfUnlock =
                    inst.library === 'professional' && !professionalAccess.unlocked;

                  return (
                    <article
                      key={inst.id}
                      className={`flex flex-col justify-between rounded-lg border p-5 transition-colors ${
                        isActive
                          ? 'border-slate-200 bg-white hover:border-slate-300 dark:border-white/10 dark:bg-[#14171D] dark:hover:border-white/20'
                          : 'border-slate-200/70 bg-slate-50/70 dark:border-white/5 dark:bg-[#111318]/70'
                      }`}
                    >
                      <div className="space-y-3">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="font-mono text-xs font-bold tracking-wide text-slate-900 dark:text-slate-100">
                            {inst.code}
                          </span>
                          <span
                            className={`text-[11px] font-medium ${getStatusAccentClass(inst.status)}`}
                          >
                            {inst.statusLabel}
                          </span>
                        </div>

                        <div>
                          <h3 className="font-display text-base font-semibold leading-snug text-slate-900 dark:text-white">
                            {inst.title}
                          </h3>
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                            {inst.shortDescription}
                          </p>
                        </div>

                        <div className="border-t border-slate-100 pt-2.5 text-[11px] text-slate-500 dark:border-white/5 dark:text-slate-400">
                          {inst.dossier.questionCount > 0 ? (
                            <span className="font-mono">
                              {inst.dossier.questionCount} questões · ~{inst.estimatedMinutes} min
                            </span>
                          ) : (
                            <span>Aguardando definição / licenciamento</span>
                          )}
                        </div>

                        {!isActive && (
                          <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                            {inst.statusReason}
                          </p>
                        )}
                      </div>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3.5 dark:border-white/5">
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => onInspectDossier(inst)}
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
                          >
                            <BookOpen className="h-3.5 w-3.5" />
                            <span>Dossiê</span>
                          </button>

                          {isActive && carlosSessionsByInstrument.has(inst.id) && (
                            <button
                              type="button"
                              onClick={() => onOpenDemoReport(carlosSessionsByInstrument.get(inst.id)!)}
                              className="inline-flex items-center gap-1 text-xs font-medium text-[#EA580C] hover:underline dark:text-[#F97316]"
                            >
                              <Eye className="h-3.5 w-3.5" />
                              <span>Ver exemplo</span>
                            </button>
                          )}
                        </div>

                        {isActive ? (
                          <button
                            type="button"
                            onClick={() => {
                              if (needsProfUnlock) {
                                onOpenProfessionalGate();
                              } else {
                                onStartInstrument(inst);
                              }
                            }}
                            className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors ${
                              needsProfUnlock
                                ? 'border border-amber-500/40 bg-amber-500/10 text-amber-700 hover:bg-amber-500/15 dark:text-amber-300'
                                : 'bg-[#F97316] text-white hover:bg-[#EA580C]'
                            }`}
                          >
                            {needsProfUnlock ? (
                              <>
                                <Lock className="h-3.5 w-3.5" />
                                <span>Desbloquear</span>
                              </>
                            ) : (
                              <>
                                <span>Aplicar teste</span>
                                <ArrowRight className="h-3.5 w-3.5" />
                              </>
                            )}
                          </button>
                        ) : (
                          <span className="text-[11px] font-medium text-slate-400 dark:text-slate-500">
                            Indisponível para aplicação
                          </span>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
