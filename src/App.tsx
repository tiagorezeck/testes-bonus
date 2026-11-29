import { useEffect, useMemo, useState } from 'react';
import { TopNav, type ActiveRoute } from './components/TopNav.tsx';
import { WorkspaceToolbar } from './components/WorkspaceToolbar.tsx';
import { LibraryOverview } from './components/LibraryOverview.tsx';
import { InstrumentRunner } from './components/InstrumentRunner.tsx';
import { Report16x9View } from './components/Report16x9View.tsx';
import { CatalogDossierView } from './components/CatalogDossierView.tsx';
import { HistoryView } from './components/HistoryView.tsx';
import { CometIntegrationView } from './components/CometIntegrationView.tsx';
import { ProfessionalGateModal } from './components/ProfessionalGateModal.tsx';
import { DossierDrawer } from './components/DossierDrawer.tsx';
import { INSTRUMENT_CATALOG } from './data/catalog.ts';
import {
  CARLOS_AVATAR_NAME,
  generateCarlosDemoSessions,
} from './data/carlosDemoSeed.ts';
import type {
  AssessmentSessionRecord,
  InstrumentCatalogEntry,
  ProfessionalAccessState,
} from './types/psychometrics.ts';

const DEFAULT_ACCESS: ProfessionalAccessState = {
  unlocked: false,
  professionalName: '',
  registryType: 'CRP',
  registryNumber: '',
  institution: '',
  acceptedTermsAt: null,
};

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    }
    return 'dark';
  });

  const [activeRoute, setActiveRoute] = useState<ActiveRoute>('self_knowledge');
  const [instruments, setInstruments] = useState<InstrumentCatalogEntry[]>(INSTRUMENT_CATALOG);
  const [sessions, setSessions] = useState<AssessmentSessionRecord[]>([]);
  const [professionalAccess, setProfessionalAccess] =
    useState<ProfessionalAccessState>(DEFAULT_ACCESS);

  const [activeInstrument, setActiveInstrument] = useState<InstrumentCatalogEntry | null>(null);
  const [activeSession, setActiveSession] = useState<AssessmentSessionRecord | null>(null);
  const [dossierInstrument, setDossierInstrument] = useState<InstrumentCatalogEntry | null>(null);
  const [gateModalOpen, setGateModalOpen] = useState(false);

  // Sync Tailwind dark class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  // Load initial catalog, professional gate status, and persisted sessions from Express API
  useEffect(() => {
    let mounted = true;
    async function bootstrap() {
      try {
        const [instRes, profRes, sesRes] = await Promise.all([
          fetch('/api/instruments'),
          fetch('/api/professional/status'),
          fetch('/api/sessions'),
        ]);
        if (!mounted) return;
        if (instRes.ok) {
          const data = (await instRes.json()) as { instruments?: InstrumentCatalogEntry[] };
          if (Array.isArray(data.instruments) && data.instruments.length > 0) {
            setInstruments(data.instruments);
          }
        }
        if (profRes.ok) {
          const prof = (await profRes.json()) as ProfessionalAccessState;
          setProfessionalAccess(prof);
        }
        if (sesRes.ok) {
          const sesData = (await sesRes.json()) as { sessions?: AssessmentSessionRecord[] };
          if (Array.isArray(sesData.sessions)) {
            setSessions(sesData.sessions);
          }
        }
      } catch {
        // Fallback gracefully to bundled INSTRUMENT_CATALOG + Carlos demo if offline
        setSessions(generateCarlosDemoSessions());
      }
    }
    bootstrap();
    return () => {
      mounted = false;
    };
  }, []);

  const carlosSessionsByInstrument = useMemo(() => {
    const map = new Map<string, AssessmentSessionRecord>();
    for (const ses of sessions) {
      if (ses.respondentName === CARLOS_AVATAR_NAME && !map.has(ses.instrumentId)) {
        map.set(ses.instrumentId, ses);
      }
    }
    return map;
  }, [sessions]);

  const instrumentMap = useMemo(
    () => new Map(instruments.map((i) => [i.id, i])),
    [instruments]
  );

  const activeInstrumentCount = useMemo(
    () => instruments.filter((i) => Boolean(i.activeConfig)).length,
    [instruments]
  );

  function handleNavigate(route: ActiveRoute) {
    setActiveInstrument(null);
    setActiveSession(null);
    setActiveRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleStartInstrument(inst: InstrumentCatalogEntry) {
    if (inst.library === 'professional' && !professionalAccess.unlocked) {
      setGateModalOpen(true);
      return;
    }
    setActiveSession(null);
    setActiveInstrument(inst);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function handleSubmitAnswers(payload: {
    instrumentId: string;
    respondentName: string;
    answers: Record<string, number>;
  }) {
    const res = await fetch('/api/sessions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const body = await res.json();
    if (!res.ok) {
      throw new Error(body.error ?? 'Falha ao salvar e gerar relatório.');
    }
    const created = body as AssessmentSessionRecord;
    setSessions((prev) => [created, ...prev]);
    setActiveInstrument(null);
    setActiveSession(created);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function handleUnlockProfessional(payload: {
    professionalName: string;
    registryType: ProfessionalAccessState['registryType'];
    registryNumber: string;
    institution: string;
    acceptedTerms: boolean;
  }) {
    const res = await fetch('/api/professional/unlock', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const body = await res.json();
    if (!res.ok) {
      throw new Error(body.error ?? 'Erro ao validar acesso profissional.');
    }
    setProfessionalAccess(body as ProfessionalAccessState);
  }

  async function handleLockProfessional() {
    const res = await fetch('/api/professional/lock', { method: 'POST' });
    if (res.ok) {
      const data = (await res.json()) as ProfessionalAccessState;
      setProfessionalAccess(data);
      if (activeInstrument?.library === 'professional') {
        setActiveInstrument(null);
      }
    }
  }

  async function handleDeleteSession(sessionId: string) {
    const res = await fetch(`/api/sessions/${sessionId}`, { method: 'DELETE' });
    if (res.ok) {
      setSessions((prev) => prev.filter((s) => s.sessionId !== sessionId));
      if (activeSession?.sessionId === sessionId) {
        setActiveSession(null);
      }
    }
  }

  async function handleRestoreCarlosDemo() {
    const res = await fetch('/api/demo/carlos/restore', { method: 'POST' });
    if (res.ok) {
      const data = (await res.json()) as { sessions?: AssessmentSessionRecord[] };
      if (Array.isArray(data.sessions)) {
        setSessions(data.sessions);
      }
    }
  }

  const activeSessionInstrument = activeSession
    ? instrumentMap.get(activeSession.instrumentId)
    : undefined;

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-slate-900 dark:bg-[#0B0D10] dark:text-slate-100">
      <TopNav
        activeRoute={activeRoute}
        onNavigate={handleNavigate}
        professionalAccess={professionalAccess}
        onOpenProfessionalGate={() => setGateModalOpen(true)}
      />

      <WorkspaceToolbar
        activeRoute={activeRoute}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        sessionCount={sessions.length}
        activeInstrumentCount={activeInstrumentCount}
        totalCatalogCount={instruments.length}
      />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {activeSession && activeSessionInstrument ? (
          <Report16x9View
            session={activeSession}
            instrument={activeSessionInstrument}
            onBack={() => setActiveSession(null)}
            onInspectDossier={() => setDossierInstrument(activeSessionInstrument)}
            onRetake={() => {
              setActiveSession(null);
              handleStartInstrument(activeSessionInstrument);
            }}
          />
        ) : activeInstrument ? (
          <InstrumentRunner
            instrument={activeInstrument}
            onCancel={() => setActiveInstrument(null)}
            onInspectDossier={() => setDossierInstrument(activeInstrument)}
            onSubmitAnswers={handleSubmitAnswers}
          />
        ) : activeRoute === 'self_knowledge' ? (
          <LibraryOverview
            library="self_knowledge"
            instruments={instruments}
            professionalAccess={professionalAccess}
            carlosSessionsByInstrument={carlosSessionsByInstrument}
            onStartInstrument={handleStartInstrument}
            onInspectDossier={(inst) => setDossierInstrument(inst)}
            onOpenDemoReport={(ses) => {
              setActiveSession(ses);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenHistory={() => handleNavigate('history')}
            onOpenProfessionalGate={() => setGateModalOpen(true)}
          />
        ) : activeRoute === 'professional' ? (
          <LibraryOverview
            library="professional"
            instruments={instruments}
            professionalAccess={professionalAccess}
            carlosSessionsByInstrument={carlosSessionsByInstrument}
            onStartInstrument={handleStartInstrument}
            onInspectDossier={(inst) => setDossierInstrument(inst)}
            onOpenDemoReport={(ses) => {
              setActiveSession(ses);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenHistory={() => handleNavigate('history')}
            onOpenProfessionalGate={() => setGateModalOpen(true)}
          />
        ) : activeRoute === 'catalog' ? (
          <CatalogDossierView
            instruments={instruments}
            onInspectDossier={(inst) => setDossierInstrument(inst)}
          />
        ) : activeRoute === 'history' ? (
          <HistoryView
            sessions={sessions}
            instruments={instruments}
            onOpenReport={(ses) => {
              setActiveSession(ses);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onDeleteSession={handleDeleteSession}
            onRestoreCarlosDemo={handleRestoreCarlosDemo}
          />
        ) : (
          <CometIntegrationView />
        )}
      </main>

      <ProfessionalGateModal
        isOpen={gateModalOpen}
        accessState={professionalAccess}
        onClose={() => setGateModalOpen(false)}
        onUnlock={handleUnlockProfessional}
        onLock={handleLockProfessional}
      />

      <DossierDrawer
        instrument={dossierInstrument}
        onClose={() => setDossierInstrument(null)}
        onStartAssessment={(inst) => handleStartInstrument(inst)}
      />
    </div>
  );
}
