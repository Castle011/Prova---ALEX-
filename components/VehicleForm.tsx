import React, { useState } from 'react';
import { VehicleData } from '../types';
import { Car, User, Hash, Calendar, Gauge } from 'lucide-react';

interface Props {
  onSubmit: (data: VehicleData) => void;
}

export const VehicleForm: React.FC<Props> = ({ onSubmit }) => {
  const [formData, setFormData] = useState<VehicleData>({
    plate: '',
    vin: '',
    make: '',
    model: '',
    year: '',
    odometer: '',
    clientName: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="animate-fade-in space-y-6">
      <div className="bg-tech-800 p-6 rounded-xl border border-tech-700 shadow-xl">
        <h2 className="text-2xl font-bold mb-6 text-white flex items-center gap-2">
          <Car className="text-tech-accent" />
          Dados da Ordem de Serviço
        </h2>
        
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-400">Cliente / Proprietário</label>
            <div className="relative">
              <User className="absolute left-3 top-3 w-5 h-5 text-slate-500" />
              <input
                required
                name="clientName"
                value={formData.clientName}
                onChange={handleChange}
                className="w-full bg-tech-900 border border-tech-700 rounded-lg py-2.5 pl-10 pr-4 text-white focus:ring-2 focus:ring-tech-accent focus:border-transparent outline-none transition-all"
                placeholder="Nome do Cliente"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-400">Placa do Veículo</label>
            <div className="relative">
              <Hash className="absolute left-3 top-3 w-5 h-5 text-slate-500" />
              <input
                required
                name="plate"
                value={formData.plate}
                onChange={(e) => setFormData({...formData, plate: e.target.value.toUpperCase()})}
                className="w-full bg-tech-900 border border-tech-700 rounded-lg py-2.5 pl-10 pr-4 text-white uppercase font-mono tracking-wider focus:ring-2 focus:ring-tech-accent focus:border-transparent outline-none transition-all"
                placeholder="ABC-1234"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-400">Montadora (Marca)</label>
            <input
              required
              name="make"
              value={formData.make}
              onChange={handleChange}
              className="w-full bg-tech-900 border border-tech-700 rounded-lg py-2.5 px-4 text-white focus:ring-2 focus:ring-tech-accent focus:border-transparent outline-none transition-all"
              placeholder="Ex: Volkswagen, Honda..."
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-400">Modelo</label>
            <input
              required
              name="model"
              value={formData.model}
              onChange={handleChange}
              className="w-full bg-tech-900 border border-tech-700 rounded-lg py-2.5 px-4 text-white focus:ring-2 focus:ring-tech-accent focus:border-transparent outline-none transition-all"
              placeholder="Ex: Golf TSI, Civic G10..."
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-400">Ano Fab/Mod</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-3 w-5 h-5 text-slate-500" />
              <input
                name="year"
                value={formData.year}
                onChange={handleChange}
                className="w-full bg-tech-900 border border-tech-700 rounded-lg py-2.5 pl-10 pr-4 text-white focus:ring-2 focus:ring-tech-accent focus:border-transparent outline-none transition-all"
                placeholder="2020/2020"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-400">Hodômetro (km)</label>
            <div className="relative">
              <Gauge className="absolute left-3 top-3 w-5 h-5 text-slate-500" />
              <input
                required
                type="number"
                name="odometer"
                value={formData.odometer}
                onChange={handleChange}
                className="w-full bg-tech-900 border border-tech-700 rounded-lg py-2.5 pl-10 pr-4 text-white focus:ring-2 focus:ring-tech-accent focus:border-transparent outline-none transition-all"
                placeholder="54000"
              />
            </div>
          </div>
          
          <div className="md:col-span-2 mt-4">
            <button
              type="submit"
              className="w-full bg-tech-accent hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg shadow-lg shadow-blue-500/20 transition-all transform hover:scale-[1.01] active:scale-95 flex items-center justify-center gap-2"
            >
              Iniciar Checklist Técnico
              <Car className="w-5 h-5" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};