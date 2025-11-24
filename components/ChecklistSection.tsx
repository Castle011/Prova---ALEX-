import React from 'react';
import { InspectionCategory, InspectionStatus } from '../types';
import { CheckCircle, AlertTriangle, XCircle, ArrowRight, ArrowLeft } from 'lucide-react';

interface Props {
  category: InspectionCategory;
  onUpdateItem: (catId: string, itemId: string, status: InspectionStatus, notes: string) => void;
  onNext: () => void;
  onPrev: () => void;
  isLast: boolean;
}

export const ChecklistSection: React.FC<Props> = ({ category, onUpdateItem, onNext, onPrev, isLast }) => {
  
  const getStatusColor = (status: InspectionStatus) => {
    switch (status) {
      case 'ok': return 'bg-tech-success border-tech-success text-white';
      case 'attention': return 'bg-tech-warning border-tech-warning text-black';
      case 'critical': return 'bg-tech-danger border-tech-danger text-white';
      default: return 'bg-tech-900 border-slate-600 text-slate-400 hover:border-slate-500';
    }
  };

  return (
    <div className="animate-fade-in pb-24 md:pb-0">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white flex items-center gap-3">
          <span className="p-2 bg-tech-800 rounded-lg border border-tech-700">
            {/* Simple icon mapping based on string - simplistic for this demo */}
            <span className="text-tech-accent text-xl">#</span>
          </span>
          {category.title}
        </h2>
        <span className="text-sm text-slate-500 font-mono">
          {category.items.filter(i => i.status !== 'pending').length}/{category.items.length} Checked
        </span>
      </div>

      <div className="space-y-4">
        {category.items.map((item) => (
          <div key={item.id} className="bg-tech-800 p-4 rounded-xl border border-tech-700 hover:border-slate-600 transition-colors">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex-1">
                <h3 className="font-semibold text-slate-100 mb-1">{item.label}</h3>
                <input
                  type="text"
                  placeholder="Observações técnicas..."
                  value={item.notes}
                  onChange={(e) => onUpdateItem(category.id, item.id, item.status, e.target.value)}
                  className="w-full bg-tech-900 border border-tech-700 rounded px-3 py-1.5 text-sm text-slate-300 placeholder-slate-600 focus:outline-none focus:border-tech-accent transition-all"
                />
              </div>

              <div className="flex gap-2 shrink-0">
                <button
                  onClick={() => onUpdateItem(category.id, item.id, 'ok', item.notes)}
                  className={`p-3 rounded-lg border-2 transition-all duration-200 ${item.status === 'ok' ? getStatusColor('ok') : 'border-slate-700 hover:border-tech-success/50 text-slate-500'}`}
                  title="Conforme"
                >
                  <CheckCircle className="w-6 h-6" />
                </button>
                <button
                  onClick={() => onUpdateItem(category.id, item.id, 'attention', item.notes)}
                  className={`p-3 rounded-lg border-2 transition-all duration-200 ${item.status === 'attention' ? getStatusColor('attention') : 'border-slate-700 hover:border-tech-warning/50 text-slate-500'}`}
                  title="Atenção"
                >
                  <AlertTriangle className="w-6 h-6" />
                </button>
                <button
                  onClick={() => onUpdateItem(category.id, item.id, 'critical', item.notes)}
                  className={`p-3 rounded-lg border-2 transition-all duration-200 ${item.status === 'critical' ? getStatusColor('critical') : 'border-slate-700 hover:border-tech-danger/50 text-slate-500'}`}
                  title="Crítico/Reprovar"
                >
                  <XCircle className="w-6 h-6" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 flex justify-between items-center sticky bottom-20 md:static">
        <button
          onClick={onPrev}
          className="bg-tech-800 hover:bg-tech-700 text-slate-300 px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-colors border border-tech-700"
        >
          <ArrowLeft className="w-5 h-5" />
          Voltar
        </button>
        <button
          onClick={onNext}
          className="bg-tech-accent hover:bg-blue-600 text-white px-8 py-3 rounded-lg font-bold flex items-center gap-2 shadow-lg shadow-blue-500/20 transform active:scale-95 transition-all"
        >
          {isLast ? 'Finalizar e Gerar Laudo' : 'Próxima Categoria'}
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};