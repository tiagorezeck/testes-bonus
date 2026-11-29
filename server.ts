import express from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { createServer as createViteServer } from 'vite';
import { CATEGORY_META, INSTRUMENT_CATALOG } from './src/data/catalog.ts';
import { evaluateInstrument } from './src/engine/scoringEngine.ts';
import { generatePersonalizedReport } from './src/engine/reportGenerator.ts';
import { generateCarlosDemoSessions } from './src/data/carlosDemoSeed.ts';
import type {
  AssessmentSessionRecord,
  ProfessionalAccessState,
} from './src/types/psychometrics.ts';

interface PersistentStore {
  sessions: AssessmentSessionRecord[];
  professionalAccess: ProfessionalAccessState;
  carlosSeeded?: boolean;
}

const DATA_DIR = path.resolve(process.cwd(), 'data');
const STORE_PATH = path.resolve(DATA_DIR, 'comet_bonus_store.json');

const DEFAULT_PROF_ACCESS: ProfessionalAccessState = {
  unlocked: false,
  professionalName: '',
  registryType: 'CRP',
  registryNumber: '',
  institution: '',
  acceptedTermsAt: null,
};

async function readStore(): Promise<PersistentStore> {
  let store: PersistentStore;
  try {
    const raw = await fs.readFile(STORE_PATH, 'utf-8');
    const parsed = JSON.parse(raw) as Partial<PersistentStore>;
    store = {
      sessions: Array.isArray(parsed.sessions) ? parsed.sessions : [],
      professionalAccess: parsed.professionalAccess ?? { ...DEFAULT_PROF_ACCESS },
      carlosSeeded: Boolean(parsed.carlosSeeded),
    };
  } catch {
    store = {
      sessions: [],
      professionalAccess: { ...DEFAULT_PROF_ACCESS },
      carlosSeeded: false,
    };
  }

  if (!store.carlosSeeded) {
    const demoSessions = generateCarlosDemoSessions();
    const existingIds = new Set(store.sessions.map((s) => s.sessionId));
    const missingDemo = demoSessions.filter((d) => !existingIds.has(d.sessionId));
    store.sessions = [...store.sessions, ...missingDemo];
    store.carlosSeeded = true;
    await writeStore(store);
  }

  return store;
}

async function writeStore(store: PersistentStore): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(STORE_PATH, JSON.stringify(store, null, 2), 'utf-8');
}

