import type {
  BandDefinition,
  ComputedDimensionScore,
  InstrumentCatalogEntry,
  QuestionDefinition,
} from '../types/psychometrics.ts';

export interface ScoringOutput {
  dimensions: ComputedDimensionScore[];
  overallScore?: number;
  overallLabel?: string;
  oejtsType?: string;
  oejtsConsistencyNote?: string;
  sentinelAlerts: Array<{ title: string; message: string }>;
}

function getOptionBounds(q: QuestionDefinition, defaultOptions: { value: number }[]): { min: number; max: number } {
  const opts = q.options ?? defaultOptions;
  const vals = opts.map((o) => o.value);
  return {
    min: Math.min(...vals),
    max: Math.max(...vals),
  };
}

function scoreQuestionValue(
  q: QuestionDefinition,
  rawAnswer: number | undefined,
  defaultOptions: { value: number }[]
): number | undefined {
  if (rawAnswer === undefined || Number.isNaN(rawAnswer)) {
    return undefined;
  }
  if (!q.reverseScored) {
    return rawAnswer;
  }
  const { min, max } = getOptionBounds(q, defaultOptions);
  return max + min - rawAnswer;
}

function matchBand(score: number, bands?: BandDefinition[]): BandDefinition | undefined {
  if (!bands || bands.length === 0) return undefined;
  return bands.find((b) => score >= b.min && score <= b.max);
}

