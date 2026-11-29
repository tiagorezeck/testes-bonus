import { useState } from 'react';
import {
  AlertOctagon,
  ArrowLeft,
  BookOpen,
  Download,
  Printer,
  ShieldAlert,
} from 'lucide-react';
import type {
  AssessmentSessionRecord,
  InstrumentCatalogEntry,
} from '../types/psychometrics.ts';
import {
  CARLOS_AVATAR_IMAGE,
  CARLOS_AVATAR_NAME,
} from '../data/carlosDemoSeed.ts';
import { ReportChart } from './charts/ReportCharts.tsx';
import { exportSessionToPdf16x9 } from '../utils/pdfExport.ts';

interface Report16x9ViewProps {
  session: AssessmentSessionRecord;
  instrument: InstrumentCatalogEntry;
  onBack: () => void;
  onInspectDossier: () => void;
  onRetake: () => void;
}

export function Report16x9View({
  session,
  instrument,
  onBack,
  onInspectDossier,
  onRetake,
}: Report16x9ViewProps) {
  const [slideMode, setSlideMode] = useState<'1' | '2' | '3' | 'all'>('all');
  const rep = session.report;
  const isCarlos = session.respondentName === CARLOS_AVATAR_NAME;

  const formattedDate = new Date(session.createdAt).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  function renderSlideHeader(slideNum: number, subtitle: string) {
    return (
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-950 px-6 py-3.5 text-white dark:border-white/10">
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span className="font-display font-bold tracking-tight text-white">
            COMET <span className="text-[#F97316]">BÔNUS</span>
          </span>
          <span className="text-slate-500">·</span>
          <span className="text-slate-300">
            {session.library === 'professional'
              ? 'Biblioteca Profissional'
              : 'Autoconhecimento Psicográfico'}
          </span>
          <span className="text-slate-500">·</span>
          <span className="font-mono text-[#F97316]">{instrument.code}</span>
          <span className="hidden text-slate-400 sm:inline">({instrument.title})</span>
        </div>

        <div className="flex items-center gap-4 text-xs">
          <span className="text-slate-300">{subtitle}</span>
          <span className="font-mono text-slate-400">Lâmina {slideNum}/3</span>
        </div>
      </div>
    );
  }

  function renderSlideFooter() {
    return (
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-slate-50 px-6 py-2.5 text-[11px] text-slate-500 dark:border-white/10 dark:bg-[#0B0D10] dark:text-slate-400">
        <span className="truncate">{rep.methodologyFooter}</span>
        <span className="shrink-0 font-mono">
          {session.respondentName} · {formattedDate}
        </span>
      </div>
    );
  }

  const show1 = slideMode === 'all' || slideMode === '1';
  const show2 = slideMode === 'all' || slideMode === '2';
  const show3 = slideMode === 'all' || slideMode === '3';

  return (
    <div className="space-y-6">
      {/* Top Controls (hidden when printing) */}
      <div className="no-print flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4 dark:border-white/10">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-white/10 dark:bg-[#14171D] dark:text-slate-200"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Voltar</span>
          </button>

          <div className="flex items-center gap-1 rounded-md border border-slate-200 bg-slate-100 p-1 dark:border-white/10 dark:bg-[#14171D]">
            {(
              [
                { id: 'all', label: 'Todas (3 lâminas)' },
                { id: '1', label: 'Lâmina 1' },
                { id: '2', label: 'Lâmina 2' },
                { id: '3', label: 'Lâmina 3' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setSlideMode(opt.id)}
                className={`rounded px-2.5 py-1 text-xs font-medium transition-colors ${
                  slideMode === opt.id
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-[#1D222B] dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onInspectDossier}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-white/10 dark:bg-[#14171D] dark:text-slate-200"
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>Dossiê</span>
          </button>

          <button
            type="button"
            onClick={onRetake}
            className="rounded-md border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-white/10 dark:bg-[#14171D] dark:text-slate-200"
          >
            Aplicar novamente
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-white/10 dark:bg-[#14171D] dark:text-slate-200"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>Imprimir</span>
          </button>

          <button
            type="button"
            onClick={() => exportSessionToPdf16x9(session, instrument)}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#F97316] px-4 py-2 text-xs font-semibold text-white hover:bg-[#EA580C]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Exportar PDF (16:9)</span>
          </button>
        </div>
      </div>

      {/* Urgent Sentinel Alert (e.g. PHQ-9 Item 9) */}
      {rep.sentinelAlerts.length > 0 && (
        <div
          role="alert"
          className="rounded-lg border border-red-500/50 bg-red-500/10 p-5 text-red-900 dark:text-red-200"
        >
          {rep.sentinelAlerts.map((alert, i) => (
            <div key={i} className="flex items-start gap-3">
              <AlertOctagon className="mt-0.5 h-5 w-5 shrink-0 text-red-600 dark:text-red-400" />
              <div className="space-y-1">
                <h2 className="font-display text-sm font-bold">{alert.title}</h2>
                <p className="text-xs leading-relaxed">{alert.message}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* SLIDES CONTAINER */}
      <div className="space-y-8">
        {/* =================================================================
            LÂMINA 1 — Resultado Principal + Gráfico + Significado + Características
            ================================================================= */}
        {show1 && (
          <section className="print-slide-16x9 flex flex-col justify-between overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm lg:aspect-[16/9] dark:border-white/10 dark:bg-[#14171D]">
            {renderSlideHeader(1, 'Visão Geral e Leitura Visual')}

            <div className="flex flex-1 flex-col justify-between gap-5 overflow-y-auto p-6">
              {/* Section 1: Resultado */}
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4 dark:border-white/10">
                <div className="flex items-center gap-3.5">
                  {isCarlos && (
                    <img
                      src={CARLOS_AVATAR_IMAGE}
                      alt={CARLOS_AVATAR_NAME}
                      className="h-12 w-12 shrink-0 rounded-lg border border-slate-200 object-cover dark:border-white/15"
                    />
                  )}
                  <div className="space-y-1">
                    <div className="text-xs font-semibold tracking-wide text-[#EA580C] uppercase dark:text-[#F97316]">
                      1. Resultado Principal · Participante: {session.respondentName}
                    </div>
                    <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                      {rep.headlineResult}
                    </h2>
                  </div>
                </div>

                <div className="text-left sm:text-right">
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {rep.primaryMetricLabel}
                  </div>
                  <div className="font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {rep.primaryMetricValue}
                  </div>
                </div>
              </div>

              {/* 2-Column 16:9 Grid: Left = Chart, Right = Sections 2 & 3 */}
              <div className="grid flex-1 grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <ReportChart session={session} instrument={instrument} />
                </div>

                <div className="flex flex-col justify-between gap-5 border-t border-slate-200 pt-5 lg:col-span-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6 dark:border-white/10">
                  <div className="space-y-2">
                    <h3 className="font-display text-xs font-bold tracking-wide text-[#EA580C] uppercase dark:text-[#F97316]">
                      2. O que isso significa
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                      {rep.whatItMeans}
                    </p>
                  </div>

                  <div className="space-y-2 border-t border-slate-200 pt-4 dark:border-white/10">
                    <h3 className="font-display text-xs font-bold tracking-wide text-slate-900 uppercase dark:text-slate-100">
                      3. Principais características observadas
                    </h3>
                    <ul className="space-y-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                      {rep.mainCharacteristics.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-xs bg-[#F97316]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {renderSlideFooter()}
          </section>
        )}

        {/* =================================================================
            LÂMINA 2 — Pontos Fortes + Pontos de Atenção + Na Prática
            ================================================================= */}
        {show2 && (
          <section className="print-slide-16x9 flex flex-col justify-between overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm lg:aspect-[16/9] dark:border-white/10 dark:bg-[#14171D]">
            {renderSlideHeader(2, 'Dinâmica Comportamental e Aplicação Prática')}

            <div className="flex flex-1 flex-col justify-between gap-6 overflow-y-auto p-6">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {/* Section 4: Pontos fortes */}
                <div className="space-y-3">
                  <h3 className="border-b border-slate-200 pb-2 font-display text-xs font-bold tracking-wide text-[#EA580C] uppercase dark:border-white/10 dark:text-[#F97316]">
                    4. Pontos fortes e recursos disponíveis
                  </h3>
                  <ul className="space-y-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                    {rep.strengths.map((s, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-xs bg-emerald-500" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Section 5: Pontos de atenção */}
                <div className="space-y-3 border-t border-slate-200 pt-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6 dark:border-white/10">
                  <h3 className="border-b border-slate-200 pb-2 font-display text-xs font-bold tracking-wide text-slate-900 uppercase dark:border-white/10 dark:text-slate-100">
                    5. Pontos de atenção e cuidados
                  </h3>
                  <ul className="space-y-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                    {rep.attentionPoints.map((a, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-xs bg-amber-500" />
                        <span>{a}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Section 6: Como aparece na prática */}
              <div className="space-y-3 border-t border-slate-200 pt-5 dark:border-white/10">
                <h3 className="font-display text-xs font-bold tracking-wide text-slate-900 uppercase dark:text-slate-100">
                  6. Como isso aparece na prática cotidiana
                </h3>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {rep.practicalAppearances.map((p, idx) => (
                    <div
                      key={idx}
                      className="space-y-1 border-t border-slate-200 pt-2.5 dark:border-white/10"
                    >
                      <div className="text-xs font-semibold text-[#EA580C] dark:text-[#F97316]">
                        {p.domain}
                      </div>
                      <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {p.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {renderSlideFooter()}
          </section>
        )}

        {/* =================================================================
            LÂMINA 3 — Como Desenvolver + Resumo Final + Avisos Profissionais
            ================================================================= */}
        {show3 && (
          <section className="print-slide-16x9 flex flex-col justify-between overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm lg:aspect-[16/9] dark:border-white/10 dark:bg-[#14171D]">
            {renderSlideHeader(3, 'Recomendações de Desenvolvimento e Síntese Final')}

            <div className="flex flex-1 flex-col justify-between gap-6 overflow-y-auto p-6">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* Section 7: Como desenvolver */}
                <div className="space-y-3 lg:col-span-7">
                  <h3 className="border-b border-slate-200 pb-2 font-display text-xs font-bold tracking-wide text-[#EA580C] uppercase dark:border-white/10 dark:text-[#F97316]">
                    7. Recomendações práticas — Como desenvolver
                  </h3>
                  <ol className="space-y-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                    {rep.howToDevelop.map((step, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="mt-0.5 font-mono text-xs font-bold text-[#EA580C] dark:text-[#F97316]">
                          0{idx + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Section 8: Resumo final */}
                <div className="space-y-3 border-t border-slate-200 pt-5 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6 dark:border-white/10">
                  <h3 className="border-b border-slate-200 pb-2 font-display text-xs font-bold tracking-wide text-slate-900 uppercase dark:border-white/10 dark:text-slate-100">
                    8. Resumo final integrado
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                    {rep.finalSummary}
                  </p>
                  {session.professionalContext && (
                    <div className="pt-2 text-xs text-slate-500 dark:text-slate-400">
                      Aplicação supervisionada por:{' '}
                      <strong className="text-slate-700 dark:text-slate-200">
                        {session.professionalContext.professionalName}
                      </strong>{' '}
                      <span className="font-mono">({session.professionalContext.registryId})</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Professional Disclaimer & Referral Note */}
              {(rep.professionalDisclaimer || rep.referralNote) && (
                <div className="rounded-md border border-amber-500/30 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-950 dark:text-amber-200">
                  <div className="mb-1 flex items-center gap-2 font-semibold">
                    <ShieldAlert className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                    <span>Critério Ético e Encaminhamento</span>
                  </div>
                  {rep.professionalDisclaimer && <p>{rep.professionalDisclaimer}</p>}
                  {rep.referralNote && (
                    <p className="mt-1.5 font-medium">
                      Orientação de encaminhamento: {rep.referralNote}
                    </p>
                  )}
                </div>
              )}
            </div>

            {renderSlideFooter()}
          </section>
        )}
      </div>
    </div>
  );
}
