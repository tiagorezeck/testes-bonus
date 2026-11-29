import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
} from 'lucide-react';
import type {
  InstrumentCatalogEntry,
  QuestionDefinition,
} from '../types/psychometrics.ts';

interface InstrumentRunnerProps {
  instrument: InstrumentCatalogEntry;
  onCancel: () => void;
  onInspectDossier: () => void;
  onSubmitAnswers: (payload: {
    instrumentId: string;
    respondentName: string;
    answers: Record<string, number>;
  }) => Promise<void>;
}

const ITEMS_PER_PAGE = 10;

export function InstrumentRunner({
  instrument,
  onCancel,
  onInspectDossier,
  onSubmitAnswers,
}: InstrumentRunnerProps) {
  const cfg = instrument.activeConfig;
  const [respondentName, setRespondentName] = useState('');
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [page, setPage] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!cfg) {
    return (
      <div className="rounded-lg border border-slate-200 bg-white p-8 dark:border-white/10 dark:bg-[#14171D]">
        <p className="text-sm text-slate-700 dark:text-slate-300">
          Este instrumento não possui questionário ativo para aplicação.
        </p>
        <button
          type="button"
          onClick={onCancel}
          className="mt-4 inline-flex items-center gap-2 rounded-md border border-slate-200 px-4 py-2 text-xs font-medium dark:border-white/10"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Voltar</span>
        </button>
      </div>
    );
  }

  const isPcPtsdGateClosed =
    cfg.scoringMode === 'pc_ptsd_5' && answers['pc-ptsd-5-trauma'] === 0;

  const activeQuestions = useMemo(() => {
    if (isPcPtsdGateClosed) {
      return cfg.questions.slice(0, 1);
    }
    return cfg.questions;
  }, [cfg.questions, isPcPtsdGateClosed]);

  const totalPages = Math.max(1, Math.ceil(activeQuestions.length / ITEMS_PER_PAGE));
  const safePage = Math.min(page, totalPages - 1);
  const pageQuestions = activeQuestions.slice(
    safePage * ITEMS_PER_PAGE,
    (safePage + 1) * ITEMS_PER_PAGE
  );

  const requiredQuestions = activeQuestions.filter((q) => !q.optional);
  const answeredRequired = requiredQuestions.filter((q) => answers[q.id] !== undefined).length;
  const progressPct =
    requiredQuestions.length > 0
      ? Math.round((answeredRequired / requiredQuestions.length) * 100)
      : 0;

  function setAnswer(questionId: string, value: number) {
    setError(null);
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  }

  const activeCfg = cfg;

  function validateCurrentPage(): boolean {
    for (const q of pageQuestions) {
      if (!q.optional && answers[q.id] === undefined) {
        setError(`Responda ao item ${q.order} antes de avançar.`);
        return false;
      }
    }
    return true;
  }

  async function handleFinish() {
    setError(null);
    if (activeCfg.missingPolicy.strategy === 'require-complete') {
      const missing = activeQuestions.find((q) => !q.optional && answers[q.id] === undefined);
      if (missing) {
        const missingIdx = activeQuestions.findIndex((q) => q.id === missing.id);
        setPage(Math.floor(missingIdx / ITEMS_PER_PAGE));
        setError(`Responda ao item ${missing.order} antes de concluir o relatório.`);
        return;
      }
    } else if (activeCfg.missingPolicy.strategy === 'prorate') {
      const minRequired = activeCfg.missingPolicy.minAnswered ?? activeQuestions.length;
      const count = activeQuestions.filter((q) => answers[q.id] !== undefined).length;
      if (count < minRequired) {
        setError(
          `Responda pelo menos ${minRequired} questões para pontuação válida (respondidas: ${count}).`
        );
        return;
      }
    }

    setSubmitting(true);
    try {
      await onSubmitAnswers({
        instrumentId: instrument.id,
        respondentName: respondentName.trim() || 'Participante',
        answers,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao calcular pontuação.');
    } finally {
      setSubmitting(false);
    }
  }

  function renderQuestionBlock(q: QuestionDefinition) {
    const opts = q.options ?? cfg!.defaultOptions;
    const selected = answers[q.id];
    const isBipolarOejts = Boolean(q.leftTrait && q.rightTrait);

    return (
      <div
        key={q.id}
        className="space-y-3 border-b border-slate-200 py-5 last:border-b-0 dark:border-white/10"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span className="font-mono font-semibold text-[#EA580C] dark:text-[#F97316]">
                Item {String(q.order).padStart(2, '0')}
              </span>
              {q.optional && (
                <span className="text-slate-500 dark:text-slate-400">· Opcional</span>
              )}
            </div>
            {!isBipolarOejts && (
              <p className="text-sm font-medium leading-relaxed text-slate-900 dark:text-slate-100">
                {q.text}
              </p>
            )}
          </div>
          {selected !== undefined && (
            <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-500" />
          )}
        </div>

        {isBipolarOejts ? (
          <div className="space-y-2.5 pt-1">
            <div className="flex items-center justify-between gap-4 text-sm font-medium text-slate-800 dark:text-slate-100">
              <span>{q.leftTrait}</span>
              <span className="text-right">{q.rightTrait}</span>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {opts.map((opt) => {
                const isSelected = selected === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setAnswer(q.id, opt.value)}
                    className={`min-h-[44px] rounded-md border px-2 py-2 text-center text-xs font-medium transition-colors ${
                      isSelected
                        ? 'border-[#F97316] bg-[#F97316] text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 dark:border-white/10 dark:bg-[#0B0D10] dark:text-slate-300 dark:hover:border-white/25'
                    }`}
                  >
                    <div className="font-mono text-sm font-bold">{opt.value}</div>
                  </button>
                );
              })}
            </div>
            <div className="flex justify-between text-[11px] text-slate-400 dark:text-slate-500">
              <span>1 = Mais próximo da esquerda</span>
              <span>3 = Neutro</span>
              <span>5 = Mais próximo da direita</span>
            </div>
          </div>
        ) : (
          <div
            className="grid gap-2 pt-1"
            style={{
              gridTemplateColumns:
                opts.length <= 4
                  ? `repeat(${opts.length}, minmax(0, 1fr))`
                  : 'repeat(auto-fit, minmax(135px, 1fr))',
            }}
          >
            {opts.map((opt) => {
              const isSelected = selected === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setAnswer(q.id, opt.value)}
                  className={`flex min-h-[44px] items-center justify-between gap-2 rounded-md border px-3.5 py-2.5 text-left text-xs font-medium transition-colors ${
                    isSelected
                      ? 'border-[#F97316] bg-[#F97316] text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 dark:border-white/10 dark:bg-[#0B0D10] dark:text-slate-300 dark:hover:border-white/25'
                  }`}
                >
                  <span className="leading-snug">{opt.label}</span>
                  <span
                    className={`font-mono text-[11px] ${
                      isSelected ? 'text-white/90' : 'text-slate-400 dark:text-slate-500'
                    }`}
                  >
                    {opt.value}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Voltar para biblioteca</span>
        </button>

        <button
          type="button"
          onClick={onInspectDossier}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#EA580C] hover:underline dark:text-[#F97316]"
        >
          <BookOpen className="h-3.5 w-3.5" />
          <span>Consultar ficha técnica e método de pontuação</span>
        </button>
      </div>

      {/* Assessment Header Card */}
      <section className="rounded-lg border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-[#14171D]">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div className="text-xs font-semibold text-[#EA580C] dark:text-[#F97316]">
            {instrument.categoryLabel} · {instrument.code}
          </div>
          <div className="font-mono text-xs text-slate-500 dark:text-slate-400">
            Janela: {cfg.timeframe}
          </div>
        </div>

        <h1 className="mt-1.5 font-display text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
          {instrument.title}
        </h1>
        <p className="mt-1.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          {instrument.shortDescription}
        </p>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
          {cfg.instructions}
        </p>

        {instrument.dossier.mandatoryAttribution && (
          <p className="mt-3 border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-white/5 dark:text-slate-400">
            <strong>Atribuição:</strong> {instrument.dossier.mandatoryAttribution}
          </p>
        )}

        {instrument.library === 'professional' && (
          <div className="mt-4 rounded-md border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-900 dark:text-amber-200">
            <div className="flex items-center gap-2 font-semibold">
              <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
              <span>Instrumento de Triagem Profissional (Não Diagnóstico)</span>
            </div>
            <p className="mt-1 leading-relaxed">
              Os escores apurados apoiam a entrevista técnica e não configuram diagnóstico clínico isolado.
            </p>
          </div>
        )}

        {/* Respondent Identification + Progress */}
        <div className="mt-5 grid grid-cols-1 gap-4 border-t border-slate-200 pt-5 sm:grid-cols-2 dark:border-white/10">
          <div>
            <label
              htmlFor="respondent-name"
              className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300"
            >
              Nome ou código do participante (para o relatório e PDF)
            </label>
            <input
              id="respondent-name"
              type="text"
              value={respondentName}
              onChange={(e) => setRespondentName(e.target.value)}
              placeholder="Ex.: Participante / Iniciais"
              className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#F97316] focus:outline-none dark:border-white/15 dark:bg-[#0B0D10] dark:text-slate-100"
            />
          </div>

          <div className="flex flex-col justify-end space-y-1.5">
            <div className="flex justify-between text-xs text-slate-600 dark:text-slate-300">
              <span>Progresso de preenchimento</span>
              <span className="font-mono font-semibold">
                {answeredRequired}/{requiredQuestions.length} ({progressPct}%)
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-sm bg-slate-100 dark:bg-white/5">
              <div
                className="h-full bg-[#F97316] transition-all"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Questions Block */}
      <section className="rounded-lg border border-slate-200 bg-white px-6 py-2 dark:border-white/10 dark:bg-[#14171D]">
        {totalPages > 1 && (
          <div className="flex items-center justify-between border-b border-slate-200 py-3 text-xs text-slate-500 dark:border-white/10 dark:text-slate-400">
            <span>
              Bloco {safePage + 1} de {totalPages}
            </span>
            <span className="font-mono">
              Itens {safePage * ITEMS_PER_PAGE + 1}–
              {Math.min((safePage + 1) * ITEMS_PER_PAGE, activeQuestions.length)} de{' '}
              {activeQuestions.length}
            </span>
          </div>
        )}

        <div>{pageQuestions.map(renderQuestionBlock)}</div>

        {isPcPtsdGateClosed && (
          <div className="my-4 rounded-md border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600 dark:border-white/10 dark:bg-[#0B0D10] dark:text-slate-300">
            Como você respondeu <strong>Não</strong> à questão inicial de exposição traumática, os 5 itens seguintes sobre sintomas pós-traumáticos são automaticamente dispensados conforme protocolo oficial do VA/PC-PTSD-5 (pontuação 0).
          </div>
        )}
      </section>

      {error && (
        <div
          role="alert"
          className="rounded-md border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs font-medium text-red-700 dark:text-red-300"
        >
          {error}
        </div>
      )}

      {/* Footer Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-8">
        <div>
          {safePage > 0 && (
            <button
              type="button"
              onClick={() => {
                setError(null);
                setPage((p) => Math.max(0, p - 1));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-white/10 dark:bg-[#14171D] dark:text-slate-200"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Bloco anterior</span>
            </button>
          )}
        </div>

        <div className="flex items-center gap-3">
          {safePage < totalPages - 1 ? (
            <button
              type="button"
              onClick={() => {
                if (validateCurrentPage()) {
                  setPage((p) => p + 1);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#F97316] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#EA580C]"
            >
              <span>Próximo bloco</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleFinish}
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-md bg-[#F97316] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#EA580C] disabled:opacity-60"
            >
              <span>{submitting ? 'Processando relatório...' : 'Gerar Relatório 16:9'}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
