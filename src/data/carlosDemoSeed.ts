import { INSTRUMENT_CATALOG } from './catalog.ts';
import { evaluateInstrument } from '../engine/scoringEngine.ts';
import { generatePersonalizedReport } from '../engine/reportGenerator.ts';
import type {
  AssessmentSessionRecord,
  InstrumentCatalogEntry,
} from '../types/psychometrics.ts';

export const CARLOS_AVATAR_NAME = 'Carlos Algusto Silva';
export const CARLOS_AVATAR_IMAGE = '/src/assets/images/carlos_algusto_silva_1795911699531.jpg';
export const CARLOS_AVATAR_ROLE = 'Perfil Demonstrativo · 34 anos · Coordenador de Projetos';

function buildCarlosAnswersForInstrument(inst: InstrumentCatalogEntry): Record<string, number> {
  const cfg = inst.activeConfig;
  if (!cfg) return {};

  switch (inst.id) {
    case 'inst:oejts12:v1': {
      // Perfil realista tendendo a INTJ (Introversão moderada, Intuição clara, Pensamento claro, Julgamento moderado)
      const map: Record<number, number> = {
        1: 2, 2: 2, 3: 4, 4: 4, 5: 2, 6: 4, 7: 4, 8: 4,
        9: 4, 10: 5, 11: 4, 12: 4, 13: 2, 14: 2, 15: 2, 16: 4,
        17: 4, 18: 2, 19: 3, 20: 4, 21: 2, 22: 4, 23: 2, 24: 2,
        25: 4, 26: 2, 27: 2, 28: 2, 29: 2, 30: 2, 31: 4, 32: 4,
      };
      const out: Record<string, number> = {};
      for (const q of cfg.questions) {
        out[q.id] = map[q.order] ?? 3;
      }
      return out;
    }

    case 'inst:ipip_via_r:v1': {
      // Diferencia forças para gerar ranking natural (Top 5: Curiosidade, Pensamento Crítico, Perseverança, Criatividade, Integridade)
      const targetLevels: Record<string, number> = {
        curiosity: 5,
        judgment: 5,
        perseverance: 5,
        creativity: 4,
        integrity: 4,
        'love-of-learning': 4,
        perspective: 4,
        prudence: 4,
        'self-regulation': 4,
        leadership: 4,
        'citizenship-teamwork': 4,
        'equity-fairness': 4,
        gratitude: 3,
        'hope-optimism': 3,
        kindness: 3,
        'social-intelligence': 3,
        valor: 3,
        'appreciation-of-beauty': 3,
        'humor-playfulness': 3,
        'modesty-humility': 3,
        zest: 3,
        'capacity-for-love': 3,
        'forgiveness-mercy': 2,
        spirituality: 2,
      };
      const out: Record<string, number> = {};
      cfg.questions.forEach((q, idx) => {
        const level = targetLevels[q.dimensionId ?? ''] ?? 3;
        // Pequena variação natural entre itens da mesma força
        const base = idx % 3 === 0 && level > 2 ? level - 1 : level;
        out[q.id] = q.reverseScored ? 6 - base : base;
      });
      return out;
    }

    case 'inst:ipip_bis_bas:v1': {
      const targetByDim: Record<string, number> = {
        'bis-anxiety': 4,
        'bas-drive': 4,
        'bas-fun-seeking': 3,
        'bas-reward-responsiveness': 4,
      };
      const out: Record<string, number> = {};
      cfg.questions.forEach((q, idx) => {
        const base = targetByDim[q.dimensionId ?? ''] ?? 3;
        const adjusted = idx % 2 === 0 && base > 2 ? base - 1 : base;
        out[q.id] = q.reverseScored ? 6 - adjusted : adjusted;
      });
      return out;
    }

    case 'inst:who5:v1':
      // Soma bruta = 16 -> 16 * 4 = 64/100 (Bem-estar preservado)
      return {
        'who5-1': 3,
        'who5-2': 3,
        'who5-3': 3,
        'who5-4': 3,
        'who5-5': 4,
      };

    case 'inst:phq9:v1':
      // Soma = 7 (Leve), Item 9 = 0 (sem alerta crítico)
      return {
        'phq9-1': 1, 'phq9-2': 1, 'phq9-3': 2, 'phq9-4': 2,
        'phq9-5': 0, 'phq9-6': 0, 'phq9-7': 1, 'phq9-8': 0, 'phq9-9': 0,
      };

    case 'inst:phq8:v1':
      return {
        'phq8-1': 1, 'phq8-2': 1, 'phq8-3': 2, 'phq8-4': 2,
        'phq8-5': 0, 'phq8-6': 0, 'phq8-7': 1, 'phq8-8': 0,
      };

    case 'inst:phq4:v1':
      // GAD-2 = 3 (limiar de atenção), PHQ-2 = 2
      return {
        'phq4-1': 2, 'phq4-2': 1, 'phq4-3': 1, 'phq4-4': 1,
      };

    case 'inst:phq15:v1': {
      // Soma = 6 (Baixo); item 4 opcional omitido
      const out: Record<string, number> = {};
      cfg.questions.forEach((q) => {
        if (q.optional) return;
        if (q.order === 3 || q.order === 12 || q.order === 14 || q.order === 15) {
          out[q.id] = 1;
        } else if (q.order === 2) {
          out[q.id] = 2;
        } else {
          out[q.id] = 0;
        }
      });
      return out;
    }

    case 'inst:gad7:v1':
      // Soma = 8 (Leve)
      return {
        'gad7-1': 2, 'gad7-2': 1, 'gad7-3': 2, 'gad7-4': 1,
        'gad7-5': 1, 'gad7-6': 1, 'gad7-7': 0,
      };

    case 'inst:dass21:v1': {
      // Depressão bruta 5 (x2 = 10 Leve), Ansiedade bruta 4 (x2 = 8 Leve), Estresse bruto 10 (x2 = 20 Moderado)
      const depIds = new Set(['dass21-3', 'dass21-5', 'dass21-10', 'dass21-13', 'dass21-16', 'dass21-17', 'dass21-21']);
      const anxIds = new Set(['dass21-2', 'dass21-4', 'dass21-7', 'dass21-9', 'dass21-15', 'dass21-19', 'dass21-20']);
      const out: Record<string, number> = {};
      let dIdx = 0;
      let aIdx = 0;
      let sIdx = 0;
      for (const q of cfg.questions) {
        if (depIds.has(q.id)) {
          out[q.id] = dIdx < 5 ? 1 : 0;
          dIdx++;
        } else if (anxIds.has(q.id)) {
          out[q.id] = aIdx < 4 ? 1 : 0;
          aIdx++;
        } else {
          out[q.id] = sIdx < 3 ? 2 : sIdx < 7 ? 1 : 0;
          sIdx++;
        }
      }
      return out;
    }

    case 'inst:cesd:v1': {
      // Total ~14 (< 16)
      const out: Record<string, number> = {};
      cfg.questions.forEach((q, idx) => {
        if (q.reverseScored) {
          // Resposta positiva (2 ou 3 na escala) resulta em 1 ou 0 após inversão
          out[q.id] = idx % 2 === 0 ? 2 : 3;
        } else {
          out[q.id] = idx < 10 ? 1 : 0;
        }
      });
      return out;
    }

    case 'inst:k10:v1':
      // Soma = 21 (Leve: 20-24)
      return {
        'k10-1': 3, 'k10-2': 2, 'k10-3': 2, 'k10-4': 2, 'k10-5': 3,
        'k10-6': 2, 'k10-7': 2, 'k10-8': 2, 'k10-9': 1, 'k10-10': 2,
      };

    case 'inst:k6:v1':
      // Soma = 7 (Moderado: 5-12)
      return {
        'k6-1': 2, 'k6-2': 1, 'k6-3': 1, 'k6-4': 1, 'k6-5': 1, 'k6-6': 1,
      };

    case 'inst:gds15:v1': {
      // Total = 2 (Normal: 0-5), respeitando itens invertidos (1, 5, 7, 11, 13 -> "1" = Sim positivo mantém 0)
      const out: Record<string, number> = {};
      cfg.questions.forEach((q) => {
        if (q.reverseScored) {
          out[q.id] = q.order === 5 ? 0 : 1; // só item 5 pontua 1
        } else {
          out[q.id] = q.order === 2 ? 1 : 0; // só item 2 pontua 1
        }
      });
      return out;
    }

    case 'inst:pc_ptsd_5:v1':
      // Exposição prévia = 1 (Sim), 1 sintoma positivo (abaixo dos cortes 3-4)
      return {
        'pc-ptsd-5-trauma': 1,
        'pc-ptsd-5-1': 0,
        'pc-ptsd-5-2': 0,
        'pc-ptsd-5-3': 1,
        'pc-ptsd-5-4': 0,
        'pc-ptsd-5-5': 0,
      };

    case 'inst:pcl5:v1': {
      // Total = 19/80 (abaixo de 31-33)
      const out: Record<string, number> = {};
      cfg.questions.forEach((q, idx) => {
        if (idx === 0 || idx === 5 || idx === 16 || idx === 19) out[q.id] = 2;
        else if (idx % 2 === 0 && idx < 18) out[q.id] = 1;
        else out[q.id] = 0;
      });
      return out;
    }

    case 'inst:asrs6:v1':
      // 3 de 6 positivos (abaixo do corte >= 4)
      return {
        'asrs6-1': 2, // positivo (>=2)
        'asrs6-2': 2, // positivo (>=2)
        'asrs6-3': 1, // negativo (<2)
        'asrs6-4': 2, // negativo (<3)
        'asrs6-5': 3, // positivo (>=3)
        'asrs6-6': 2, // negativo (<3)
      };

    case 'inst:audit:v1':
      // Soma = 4 (Zona I - Baixo risco 0-7)
      return {
        'audit-1': 2, 'audit-2': 1, 'audit-3': 1, 'audit-4': 0, 'audit-5': 0,
        'audit-6': 0, 'audit-7': 0, 'audit-8': 0, 'audit-9': 0, 'audit-10': 0,
      };

    default:
      return {};
  }
}

