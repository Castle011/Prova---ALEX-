import React, { useState } from 'react';
import { LayoutDashboard, Car, Wrench, FileText, CheckCircle2 } from 'lucide-react';
import { VehicleData, InspectionItem, InspectionCategory, InspectionStatus } from './types';
import { INITIAL_CATEGORIES } from './constants';
import { VehicleForm } from './components/VehicleForm';
import { ChecklistSection } from './components/ChecklistSection';
import { ReportView } from './components/ReportView';
import { LoginScreen } from './components/LoginScreen';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [vehicleData, setVehicleData] = useState<VehicleData | null>(null);
  const [checklist, setChecklist] = useState<InspectionCategory[]>(INITIAL_CATEGORIES);

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleVehicleSubmit = (data: VehicleData) => {
    setVehicleData(data);
    setCurrentStep(1);
  };

  const handleUpdateItem = (categoryId: string, itemId: string, status: InspectionStatus, notes: string) => {
    setChecklist(prev => prev.map(cat => {
      if (cat.id !== categoryId) return cat;
      return {
        ...cat,
        items: cat.items.map(item => {
          if (item.id !== itemId) return item;
          return { ...item, status, notes };
        })
      };
    }));
  };

  const calculateProgress = () => {
    let total = 0;
    let checked = 0;
    checklist.forEach(cat => {
      cat.items.forEach(item => {
        total++;
        if (item.status !== 'pending') checked++;
      });
    });
    return total === 0 ? 0 : Math.round((checked / total) * 100);
  };

  const renderStep = () => {
    if (currentStep === 0) {
      return <VehicleForm onSubmit={handleVehicleSubmit} />;
    }

    if (currentStep > 0 && currentStep <= checklist.length) {
      const categoryIndex = currentStep - 1;
      return (
        <ChecklistSection
          category={checklist[categoryIndex]}
          onUpdateItem={handleUpdateItem}
          onNext={() => setCurrentStep(prev => prev + 1)}
          onPrev={() => setCurrentStep(prev => prev - 1)}
          isLast={currentStep === checklist.length}
        />
      );
    }

    if (currentStep === checklist.length + 1) {
      return (
        <ReportView 
          vehicleData={vehicleData!} 
          checklist={checklist} 
          onRestart={() => window.location.reload()}
        />
      );
    }
    return null;
  };

  // If not authenticated, show login screen
  if (!isAuthenticated) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-tech-900 text-slate-100 font-sans selection:bg-tech-accent selection:text-white pb-20 md:pb-0 animate-fade-in">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-tech-900/95 backdrop-blur border-b border-tech-700 shadow-lg">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Wrench className="w-6 h-6 text-tech-accent" />
            <h1 className="text-xl font-bold tracking-tight">AutoTech <span className="text-tech-accent">Pro</span></h1>
          </div>
          <div className="flex items-center gap-4">
             <div className="text-xs font-mono text-slate-400 bg-tech-800 px-2 py-1 rounded hidden sm:block">
               v2.5.0-RC
             </div>
             <button 
               onClick={() => window.location.reload()}
               className="text-xs text-slate-400 hover:text-white underline"
             >
               Sair
             </button>
          </div>
        </div>
        {vehicleData && (
          <div className="w-full h-1 bg-tech-800">
            <div 
              className="h-full bg-tech-accent transition-all duration-500 ease-out"
              style={{ width: `${calculateProgress()}%` }}
            />
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto p-4 md:p-6">
        {renderStep()}
      </main>

      {/* Mobile Bottom Nav (Visual Only for Context) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-tech-800 border-t border-tech-700 p-4 flex justify-around text-xs text-slate-400 z-40">
        <div className={`flex flex-col items-center ${currentStep === 0 ? 'text-tech-accent' : ''}`}>
          <Car className="w-5 h-5 mb-1" />
          <span>Veículo</span>
        </div>
        <div className={`flex flex-col items-center ${currentStep > 0 && currentStep <= checklist.length ? 'text-tech-accent' : ''}`}>
          <CheckCircle2 className="w-5 h-5 mb-1" />
          <span>Inspeção</span>
        </div>
        <div className={`flex flex-col items-center ${currentStep > checklist.length ? 'text-tech-accent' : ''}`}>
          <FileText className="w-5 h-5 mb-1" />
          <span>Laudo</span>
        </div>
      </div>
    </div>
  );
};

export default App;