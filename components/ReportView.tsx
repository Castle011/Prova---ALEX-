import React, { useState } from 'react';
import { InspectionCategory, VehicleData } from '../types';
import { generateTechnicalReport } from '../services/geminiService';
import { AlertTriangle, CheckCircle2, Download, RefreshCcw, Cpu, Loader2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown'; // Note: In a real environment, you'd add this to package.json. For this simulated output, I assume it exists or I would use a simple parser. I will simulate a simple display without external lib dependency to stay compliant with "handful of files" rule unless strictly needed. I will use a simple whitespace pre-wrap for now to ensure it runs without npm install steps beyond standard.

interface Props {
  vehicleData: VehicleData;
  checklist: InspectionCategory[];
  onRestart: () => void;
}

export const ReportView: React.FC<Props> = ({ vehicleData, checklist, onRestart }) => {
  const [aiReport, setAiReport] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Calculate stats
  const criticalItems = checklist.flatMap(c => c.items).filter(i => i.status === 'critical');
  const attentionItems = checklist.flatMap(c => c.items).filter(i => i.status === 'attention');
  const okItems = checklist.flatMap(c => c.items).filter(i => i.status === 'ok');

  const handleGenerateAI = async () => {
    setLoading(true);
    const report = await generateTechnicalReport(vehicleData, checklist);
    setAiReport(report);
    setLoading(false);
  };

  const overallStatus = criticalItems.length > 0 ? 'REPROVADO' : attentionItems.length > 0 ? 'APROVADO C/ RESSALVAS' : 'APROVADO';
  const statusColor = criticalItems.length > 0 ? 'text-tech-danger' : attentionItems.length > 0 ? 'text-tech-warning' : 'text-tech-success';

  return (
    <div className="animate-fade-in space-y-8 pb-20">
      
      {/* Summary Card */}
      <div className="bg-tech-800 rounded-xl border border-tech-700 overflow-hidden shadow-2xl">
        <div className="bg-tech-900/50 p-6 border-b border-tech-700">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-3xl font-bold text-white mb-1">{vehicleData.model}</h2>
              <p className="text-slate-400 font-mono text-sm">{vehicleData.make} • {vehicleData.year} • {vehicleData.plate}</p>
            </div>
            <div className={`px-4 py-2 rounded border-2 font-bold text-sm tracking-wider ${
              overallStatus === 'REPROVADO' ? 'border-tech-danger bg-tech-danger/10 text-tech-danger' :
              overallStatus === 'APROVADO' ? 'border-tech-success bg-tech-success/10 text-tech-success' :
              'border-tech-warning bg-tech-warning/10 text-tech-warning'
            }`}>
              {overallStatus}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 divide-x divide-tech-700 border-b border-tech-700">
          <div className="p-4 text-center">
            <div className="text-2xl font-bold text-tech-success">{okItems.length}</div>
            <div className="text-xs text-slate-500 uppercase tracking-wide mt-1">Conforme</div>
          </div>
          <div className="p-4 text-center">
            <div className="text-2xl font-bold text-tech-warning">{attentionItems.length}</div>
            <div className="text-xs text-slate-500 uppercase tracking-wide mt-1">Atenção</div>
          </div>
          <div className="p-4 text-center bg-tech-danger/5">
            <div className="text-2xl font-bold text-tech-danger">{criticalItems.length}</div>
            <div className="text-xs text-slate-500 uppercase tracking-wide mt-1">Crítico</div>
          </div>
        </div>

        {/* Issues List */}
        <div className="p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Detalhamento Técnico</h3>
          {criticalItems.length === 0 && attentionItems.length === 0 ? (
            <div className="flex items-center gap-3 text-tech-success bg-tech-success/10 p-4 rounded-lg">
              <CheckCircle2 className="w-6 h-6" />
              <p>Nenhuma anomalia encontrada. Veículo em perfeitas condições.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {criticalItems.map(item => (
                <div key={item.id} className="flex gap-3 items-start bg-tech-danger/10 p-3 rounded border border-tech-danger/20">
                  <AlertTriangle className="w-5 h-5 text-tech-danger shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-tech-danger">{item.label}</p>
                    {item.notes && <p className="text-sm text-slate-300 mt-1">Obs: {item.notes}</p>}
                  </div>
                </div>
              ))}
              {attentionItems.map(item => (
                <div key={item.id} className="flex gap-3 items-start bg-tech-warning/10 p-3 rounded border border-tech-warning/20">
                  <AlertTriangle className="w-5 h-5 text-tech-warning shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-tech-warning">{item.label}</p>
                    {item.notes && <p className="text-sm text-slate-300 mt-1">Obs: {item.notes}</p>}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* AI Report Section */}
      <div className="bg-gradient-to-br from-tech-800 to-tech-900 rounded-xl border border-tech-700 shadow-2xl p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-500/20 rounded-lg">
              <Cpu className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">AutoTech AI Diagnostics</h3>
              <p className="text-xs text-purple-300">Powered by Gemini 2.5 Flash</p>
            </div>
          </div>
          {!aiReport && (
            <button
              onClick={handleGenerateAI}
              disabled={loading}
              className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Cpu className="w-4 h-4" />}
              {loading ? 'Analisando...' : 'Gerar Laudo Técnico IA'}
            </button>
          )}
        </div>

        {loading && (
          <div className="py-12 text-center text-slate-400 animate-pulse">
            <p>Conectando à rede neural automotiva...</p>
            <p className="text-xs mt-2">Analisando parâmetros de {criticalItems.length + attentionItems.length} itens...</p>
          </div>
        )}

        {aiReport && (
          <div className="prose prose-invert prose-sm max-w-none bg-black/30 p-6 rounded-lg border border-white/10">
            <pre className="whitespace-pre-wrap font-sans text-slate-200 leading-relaxed">
              {aiReport}
            </pre>
          </div>
        )}
      </div>

      <div className="flex justify-center gap-4 pt-4">
        <button
          onClick={onRestart}
          className="flex items-center gap-2 px-6 py-3 rounded-lg border border-tech-700 hover:bg-tech-800 text-slate-300 transition-colors"
        >
          <RefreshCcw className="w-4 h-4" />
          Nova Inspeção
        </button>
        <button
          onClick={() => window.print()}
          className="flex items-center gap-2 px-6 py-3 rounded-lg bg-tech-accent hover:bg-blue-600 text-white font-bold shadow-lg shadow-blue-500/20 transition-all"
        >
          <Download className="w-4 h-4" />
          Imprimir / PDF
        </button>
      </div>
    </div>
  );
};