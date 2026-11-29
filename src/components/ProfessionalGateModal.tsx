import { useState, type FormEvent } from 'react';
import { Lock, ShieldAlert, ShieldCheck, X } from 'lucide-react';
import type { ProfessionalAccessState } from '../types/psychometrics.ts';

interface ProfessionalGateModalProps {
  isOpen: boolean;
  accessState: ProfessionalAccessState;
  onClose: () => void;
  onUnlock: (payload: {
    professionalName: string;
    registryType: ProfessionalAccessState['registryType'];
    registryNumber: string;
    institution: string;
    acceptedTerms: boolean;
  }) => Promise<void>;
  onLock: () => Promise<void>;
}

export function ProfessionalGateModal({
  isOpen,
  accessState,
  onClose,
  onUnlock,
  onLock,
}: ProfessionalGateModalProps) {
  const [professionalName, setProfessionalName] = useState(accessState.professionalName || '');
  const [registryType, setRegistryType] = useState<ProfessionalAccessState['registryType']>(
    accessState.registryType || 'CRP'
  );
  const [registryNumber, setRegistryNumber] = useState(accessState.registryNumber || '');
  const [institution, setInstitution] = useState(accessState.institution || '');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await onUnlock({
        professionalName,
        registryType,
        registryNumber,
        institution,
        acceptedTerms,
      });
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Não foi possível validar o acesso profissional.');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleLockOut() {
    setSubmitting(true);
    setError(null);
    try {
      await onLock();
      onClose();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="prof-gate-title"
    >
      <div className="w-full max-w-xl rounded-lg border border-slate-200 bg-white shadow-2xl dark:border-white/15 dark:bg-[#14171D]">
        <div className="flex items-start justify-between border-b border-slate-200 px-6 py-4 dark:border-white/10">
          <div>
            <h2
              id="prof-gate-title"
              className="font-display text-base font-bold text-slate-900 dark:text-slate-100"
            >
              Controle de Acesso — Biblioteca Profissional
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              COMET BÔNUS · Requisitos éticos, técnicos e de rastreamento não diagnóstico
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela"
            className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-white/10 dark:hover:text-slate-200"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {accessState.unlocked ? (
          <div className="space-y-5 p-6">
            <div className="rounded-md border border-emerald-500/30 bg-emerald-500/10 p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                <ShieldCheck className="h-4 w-4" />
                <span>Sessão Profissional Habilitada</span>
              </div>
              <dl className="mt-3 space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                <div>
                  <span className="text-slate-500 dark:text-slate-400">Responsável técnico: </span>
                  <strong className="font-medium">{accessState.professionalName}</strong>
                </div>
                <div>
                  <span className="text-slate-500 dark:text-slate-400">Registro / Vínculo: </span>
                  <strong className="font-mono font-medium">
                    {accessState.registryType} {accessState.registryNumber}
                  </strong>
                </div>
                {accessState.institution && (
                  <div>
                    <span className="text-slate-500 dark:text-slate-400">Instituição: </span>
                    <span>{accessState.institution}</span>
                  </div>
                )}
                {accessState.acceptedTermsAt && (
                  <div>
                    <span className="text-slate-500 dark:text-slate-400">Termo aceito em: </span>
                    <span className="font-mono">
                      {new Date(accessState.acceptedTermsAt).toLocaleString('pt-BR')}
                    </span>
                  </div>
                )}
              </dl>
            </div>

            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={handleLockOut}
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-md border border-red-500/30 px-4 py-2 text-xs font-semibold text-red-600 hover:bg-red-500/10 dark:text-red-400"
              >
                <Lock className="h-3.5 w-3.5" />
                <span>Bloquear Biblioteca Profissional</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="rounded-md bg-[#F97316] px-4 py-2 text-xs font-semibold text-white hover:bg-[#EA580C]"
              >
                Continuar
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 p-6">
            <div className="rounded-md border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs leading-relaxed text-amber-900 dark:text-amber-200">
              <div className="mb-1 flex items-center gap-2 font-semibold">
                <ShieldAlert className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                <span>Separação de Finalidade e Limitação Técnica</span>
              </div>
              Os instrumentos da Biblioteca Profissional destinam-se exclusivamente à triagem, acompanhamento e apoio à decisão clínica ou pesquisa aplicada. Nenhum escore desta área substitui entrevista diagnóstica, exame clínico ou legislação dos conselhos profissionais (CFP/CFM).
            </div>

            {error && (
              <div className="rounded-md border border-red-500/40 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-700 dark:text-red-300">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                  Nome completo do profissional ou pesquisador *
                </label>
                <input
                  type="text"
                  required
                  value={professionalName}
                  onChange={(e) => setProfessionalName(e.target.value)}
                  placeholder="Ex.: Dra. Mariana Ferreira"
                  className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#F97316] focus:outline-none dark:border-white/15 dark:bg-[#0B0D10] dark:text-slate-100"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                  Conselho / Categoria *
                </label>
                <select
                  value={registryType}
                  onChange={(e) =>
                    setRegistryType(e.target.value as ProfessionalAccessState['registryType'])
                  }
                  className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#F97316] focus:outline-none dark:border-white/15 dark:bg-[#0B0D10] dark:text-slate-100"
                >
                  <option value="CRP">CRP (Psicologia)</option>
                  <option value="CRM">CRM (Medicina)</option>
                  <option value="COREN">COREN (Enfermagem)</option>
                  <option value="CREFITO">CREFITO (Terapia Ocupacional / Fisio)</option>
                  <option value="PESQUISA">Pesquisa Acadêmica / CEP</option>
                  <option value="OUTRO">Outro Profissional de Saúde</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                  Número do registro ou vínculo *
                </label>
                <input
                  type="text"
                  required
                  value={registryNumber}
                  onChange={(e) => setRegistryNumber(e.target.value)}
                  placeholder="Ex.: 06/123456"
                  className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#F97316] focus:outline-none dark:border-white/15 dark:bg-[#0B0D10] dark:text-slate-100"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                  Clínica, serviço ou instituição (opcional)
                </label>
                <input
                  type="text"
                  value={institution}
                  onChange={(e) => setInstitution(e.target.value)}
                  placeholder="Ex.: Núcleo de Atenção Psicossocial / Consultório"
                  className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#F97316] focus:outline-none dark:border-white/15 dark:bg-[#0B0D10] dark:text-slate-100"
                />
              </div>
            </div>

            <label className="flex cursor-pointer items-start gap-2.5 rounded-md border border-slate-200 p-3 text-xs leading-relaxed text-slate-700 dark:border-white/10 dark:text-slate-300">
              <input
                type="checkbox"
                checked={acceptedTerms}
                onChange={(e) => setAcceptedTerms(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-[#F97316]"
              />
              <span>
                Declaro estar habilitado(a) para interpretar instrumentos de triagem quantitativa, respeitando seus pontos de corte, adaptações PT-BR, sigilo do participante e dever de encaminhamento diante de sinais de alerta clínico (ex.: item 9 do PHQ-9).
              </span>
            </label>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-md border border-slate-200 px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/5"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="rounded-md bg-[#F97316] px-4 py-2 text-xs font-semibold text-white hover:bg-[#EA580C] disabled:opacity-60"
              >
                {submitting ? 'Validando...' : 'Habilitar Biblioteca Profissional'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
