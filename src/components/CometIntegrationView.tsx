import { useEffect, useState } from 'react';
import { Download } from 'lucide-react';

interface ManifestInstrument {
  instrumentId: string;
  code: string;
  title: string;
  library: string;
  categoryId: string;
  status: string;
  chartType: string;
  questionCount: number;
  dimensionIds: string[];
  resultContract: string;
}

interface CometManifest {
  moduleId: string;
  moduleName: string;
  moduleVersion: string;
  architecture: string;
  coreTestsDuplicated: boolean;
  integrationNotes: string[];
  instruments: ManifestInstrument[];
}

export function CometIntegrationView() {
  const [manifest, setManifest] = useState<CometManifest | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch('/api/comet-integration/manifest')
      .then((res) => res.json())
      .then((data: CometManifest) => {
        if (active) setManifest(data);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  function downloadManifestJson() {
    if (!manifest) return;
    const blob = new Blob([JSON.stringify(manifest, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'comet-bonus-integration-manifest.json';
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6">
      <section className="rounded-lg border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-[#14171D]">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl space-y-2">
            <div className="text-xs font-semibold tracking-wide text-[#EA580C] uppercase dark:text-[#F97316]">
              Contrato de Acoplamento Futuro · Área Bônus
            </div>
            <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Arquitetura de Integração com o Assessment COMET
            </h1>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              O COMET BÔNUS opera de maneira autônoma e expõe identificadores versionados únicos (<span className="font-mono">inst:*</span>, <span className="font-mono">dim:*</span>, <span className="font-mono">item:*</span>, <span className="font-mono">res:*</span>) para futura incorporação à área Bônus do sistema principal sem alterar ou duplicar os 20 testes originais.
            </p>
          </div>

          <button
            type="button"
            disabled={!manifest}
            onClick={downloadManifestJson}
            className="inline-flex items-center gap-2 rounded-md bg-[#F97316] px-4 py-2 text-xs font-semibold text-white hover:bg-[#EA580C] disabled:opacity-50"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Baixar Manifesto JSON</span>
          </button>
        </div>

        {manifest && (
          <ul className="mt-5 grid grid-cols-1 gap-3 border-t border-slate-200 pt-5 text-xs text-slate-700 md:grid-cols-2 dark:border-white/10 dark:text-slate-300">
            {manifest.integrationNotes.map((note, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2 rounded-md border border-slate-200/80 bg-slate-50 p-3 dark:border-white/10 dark:bg-[#0B0D10]"
              >
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-xs bg-[#F97316]" />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-white/10 dark:bg-[#14171D]">
        <div className="border-b border-slate-200 px-6 py-4 dark:border-white/10">
          <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">
            Mapa de Identificadores e Contratos de Saída
          </h2>
        </div>

        {loading ? (
          <div className="p-6 text-xs text-slate-500">Carregando manifesto...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold text-slate-500 uppercase dark:border-white/10 dark:bg-[#0B0D10] dark:text-slate-400">
                  <th className="px-4 py-3">ID Único do Instrumento</th>
                  <th className="px-4 py-3">Código</th>
                  <th className="px-4 py-3">Biblioteca</th>
                  <th className="px-4 py-3">Dimensões Mapeadas</th>
                  <th className="px-4 py-3">Contrato de Relatório</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 font-mono text-[11px] dark:divide-white/10">
                {manifest?.instruments.map((m) => (
                  <tr key={m.instrumentId} className="hover:bg-slate-50/70 dark:hover:bg-white/[0.02]">
                    <td className="px-4 py-3 font-semibold text-[#EA580C] dark:text-[#F97316]">
                      {m.instrumentId}
                    </td>
                    <td className="px-4 py-3 font-sans font-medium text-slate-900 dark:text-slate-100">
                      {m.code}
                    </td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{m.library}</td>
                    <td className="px-4 py-3 text-slate-500 dark:text-slate-400">
                      {m.dimensionIds.length} dimensões
                    </td>
                    <td className="px-4 py-3 text-slate-500 dark:text-slate-400">
                      {m.resultContract}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
