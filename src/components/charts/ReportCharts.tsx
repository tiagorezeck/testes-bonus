import type {
  AssessmentSessionRecord,
  BandDefinition,
  InstrumentCatalogEntry,
} from '../../types/psychometrics.ts';

interface ReportChartProps {
  session: AssessmentSessionRecord;
  instrument: InstrumentCatalogEntry;
}

function getBandFillClass(tone?: BandDefinition['tone'], isActive = true): string {
  if (!isActive) return 'bg-slate-200 dark:bg-slate-800';
  switch (tone) {
    case 'alert':
      return 'bg-red-500';
    case 'caution':
      return 'bg-amber-500';
    case 'positive':
      return 'bg-emerald-500';
    default:
      return 'bg-[#F97316]';
  }
}

function getZoneColorHex(tone: BandDefinition['tone']): string {
  switch (tone) {
    case 'positive':
      return '#10B981';
    case 'caution':
      return '#F59E0B';
    case 'alert':
      return '#EF4444';
    default:
      return '#64748B';
  }
}

export function ReportChart({ session, instrument }: ReportChartProps) {
  const { dimensions } = session;
  const chartType = instrument.chartType;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-3 dark:border-white/10">
        <div>
          <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
            {instrument.chartTitle}
          </h3>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            {instrument.chartDescription}
          </p>
        </div>
        <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
          {instrument.code}
        </span>
      </div>

      {/* 1. OEJTS 1.2 BIPOLAR DIVERGING BARS */}
      {chartType === 'oejts_bipolar' && (
        <div className="space-y-4">
          {dimensions.map((dim) => {
            const leftPct = dim.extra?.leftPct ?? 50;
            const rightPct = dim.extra?.rightPct ?? 50;
            const rightDominant = rightPct > 50;
            const leftDominant = leftPct > 50;
            const shiftPct = Math.abs(rightPct - 50);

            return (
              <div key={dim.dimensionId} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span
                    className={
                      leftDominant
                        ? 'font-semibold text-[#EA580C] dark:text-[#F97316]'
                        : 'text-slate-500 dark:text-slate-400'
                    }
                  >
                    {dim.extra?.leftPole} · <span className="font-mono">{leftPct}%</span>
                  </span>
                  <span className="text-[11px] text-slate-400 dark:text-slate-500">
                    {dim.extra?.clarity}
                  </span>
                  <span
                    className={
                      rightDominant
                        ? 'font-semibold text-[#EA580C] dark:text-[#F97316]'
                        : 'text-slate-500 dark:text-slate-400'
                    }
                  >
                    <span className="font-mono">{rightPct}%</span> · {dim.extra?.rightPole}
                  </span>
                </div>

                <div className="relative h-3.5 w-full overflow-hidden rounded-sm bg-slate-100 dark:bg-white/5">
                  <div className="absolute inset-y-0 left-1/2 w-px bg-slate-400/70 dark:bg-slate-500" />
                  <div
                    className="absolute inset-y-0 bg-[#F97316] transition-all"
                    style={{
                      left: rightPct >= 50 ? '50%' : `${50 - shiftPct}%`,
                      width: `${Math.max(2, shiftPct)}%`,
                    }}
                  />
                </div>
              </div>
            );
          })}
          <div className="flex items-center justify-between pt-1 text-[11px] text-slate-500 dark:text-slate-400">
            <span>Linha central = 50% (equilíbrio)</span>
            <span>Quanto maior a barra laranja, mais clara a preferência</span>
          </div>
        </div>
      )}

      {/* 2. VIA-24 RANKING BARS */}
      {chartType === 'via_ranking' && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-4 text-[11px] text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-xs bg-[#F97316]" />
              1º ao 5º · Forças predominantes
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-xs bg-slate-400 dark:bg-slate-500" />
              6º ao 19º · Intermediárias
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-xs bg-slate-300 dark:bg-slate-700" />
              20º ao 24º · Menos evidentes
            </span>
          </div>

          <div className="grid grid-cols-1 gap-x-6 gap-y-1.5 sm:grid-cols-2">
            {dimensions.map((dim) => {
              const rank = dim.extra?.rank ?? 24;
              const isTop = rank <= 5;
              const isBottom = rank >= 20;
              const barColor = isTop
                ? 'bg-[#F97316]'
                : isBottom
                ? 'bg-slate-300 dark:bg-slate-700'
                : 'bg-slate-500 dark:bg-slate-500';

              return (
                <div key={dim.dimensionId} className="flex items-center gap-2 text-xs">
                  <span className="w-6 shrink-0 font-mono text-[11px] text-slate-400 dark:text-slate-500">
                    {rank}º
                  </span>
                  <span
                    className={`w-36 shrink-0 truncate ${
                      isTop
                        ? 'font-semibold text-slate-900 dark:text-slate-100'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                    title={dim.shortName}
                  >
                    {dim.shortName}
                  </span>
                  <div className="h-2.5 flex-1 overflow-hidden rounded-xs bg-slate-100 dark:bg-white/5">
                    <div
                      className={`h-full ${barColor}`}
                      style={{ width: `${Math.max(4, dim.percentage)}%` }}
                    />
                  </div>
                  <span className="w-10 shrink-0 text-right font-mono text-[11px] text-slate-600 dark:text-slate-300">
                    {dim.score}/20
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 3. BIS / BAS BARS */}
      {chartType === 'bis_bas_bars' && (
        <div className="space-y-4">
          {dimensions.map((dim) => {
            const isBis = dim.dimensionId === 'bis-anxiety';
            const dimDesc =
              instrument.activeConfig?.dimensions.find((d) => d.id === dim.dimensionId)
                ?.description ?? '';
            return (
              <div key={dim.dimensionId} className="space-y-1.5">
                <div className="flex items-baseline justify-between gap-2 text-xs">
                  <span className="font-medium text-slate-800 dark:text-slate-200">
                    {dim.name}
                  </span>
                  <span className="font-mono text-xs font-semibold text-slate-900 dark:text-slate-100">
                    {dim.score}/{dim.maxScore} · {dim.percentage}%
                  </span>
                </div>
                <div className="h-3.5 w-full overflow-hidden rounded-sm bg-slate-100 dark:bg-white/5">
                  <div
                    className={
                      isBis
                        ? 'h-full bg-slate-600 dark:bg-slate-400'
                        : 'h-full bg-[#F97316]'
                    }
                    style={{ width: `${Math.max(3, dim.percentage)}%` }}
                  />
                </div>
                {dimDesc && (
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    {dimDesc}
                  </p>
                )}
              </div>
            );
          })}
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Nota: Percentuais normalizam a amplitude de cada subescala (BIS, BAS Drive e BAS Fun-Seeking vão de 10 a 50; BAS Reward vai de 6 a 30).
          </p>
        </div>
      )}

      {/* 4. DASS-21 SUBSCALES (3 independent meters with clinical bands) */}
      {chartType === 'dass_subscales' && (
        <div className="space-y-5">
          {dimensions.map((dim) => {
            const dimDef = instrument.activeConfig?.dimensions.find(
              (d) => d.id === dim.dimensionId
            );
            const bands = dimDef?.bands ?? [];
            const span = dim.maxScore - dim.minScore;
            const markerLeft = span > 0 ? ((dim.score - dim.minScore) / span) * 100 : 0;

            return (
              <div key={dim.dimensionId} className="space-y-1.5">
                <div className="flex items-baseline justify-between text-xs">
                  <span className="font-semibold text-slate-900 dark:text-slate-100">
                    {dim.shortName}
                  </span>
                  <span className="font-mono text-xs font-semibold text-[#EA580C] dark:text-[#F97316]">
                    {dim.score}/42 · {dim.bandLabel}
                  </span>
                </div>
                <div className="relative h-4 w-full overflow-hidden rounded-sm bg-slate-100 dark:bg-white/5">
                  <div className="flex h-full w-full">
                    {bands.map((b) => {
                      const widthPct = ((b.max - b.min + 1) / (span + 1)) * 100;
                      return (
                        <div
                          key={b.id}
                          style={{
                            width: `${widthPct}%`,
                            backgroundColor: getZoneColorHex(b.tone),
                            opacity: 0.25,
                          }}
                          className="h-full border-r border-white/40 last:border-r-0 dark:border-black/40"
                          title={`${b.label}: ${b.min}–${b.max}`}
                        />
                      );
                    })}
                  </div>
                  <div
                    className="absolute inset-y-0 w-1.5 -translate-x-1/2 bg-[#F97316] ring-2 ring-white dark:ring-[#14171D]"
                    style={{ left: `${Math.max(1, Math.min(99, markerLeft))}%` }}
                  />
                </div>
                <div className="flex justify-between text-[10px] text-slate-400 dark:text-slate-500">
                  {bands.map((b) => (
                    <span key={b.id}>
                      {b.label.split(' (')[0]} ({b.min}–{b.max})
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 5. PCL-5 CLUSTERS + TOTAL 0-80 RULER */}
      {chartType === 'pcl5_clusters' && (
        <div className="space-y-5">
          <div className="space-y-1.5 border-b border-slate-200 pb-4 dark:border-white/10">
            <div className="flex items-baseline justify-between text-xs">
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                Escore Total PCL-5 (Referência Provisória VA: 31–33)
              </span>
              <span className="font-mono text-sm font-bold text-[#EA580C] dark:text-[#F97316]">
                {session.overallScore ?? 0} / 80
              </span>
            </div>
            <div className="relative h-5 w-full overflow-hidden rounded-sm bg-slate-100 dark:bg-white/5">
              {/* Highlight VA 31-33 provisional threshold zone */}
              <div
                className="absolute inset-y-0 bg-amber-500/30"
                style={{ left: `${(31 / 80) * 100}%`, width: `${(2 / 80) * 100}%` }}
              />
              <div
                className="h-full bg-[#F97316]"
                style={{ width: `${Math.max(2, ((session.overallScore ?? 0) / 80) * 100)}%` }}
              />
            </div>
            <div className="flex justify-between font-mono text-[10px] text-slate-400 dark:text-slate-500">
              <span>0</span>
              <span className="text-amber-600 dark:text-amber-400">Corte provisório 31–33</span>
              <span>80</span>
            </div>
          </div>

          <div className="space-y-3">
            {dimensions.map((dim) => (
              <div key={dim.dimensionId} className="space-y-1">
                <div className="flex items-baseline justify-between text-xs">
                  <span className="font-medium text-slate-800 dark:text-slate-200">
                    {dim.name}
                  </span>
                  <span className="font-mono text-xs text-slate-600 dark:text-slate-300">
                    {dim.score}/{dim.maxScore} · {dim.bandLabel}
                  </span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-sm bg-slate-100 dark:bg-white/5">
                  <div
                    className={getBandFillClass(dim.bandTone)}
                    style={{ width: `${Math.max(3, dim.percentage)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 6. PHQ-4 DUAL (GAD-2 + PHQ-2) */}
      {chartType === 'phq4_dual' && (
        <div className="space-y-4">
          {dimensions.map((dim) => {
            const isSubscale = dim.dimensionId !== 'total';
            return (
              <div key={dim.dimensionId} className="space-y-1.5">
                <div className="flex items-baseline justify-between text-xs">
                  <span className="font-semibold text-slate-900 dark:text-slate-100">
                    {dim.name}
                  </span>
                  <span className="font-mono text-xs font-semibold text-[#EA580C] dark:text-[#F97316]">
                    {dim.score}/{dim.maxScore} · {dim.bandLabel}
                  </span>
                </div>
                <div className="relative h-4 w-full overflow-hidden rounded-sm bg-slate-100 dark:bg-white/5">
                  {isSubscale && (
                    <div
                      className="absolute inset-y-0 left-1/2 w-0.5 bg-amber-500"
                      title="Corte ≥ 3"
                    />
                  )}
                  <div
                    className={`h-full ${getBandFillClass(dim.bandTone)}`}
                    style={{ width: `${Math.max(3, dim.percentage)}%` }}
                  />
                </div>
                {isSubscale && (
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Ponto de corte de rastreamento positivo na linha central: ≥ 3 pontos de 6.
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* 7. DISCRETE COUNT THRESHOLD (PC-PTSD-5 / ASRS-6) */}
      {chartType === 'count_threshold' && dimensions[0] && (
        <div className="space-y-4">
          <div className="flex items-baseline justify-between">
            <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
              {dimensions[0].name}
            </span>
            <span className="font-mono text-lg font-bold text-[#EA580C] dark:text-[#F97316]">
              {dimensions[0].score} / {dimensions[0].maxScore}
            </span>
          </div>

          <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${dimensions[0].maxScore}, minmax(0, 1fr))` }}>
            {Array.from({ length: dimensions[0].maxScore }).map((_, idx) => {
              const filled = idx < dimensions[0].score;
              return (
                <div
                  key={idx}
                  className={`flex h-10 items-center justify-center rounded-sm font-mono text-xs font-semibold ${
                    filled
                      ? 'bg-[#F97316] text-white'
                      : 'bg-slate-100 text-slate-400 dark:bg-white/5 dark:text-slate-600'
                  }`}
                >
                  {idx + 1}
                </div>
              );
            })}
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-300">
            Resultado: <strong className="text-slate-900 dark:text-slate-100">{dimensions[0].bandLabel}</strong>
          </p>
        </div>
      )}

      {/* 8. SINGLE-SCALE THRESHOLD RULER (WHO-5, PHQ-9, PHQ-8, PHQ-15, GAD-7, CES-D, K10, K6, GDS-15, AUDIT) */}
      {(chartType === 'scale_gauge' || chartType === 'severity_bar') && dimensions[0] && (() => {
        const dim = dimensions[0];
        const dimDef = instrument.activeConfig?.dimensions[0];
        const bands = dimDef?.bands ?? [];
        const span = dim.maxScore - dim.minScore;
        const markerPct = span > 0 ? ((dim.score - dim.minScore) / span) * 100 : 0;

        return (
          <div className="space-y-4 py-2">
            <div className="flex items-baseline justify-between gap-4">
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Pontuação obtida ({dim.minScore} a {dim.maxScore})
                </div>
                <div className="font-mono text-2xl font-bold text-slate-900 dark:text-slate-100">
                  {dim.score} <span className="text-sm font-normal text-slate-400">/ {dim.maxScore}</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs text-slate-500 dark:text-slate-400">Faixa interpretativa</div>
                <div className="text-sm font-semibold text-[#EA580C] dark:text-[#F97316]">
                  {dim.bandLabel}
                </div>
              </div>
            </div>

            {/* Segmented cutoff bar */}
            <div className="relative pt-4">
              {/* Marker pin */}
              <div
                className="absolute top-0 -translate-x-1/2 font-mono text-[11px] font-bold text-[#EA580C] dark:text-[#F97316]"
                style={{ left: `${Math.max(2, Math.min(98, markerPct))}%` }}
              >
                {dim.score}
              </div>

              <div className="relative flex h-6 w-full overflow-hidden rounded-sm bg-slate-100 dark:bg-white/5">
                {bands.length > 0 ? (
                  bands.map((b) => {
                    const widthPct = ((b.max - b.min + 1) / (span + 1)) * 100;
                    const isCurrent = dim.score >= b.min && dim.score <= b.max;
                    return (
                      <div
                        key={b.id}
                        style={{
                          width: `${widthPct}%`,
                          backgroundColor: getZoneColorHex(b.tone),
                          opacity: isCurrent ? 0.55 : 0.18,
                        }}
                        className="h-full border-r border-white/60 last:border-r-0 dark:border-black/50"
                        title={`${b.label}: ${b.min}–${b.max}`}
                      />
                    );
                  })
                ) : (
                  <div
                    className="h-full bg-[#F97316]"
                    style={{ width: `${Math.max(3, dim.percentage)}%` }}
                  />
                )}

                {/* Pin line */}
                <div
                  className="absolute inset-y-0 w-1 -translate-x-1/2 bg-[#F97316] ring-2 ring-white dark:ring-[#14171D]"
                  style={{ left: `${Math.max(1, Math.min(99, markerPct))}%` }}
                />
              </div>
            </div>

            {/* Band legend */}
            {bands.length > 0 && (
              <div className="grid grid-cols-1 gap-1.5 pt-1 sm:grid-cols-2">
                {bands.map((b) => {
                  const isCurrent = dim.score >= b.min && dim.score <= b.max;
                  return (
                    <div
                      key={b.id}
                      className={`flex items-center justify-between border-b border-slate-100 py-1 text-[11px] dark:border-white/5 ${
                        isCurrent
                          ? 'font-semibold text-slate-900 dark:text-slate-100'
                          : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2">
                        <span
                          className="inline-block h-2 w-2 rounded-xs"
                          style={{ backgroundColor: getZoneColorHex(b.tone) }}
                        />
                        {b.label}
                      </span>
                      <span className="font-mono">
                        {b.min}–{b.max}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })()}
    </div>
  );
}