export function evaluateInstrument(
  instrument: InstrumentCatalogEntry,
  answers: Record<string, number>
): ScoringOutput {
  const cfg = instrument.activeConfig;
  if (!cfg) {
    throw new Error(`Instrumento "${instrument.code}" não possui questionário ativo para pontuação.`);
  }

  const questionMap = new Map(cfg.questions.map((q) => [q.id, q]));
  const sentinelAlerts: Array<{ title: string; message: string }> = [];

  if (cfg.sentinelItem) {
    const raw = answers[cfg.sentinelItem.questionId];
    if (raw !== undefined && raw >= cfg.sentinelItem.minValue) {
      sentinelAlerts.push({
        title: cfg.sentinelItem.warningTitle,
        message: cfg.sentinelItem.warningBody,
      });
    }
  }

  // OEJTS 1.2
  if (cfg.scoringMode === 'oejts12') {
    for (const q of cfg.questions) {
      if (answers[q.id] === undefined) {
        throw new Error(`Responda todas as questões antes de finalizar (falta questão ${q.order}).`);
      }
    }
    const q = (n: number) => answers[`oejts-${n}`];

    const ie = 30 - q(3) - q(7) - q(11) + q(15) - q(19) + q(23) + q(27) - q(31);
    const sn = 12 + q(4) + q(8) + q(12) + q(16) + q(20) - q(24) - q(28) + q(32);
    const ft = 30 - q(2) + q(6) + q(10) - q(14) - q(18) + q(22) - q(26) - q(30);
    const jp = 18 + q(1) + q(5) - q(9) + q(13) - q(17) + q(21) - q(25) + q(29);

    const eLetter = ie > 24 ? 'E' : 'I';
    const nLetter = sn > 24 ? 'N' : 'S';
    const tLetter = ft > 24 ? 'T' : 'F';
    const pLetter = jp > 24 ? 'P' : 'J';
    const oejtsType = `${eLetter}${nLetter}${tLetter}${pLetter}`;

    const buildAxis = (
      id: string,
      name: string,
      shortName: string,
      raw: number,
      leftPole: string,
      rightPole: string
    ): ComputedDimensionScore => {
      const clamped = Math.max(8, Math.min(40, raw));
      const rightPct = Math.round(((clamped - 8) / 32) * 100);
      const leftPct = 100 - rightPct;
      const dist = Math.abs(rightPct - 50);
      const clarity = dist >= 20 ? 'Clara' : dist >= 9 ? 'Moderada' : 'Equilibrada';
      const dominantLabel =
        rightPct > 50
          ? `${rightPole} (${rightPct}%) · Tendência ${clarity.toLowerCase()}`
          : rightPct < 50
          ? `${leftPole} (${leftPct}%) · Tendência ${clarity.toLowerCase()}`
          : `Equilíbrio central (50% / 50%)`;
      return {
        dimensionId: id,
        name,
        shortName,
        rawScore: raw,
        score: raw,
        minScore: 8,
        maxScore: 40,
        percentage: rightPct,
        bandLabel: dominantLabel,
        bandTone: 'neutral',
        extra: {
          leftPole,
          rightPole,
          leftPct,
          rightPct,
          clarity,
        },
      };
    };

    const dimensions: ComputedDimensionScore[] = [
      buildAxis('ei', 'Introversão (I) vs. Extroversão (E)', 'I / E', ie, 'Introversão (I)', 'Extroversão (E)'),
      buildAxis('sn', 'Sensação (S) vs. Intuição (N)', 'S / N', sn, 'Sensação (S)', 'Intuição (N)'),
      buildAxis('tf', 'Sentimento (F) vs. Pensamento (T)', 'F / T', ft, 'Sentimento (F)', 'Pensamento (T)'),
      buildAxis('jp', 'Julgamento (J) vs. Percepção (P)', 'J / P', jp, 'Julgamento (J)', 'Percepção (P)'),
    ];

    const vals = Object.values(answers);
    const neutralCount = vals.filter((v) => v === 3).length;
    const uniqueVals = new Set(vals).size;
    let oejtsConsistencyNote = 'Padrão de respostas variado e consistente para leitura das preferências.';
    if (uniqueVals <= 1) {
      oejtsConsistencyNote =
        'Todas as respostas foram marcadas no mesmo ponto da escala; o resultado tem baixa diferenciação entre polos.';
    } else if (neutralCount >= 22) {
      oejtsConsistencyNote =
        'Muitas respostas ficaram no ponto neutro (3); a clareza entre os polos pode estar reduzida nesta aplicação.';
    }

    return {
      dimensions,
      overallLabel: `Perfil Tipológico ${oejtsType}`,
      oejtsType,
      oejtsConsistencyNote,
      sentinelAlerts,
    };
  }

  // PC-PTSD-5 (gate + count)
  if (cfg.scoringMode === 'pc_ptsd_5') {
    const traumaAnswer = answers['pc-ptsd-5-trauma'];
    if (traumaAnswer === undefined) {
      throw new Error('Responda à questão inicial sobre exposição a evento traumático.');
    }
    let positiveCount = 0;
    if (traumaAnswer === 1) {
      for (let i = 1; i <= 5; i++) {
        const val = answers[`pc-ptsd-5-${i}`];
        if (val === undefined) {
          throw new Error(`Responda à questão ${i} sobre sintomas no último mês.`);
        }
        if (val >= 1) positiveCount += 1;
      }
    }
    const dim = cfg.dimensions[0];
    const label =
      traumaAnswer === 0
        ? 'Sem relato de exposição prévia (Escore 0)'
        : positiveCount >= 4
        ? `${positiveCount}/5 itens positivos (acima do ponto de corte 4 do VA)`
        : positiveCount === 3
        ? `3/5 itens positivos (limiar sensível 3 do VA · avaliar contexto)`
        : `${positiveCount}/5 itens positivos (abaixo dos cortes 3–4)`;

    return {
      dimensions: [
        {
          dimensionId: dim.id,
          name: dim.name,
          shortName: dim.shortName,
          rawScore: positiveCount,
          score: positiveCount,
          minScore: 0,
          maxScore: 5,
          percentage: Math.round((positiveCount / 5) * 100),
          bandLabel: label,
          bandTone: positiveCount >= 4 ? 'alert' : positiveCount >= 3 ? 'caution' : 'positive',
        },
      ],
      overallScore: positiveCount,
      overallLabel: label,
      sentinelAlerts,
    };
  }

  // ASRS-6
  if (cfg.scoringMode === 'asrs6') {
    let positiveCount = 0;
    for (let i = 1; i <= 6; i++) {
      const val = answers[`asrs6-${i}`];
      if (val === undefined) {
        throw new Error(`Responda todas as 6 questões do ASRS-6 (falta questão ${i}).`);
      }
      const threshold = i <= 3 ? 2 : 3;
      if (val >= threshold) positiveCount += 1;
    }
    const dim = cfg.dimensions[0];
    const band = matchBand(positiveCount, dim.bands);
    return {
      dimensions: [
        {
          dimensionId: dim.id,
          name: dim.name,
          shortName: dim.shortName,
          rawScore: positiveCount,
          score: positiveCount,
          minScore: 0,
          maxScore: 6,
          percentage: Math.round((positiveCount / 6) * 100),
          bandLabel: band?.label,
          bandTone: band?.tone,
        },
      ],
      overallScore: positiveCount,
      overallLabel: band?.label,
      sentinelAlerts,
    };
  }

  // PCL-5 (total + 4 DSM-5 clusters)
  if (cfg.scoringMode === 'pcl5') {
    const answeredAll: number[] = [];
    for (const q of cfg.questions) {
      if (answers[q.id] !== undefined) {
        answeredAll.push(answers[q.id]);
      }
    }
    const minAns = cfg.missingPolicy.minAnswered ?? 16;
    if (answeredAll.length < minAns) {
      throw new Error(`Responda pelo menos ${minAns} de 20 itens para pontuação válida no PCL-5.`);
    }
    const totalRaw = answeredAll.reduce((a, b) => a + b, 0);
    const totalScore =
      answeredAll.length === cfg.questions.length
        ? totalRaw
        : Math.round((totalRaw / answeredAll.length) * cfg.questions.length);

    const dimensions: ComputedDimensionScore[] = cfg.dimensions.map((dim) => {
      let sum = 0;
      let count = 0;
      let itemsGte2 = 0;
      for (const qid of dim.questionIds) {
        const val = answers[qid];
        if (val !== undefined) {
          sum += val;
          count += 1;
          if (val >= 2) itemsGte2 += 1;
        }
      }
      const prorated =
        count === dim.questionIds.length || count === 0
          ? sum
          : Math.round((sum / count) * dim.questionIds.length);
      return {
        dimensionId: dim.id,
        name: dim.name,
        shortName: dim.shortName,
        rawScore: sum,
        score: prorated,
        minScore: dim.minScore,
        maxScore: dim.maxScore,
        percentage: Math.round((prorated / dim.maxScore) * 100),
        bandLabel: `${itemsGte2} item(ns) ≥ 2 (moderado ou mais)`,
        bandTone: itemsGte2 >= (dim.id === 'cluster-d' || dim.id === 'cluster-e' ? 2 : 1) ? 'caution' : 'neutral',
        extra: { clusterPositiveCount: itemsGte2 },
      };
    });

    const meetsClusterRule =
      (dimensions[0].extra?.clusterPositiveCount ?? 0) >= 1 &&
      (dimensions[1].extra?.clusterPositiveCount ?? 0) >= 1 &&
      (dimensions[2].extra?.clusterPositiveCount ?? 0) >= 2 &&
      (dimensions[3].extra?.clusterPositiveCount ?? 0) >= 2;

    const overallLabel =
      totalScore >= 33
        ? `Escore ${totalScore}/80 (acima da faixa provisória 31–33 do VA)`
        : totalScore >= 31
        ? `Escore ${totalScore}/80 (dentro da faixa limítrofe provisória 31–33 do VA)`
        : meetsClusterRule
        ? `Escore ${totalScore}/80 (abaixo de 31, porém preenche critérios mínimos nos 4 clusters)`
        : `Escore ${totalScore}/80 (abaixo da faixa provisória 31–33)`;

    return {
      dimensions,
      overallScore: totalScore,
      overallLabel,
      sentinelAlerts,
    };
  }

  // Generic sum, subscales, and via24
  const dimensions: ComputedDimensionScore[] = cfg.dimensions.map((dim) => {
    let rawSum = 0;
    let answeredCount = 0;

    for (const qid of dim.questionIds) {
      const q = questionMap.get(qid);
      if (!q) continue;
      const scoredVal = scoreQuestionValue(q, answers[qid], cfg.defaultOptions);
      if (scoredVal !== undefined) {
        rawSum += scoredVal;
        answeredCount += 1;
      }
    }

    if (cfg.missingPolicy.strategy === 'require-complete' && answeredCount < dim.questionIds.length) {
      throw new Error(`Responda todas as questões para calcular "${dim.name}".`);
    }
    if (cfg.missingPolicy.strategy === 'prorate') {
      const minRequired = cfg.missingPolicy.minAnswered ?? dim.questionIds.length;
      if (answeredCount < minRequired) {
        throw new Error(
          `São necessárias pelo menos ${minRequired} respostas em "${dim.name}" (respondidas: ${answeredCount}).`
        );
      }
    }

    let baseSum = rawSum;
    if (
      cfg.missingPolicy.strategy === 'prorate' &&
      answeredCount > 0 &&
      answeredCount < dim.questionIds.length
    ) {
      baseSum = Math.round((rawSum / answeredCount) * dim.questionIds.length);
    }

    const mult = dim.multiplier ?? 1;
    const finalScore = baseSum * mult;
    const band = matchBand(finalScore, dim.bands);
    const span = dim.maxScore - dim.minScore;
    const percentage = span > 0 ? Math.round(((finalScore - dim.minScore) / span) * 100) : 0;

    return {
      dimensionId: dim.id,
      name: dim.name,
      shortName: dim.shortName,
      rawScore: rawSum,
      score: finalScore,
      minScore: dim.minScore,
      maxScore: dim.maxScore,
      percentage: Math.max(0, Math.min(100, percentage)),
      bandLabel: band?.label,
      bandTone: band?.tone ?? 'neutral',
    };
  });

  if (cfg.scoringMode === 'via24') {
    const ranked = [...dimensions].sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
    ranked.forEach((d, idx) => {
      d.extra = { ...(d.extra ?? {}), rank: idx + 1 };
      if (idx < 5) {
        d.bandLabel = `${idx + 1}ª Força · Predominante`;
        d.bandTone = 'positive';
      } else if (idx >= ranked.length - 5) {
        d.bandLabel = `${idx + 1}ª Força · Menos evidente`;
        d.bandTone = 'neutral';
      } else {
        d.bandLabel = `${idx + 1}ª Força · Intermediária`;
        d.bandTone = 'neutral';
      }
    });
    const topNames = ranked
      .slice(0, 5)
      .map((r) => r.shortName)
      .join(', ');
    return {
      dimensions: ranked,
      overallLabel: `5 Forças Predominantes: ${topNames}`,
      sentinelAlerts,
    };
  }

  if (dimensions.length === 1) {
    return {
      dimensions,
      overallScore: dimensions[0].score,
      overallLabel: dimensions[0].bandLabel ?? `${dimensions[0].score} pontos`,
      sentinelAlerts,
    };
  }

  // Multi-subscale instruments (BIS/BAS, DASS-21, PHQ-4)
  if (instrument.id === 'inst:dass21:v1') {
    const summary = dimensions.map((d) => `${d.shortName}: ${d.score} (${d.bandLabel?.split(' (')[0] ?? ''})`).join(' · ');
    return {
      dimensions,
      overallLabel: summary,
      sentinelAlerts,
    };
  }

  if (instrument.id === 'inst:phq4:v1') {
    const totalDim = dimensions.find((d) => d.dimensionId === 'total');
    const anx = dimensions.find((d) => d.dimensionId === 'anxiety');
    const dep = dimensions.find((d) => d.dimensionId === 'depression');
    return {
      dimensions,
      overallScore: totalDim?.score,
      overallLabel: `GAD-2: ${anx?.score}/6 · PHQ-2: ${dep?.score}/6 · Total: ${totalDim?.score}/12`,
      sentinelAlerts,
    };
  }

  // BIS/BAS
  const bis = dimensions.find((d) => d.dimensionId === 'bis-anxiety');
  const basDims = dimensions.filter((d) => d.dimensionId !== 'bis-anxiety');
  const topBas = [...basDims].sort((a, b) => b.percentage - a.percentage)[0];
  return {
    dimensions,
    overallLabel: `BIS (Cautela): ${bis?.percentage}% · Maior ativação BAS: ${topBas?.shortName} (${topBas?.percentage}%)`,
    sentinelAlerts,
  };
}