export function generateCarlosDemoSessions(): AssessmentSessionRecord[] {
  const activeInstruments = INSTRUMENT_CATALOG.filter((i) => Boolean(i.activeConfig));
  const baseTimestamp = new Date('2026-11-27T14:00:00.000Z').getTime();

  return activeInstruments.map((inst, index) => {
    const answers = buildCarlosAnswersForInstrument(inst);
    const scoring = evaluateInstrument(inst, answers);
    const report = generatePersonalizedReport(inst, scoring);

    return {
      sessionId: `ses_carlos_${inst.code.toLowerCase().replace(/[^a-z0-9]+/g, '_')}`,
      instrumentId: inst.id,
      instrumentCode: inst.code,
      instrumentTitle: inst.title,
      library: inst.library,
      respondentName: CARLOS_AVATAR_NAME,
      professionalContext:
        inst.library === 'professional'
          ? {
              professionalName: 'Dra. Helena Vasconcelos (Exemplo)',
              registryId: 'CRP 06/98421',
            }
          : undefined,
      createdAt: new Date(baseTimestamp + index * 18 * 60 * 1000).toISOString(),
      answers,
      overallScore: scoring.overallScore,
      overallLabel: scoring.overallLabel,
      oejtsType: scoring.oejtsType,
      oejtsConsistencyNote: scoring.oejtsConsistencyNote,
      dimensions: scoring.dimensions,
      report,
    };
  });
}
