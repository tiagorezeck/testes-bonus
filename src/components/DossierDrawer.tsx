import { X } from 'lucide-react';
import type { InstrumentCatalogEntry } from '../types/psychometrics.ts';

interface DossierDrawerProps {
  instrument: InstrumentCatalogEntry | null;
  onClose: () => void;
  onStartAssessment?: (instrument: InstrumentCatalogEntry) => void;
}

export function DossierDrawer({
  instrument,
  onClose,
  onStartAssessment,
}: DossierDrawerProps) {
  if (!instrument) return null;
  const d = instrument.dossier;

  const fields: Array<{ label: string; value: string }> = [
    { label: 'Nome completo do instrumento', value: d.fullName },
    { label: 'Autor original', value: d.originalAuthor },
    { label: 'Referência bibliográfica principal', value: d.bibliographicReference },
    { label: 'Versão utilizada', value: d.versionUsed },
    { label: 'Quantidade de questões', value: d.questionCount > 0 ? `${d.questionCount} questões` : 'Em definição / Indisponível sem licença' },
    { label: 'Dimensões / subescalas avaliadas', value: d.evaluatedDimensions.join(' · ') },
    { label: 'Escala de resposta', value: d.responseScale },
    { label: 'Método de pontuação', value: d.scoringMethod },
    { label: 'Tratamento de itens invertidos', value: d.reverseItemsHandling },
    { label: 'Critérios de interpretação / pontos de corte', value: d.interpretationCriteria },
    { label: 'Confiabilidade e validade (literatura)', value: d.reliabilityAndValidity },
    { label: 'Adaptação / validação brasileira (PT-BR)', value: d.brazilianAdaptationStatus },
    { label: 'Direitos de uso e licença', value: d.usageRightsStatus },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dossier-title"
    >
      <div className="flex h-full w-full max-w-2xl flex-col border-l border-slate-200 bg-white shadow-2xl dark:border-white/10 dark:bg-[#0B0D10]">
        <div className="flex items-start justify-between border-b border-slate-200 px-6 py-4 dark:border-white/10">
          <div>
            <div className="text-xs font-medium text-[#EA580C] dark:text-[#F97316]">
              {instrument.categoryLabel} · {instrument.statusLabel}
            </div>
            <h2
              id="dossier-title"
              className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-slate-100"
            >
              {instrument.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar dossiê"
            className="rounded p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-white/10 dark:hover:text-slate-200"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
          <div className="space-y-2 border-b border-slate-200 pb-4 dark:border-white/10">
            <p className="text-sm leading-relaxed text-slate-800 dark:text-slate-200">
              {instrument.shortDescription}
            </p>
            <div className="pt-1 text-xs font-semibold uppercase tracking-wide text-slate-400">
              Situação no módulo COMET BÔNUS
            </div>
            <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              {instrument.statusReason}
            </p>
            <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
              Origem auditada: {instrument.sourceRepository}
            </p>
          </div>

          {d.mandatoryAttribution && (
            <div className="rounded-md border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs text-amber-900 dark:text-amber-200">
              <strong className="block font-semibold">Atribuição obrigatória:</strong>
              <span>{d.mandatoryAttribution}</span>
            </div>
          )}

          {instrument.professionalWarnings && instrument.professionalWarnings.length > 0 && (
            <div className="space-y-1.5 rounded-md border border-slate-200 bg-slate-50 p-4 text-xs text-slate-700 dark:border-white/10 dark:bg-[#14171D] dark:text-slate-300">
              <div className="font-semibold text-slate-900 dark:text-slate-100">
                Avisos éticos e limitações de uso
              </div>
              <ul className="list-disc space-y-1 pl-4">
                {instrument.professionalWarnings.map((w, i) => (
                  <li key={i}>{w}</li>
                ))}
              </ul>
              {instrument.referralGuidance && (
                <p className="pt-1 text-slate-600 dark:text-slate-400">
                  <strong>Critério de encaminhamento:</strong> {instrument.referralGuidance}
                </p>
              )}
            </div>
          )}

          <dl className="divide-y divide-slate-200 border-t border-b border-slate-200 dark:divide-white/10 dark:border-white/10">
            {fields.map((f) => (
              <div key={f.label} className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3 sm:gap-4">
                <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {f.label}
                </dt>
                <dd className="text-xs leading-relaxed text-slate-800 sm:col-span-2 dark:text-slate-200">
                  {f.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="flex items-center justify-between border-t border-slate-200 px-6 py-4 dark:border-white/10">
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-slate-200 px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/5"
          >
            Fechar
          </button>
          {instrument.activeConfig && onStartAssessment && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onStartAssessment(instrument);
              }}
              className="rounded-md bg-[#F97316] px-4 py-2 text-xs font-semibold text-white hover:bg-[#EA580C]"
            >
              Aplicar Instrumento Agora
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