function buildCometIntegrationManifest() {
  return {
    moduleId: 'comet-bonus',
    moduleName: 'COMET BÔNUS',
    moduleVersion: '1.0.0',
    architecture: 'independent-pluggable-module',
    coreTestsDuplicated: false,
    integrationNotes: [
      'Módulo independente preparado para acoplamento à área Bônus do Assessment COMET sem alterações no núcleo original.',
      'WHO-5 integra-se como complemento de bem-estar subjetivo recente ao construto PERMA já existente no Assessment COMET.',
      'HBDI e Dominâncias Cognitivas mantêm-se apenas como referência de integração futura sem duplicação.',
      'Big Five, Big Six, Mini-IPIP6, IPIP-NEO-60, TIPI e Flourishing Scale foram estritamente omitidos conforme diretriz arquitetural.',
    ],
    libraries: [
      {
        id: 'lib:self_knowledge',
        name: 'Biblioteca de Autoconhecimento Psicográfico',
        categories: ['01_identidade', '02_potencial', '03_motivacao', '04_cognicao', '05_autoimagem', '06_relacionamentos'],
        accessLevel: 'public',
      },
      {
        id: 'lib:professional',
        name: 'COMET BÔNUS — Biblioteca Profissional',
        categories: ['07_profissional'],
        accessLevel: 'restricted_professional_gate',
      },
    ],
    instruments: INSTRUMENT_CATALOG.map((inst) => ({
      instrumentId: inst.id,
      code: inst.code,
      title: inst.title,
      library: inst.library,
      categoryId: inst.category,
      status: inst.status,
      chartType: inst.chartType,
      questionCount: inst.dossier.questionCount,
      dimensionIds: inst.activeConfig
        ? inst.activeConfig.dimensions.map((d) => `dim:${inst.code.toLowerCase().replace(/[^a-z0-9]+/g, '_')}:${d.id}`)
        : inst.dossier.evaluatedDimensions.map((name, i) => `dim:${inst.code.toLowerCase().replace(/[^a-z0-9]+/g, '_')}:${i + 1}`),
      itemIdPrefix: inst.activeConfig ? `item:${inst.code.toLowerCase().replace(/[^a-z0-9]+/g, '_')}:*` : null,
      resultContract: `res:${inst.id}:8sections`,
      usageRights: inst.dossier.usageRightsStatus,
    })),
  };
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT ?? 3000);

  app.use(express.json({ limit: '2mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'comet-bonus' });
  });

  app.get('/api/instruments', (_req, res) => {
    res.json({
      categories: CATEGORY_META,
      instruments: INSTRUMENT_CATALOG,
    });
  });

  app.get('/api/instruments/:id', (req, res) => {
    const entry = INSTRUMENT_CATALOG.find((item) => item.id === req.params.id);
    if (!entry) {
      res.status(404).json({ error: 'Instrumento não encontrado no catálogo.' });
      return;
    }
    res.json(entry);
  });

  app.get('/api/professional/status', async (_req, res) => {
    const store = await readStore();
    res.json(store.professionalAccess);
  });

  app.post('/api/professional/unlock', async (req, res) => {
    const body = req.body as Partial<ProfessionalAccessState> & { acceptedTerms?: boolean };
    const professionalName = String(body.professionalName ?? '').trim();
    const registryNumber = String(body.registryNumber ?? '').trim();
    const institution = String(body.institution ?? '').trim();
    const registryType = body.registryType ?? 'CRP';
    const acceptedTerms = Boolean(body.acceptedTerms);

    if (professionalName.length < 3) {
      res.status(400).json({ error: 'Informe o nome completo do profissional responsável.' });
      return;
    }
    if (registryNumber.length < 3) {
      res.status(400).json({ error: 'Informe o número de registro profissional ou vínculo institucional.' });
      return;
    }
    if (!acceptedTerms) {
      res.status(400).json({
        error: 'É obrigatório aceitar o termo ético de uso não diagnóstico para acessar a Biblioteca Profissional.',
      });
      return;
    }

    const allowedRegistryTypes: ProfessionalAccessState['registryType'][] = [
      'CRP',
      'CRM',
      'COREN',
      'CREFITO',
      'PESQUISA',
      'OUTRO',
    ];
    const normalizedType = allowedRegistryTypes.includes(registryType) ? registryType : 'OUTRO';

    const store = await readStore();
    store.professionalAccess = {
      unlocked: true,
      professionalName,
      registryType: normalizedType,
      registryNumber,
      institution,
      acceptedTermsAt: new Date().toISOString(),
    };
    await writeStore(store);
    res.json(store.professionalAccess);
  });

  app.post('/api/professional/lock', async (_req, res) => {
    const store = await readStore();
    store.professionalAccess = { ...DEFAULT_PROF_ACCESS };
    await writeStore(store);
    res.json(store.professionalAccess);
  });

  app.get('/api/sessions', async (_req, res) => {
    const store = await readStore();
    res.json({ sessions: store.sessions });
  });

  app.get('/api/sessions/:sessionId', async (req, res) => {
    const store = await readStore();
    const found = store.sessions.find((s) => s.sessionId === req.params.sessionId);
    if (!found) {
      res.status(404).json({ error: 'Sessão de avaliação não encontrada.' });
      return;
    }
    res.json(found);
  });

  app.post('/api/sessions', async (req, res) => {
    const body = req.body as {
      instrumentId?: string;
      respondentName?: string;
      answers?: Record<string, number>;
    };

    const instrumentId = String(body.instrumentId ?? '').trim();
    const respondentName = String(body.respondentName ?? '').trim() || 'Participante';
    const answers = body.answers && typeof body.answers === 'object' ? body.answers : {};

    const instrument = INSTRUMENT_CATALOG.find((item) => item.id === instrumentId);
    if (!instrument) {
      res.status(404).json({ error: 'Instrumento inválido ou não cadastrado.' });
      return;
    }

    if (!instrument.activeConfig) {
      res.status(400).json({
        error: `O instrumento "${instrument.code}" está marcado como "${instrument.statusLabel}" e ainda não está liberado para aplicação.`,
      });
      return;
    }

    const store = await readStore();
    if (instrument.library === 'professional' && !store.professionalAccess.unlocked) {
      res.status(403).json({
        error: 'Acesso restrito: habilite o Modo Profissional e aceite o termo ético antes de aplicar este instrumento.',
      });
      return;
    }

    try {
      const scoring = evaluateInstrument(instrument, answers);
      const report = generatePersonalizedReport(instrument, scoring);

      const session: AssessmentSessionRecord = {
        sessionId: `ses_${crypto.randomUUID().slice(0, 12)}`,
        instrumentId: instrument.id,
        instrumentCode: instrument.code,
        instrumentTitle: instrument.title,
        library: instrument.library,
        respondentName,
        professionalContext:
          instrument.library === 'professional' && store.professionalAccess.unlocked
            ? {
                professionalName: store.professionalAccess.professionalName,
                registryId: `${store.professionalAccess.registryType} ${store.professionalAccess.registryNumber}`,
              }
            : undefined,
        createdAt: new Date().toISOString(),
        answers,
        overallScore: scoring.overallScore,
        overallLabel: scoring.overallLabel,
        oejtsType: scoring.oejtsType,
        oejtsConsistencyNote: scoring.oejtsConsistencyNote,
        dimensions: scoring.dimensions,
        report,
      };

      store.sessions.unshift(session);
      if (store.sessions.length > 200) {
        store.sessions = store.sessions.slice(0, 200);
      }
      await writeStore(store);

      res.status(201).json(session);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao processar pontuação do instrumento.';
      res.status(400).json({ error: message });
    }
  });

  app.post('/api/demo/carlos/restore', async (_req, res) => {
    const store = await readStore();
    const demoSessions = generateCarlosDemoSessions();
    const demoIds = new Set(demoSessions.map((d) => d.sessionId));
    const nonDemo = store.sessions.filter((s) => !demoIds.has(s.sessionId));
    store.sessions = [...nonDemo, ...demoSessions];
    store.carlosSeeded = true;
    await writeStore(store);
    res.json({ sessions: store.sessions });
  });

  app.delete('/api/sessions/:sessionId', async (req, res) => {
    const store = await readStore();
    const before = store.sessions.length;
    store.sessions = store.sessions.filter((s) => s.sessionId !== req.params.sessionId);
    if (store.sessions.length === before) {
      res.status(404).json({ error: 'Sessão não encontrada.' });
      return;
    }
    await writeStore(store);
    res.json({ deleted: true, sessionId: req.params.sessionId });
  });

  app.get('/api/comet-integration/manifest', (_req, res) => {
    res.json(buildCometIntegrationManifest());
  });

  // Vite dev middleware or production static assets
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);

    app.use('*', async (req, res, next) => {
      if (req.originalUrl.startsWith('/api')) {
        next();
        return;
      }
      try {
        const indexPath = path.resolve(process.cwd(), 'index.html');
        let html = await fs.readFile(indexPath, 'utf-8');
        html = await vite.transformIndexHtml(req.originalUrl, html);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(html);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (req, res, next) => {
      if (req.originalUrl.startsWith('/api')) {
        next();
        return;
      }
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`COMET BÔNUS server running at http://localhost:${PORT}`);
  });
}

startServer();
