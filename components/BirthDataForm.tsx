
import React, { useState } from 'react';
import { UserBirthData } from '../types';

interface BirthDataFormProps {
  onSubmit: (data: UserBirthData) => void;
  isLoading: boolean;
}

export const BirthDataForm: React.FC<BirthDataFormProps> = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState<UserBirthData>({
    name: '',
    birthDate: '',
    birthTimes: [''],
    birthPlace: '',
    currentOccupation: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleTimeChange = (index: number, value: string) => {
    const newTimes = [...formData.birthTimes];
    newTimes[index] = value;
    setFormData(prev => ({ ...prev, birthTimes: newTimes }));
  };

  const addTime = () => {
    if (formData.birthTimes.length < 3) {
      setFormData(prev => ({ ...prev, birthTimes: [...prev.birthTimes, ''] }));
    }
  };

  const removeTime = (index: number) => {
    if (formData.birthTimes.length > 1) {
      const newTimes = formData.birthTimes.filter((_, i) => i !== index);
      setFormData(prev => ({ ...prev, birthTimes: newTimes }));
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="relative group">
      <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-violet-600 rounded-[2.5rem] blur opacity-10 group-hover:opacity-20 transition duration-1000"></div>
      <form onSubmit={handleSubmit} className="relative glass p-12 rounded-[2.5rem] space-y-10 border border-white/10 shadow-2xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="space-y-4">
            <label className="text-[10px] uppercase tracking-[0.3em] text-slate-500 font-bold">Identidad Vibratoria</label>
            <input
              required
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-blue-500 transition-all text-white placeholder:text-slate-700 text-lg font-light"
              placeholder="Nombre Completo"
            />
          </div>
          <div className="space-y-4">
            <label className="text-[10px] uppercase tracking-[0.3em] text-slate-500 font-bold">Rol Actual en el Mundo</label>
            <input
              name="currentOccupation"
              value={formData.currentOccupation}
              onChange={handleChange}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-blue-500 transition-all text-white placeholder:text-slate-700 text-lg font-light"
              placeholder="Ej: Ingeniero, Sanadora, Artista..."
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="space-y-4">
            <label className="text-[10px] uppercase tracking-[0.3em] text-slate-500 font-bold">Fecha de Encarnación</label>
            <input
              required
              type="date"
              name="birthDate"
              value={formData.birthDate}
              onChange={handleChange}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-blue-500 transition-all text-white text-lg font-light"
            />
          </div>
          
          <div className="space-y-4">
            <div className="flex justify-between items-center mb-1">
              <label className="text-[10px] uppercase tracking-[0.3em] text-slate-500 font-bold">Hora Precisa</label>
              {formData.birthTimes.length < 3 && (
                <button type="button" onClick={addTime} className="text-[9px] uppercase tracking-widest text-blue-500 font-bold hover:text-white transition-colors">
                  + Otra Opción
                </button>
              )}
            </div>
            <div className="space-y-3">
              {formData.birthTimes.map((time, idx) => (
                <div key={idx} className="flex gap-4 group/time">
                  <input
                    required
                    type="time"
                    value={time}
                    onChange={(e) => handleTimeChange(idx, e.target.value)}
                    className="flex-grow bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-blue-500 transition-all text-white font-light"
                  />
                  {idx > 0 && (
                    <button type="button" onClick={() => removeTime(idx)} className="text-red-500/40 hover:text-red-500 transition-colors">✕</button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <label className="text-[10px] uppercase tracking-[0.3em] text-slate-500 font-bold">Locus Geográfico de Nacimiento</label>
          <input
            required
            name="birthPlace"
            value={formData.birthPlace}
            onChange={handleChange}
            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-blue-500 transition-all text-white text-lg font-light"
            placeholder="Ciudad, País (Ej: Madrid, España)"
          />
        </div>

        <div className="pt-6">
          <button
            disabled={isLoading}
            type="submit"
            className="w-full py-6 rounded-3xl bg-gradient-to-r from-blue-600 to-violet-600 text-white font-bold text-lg uppercase tracking-[0.4em] hover:scale-[1.01] active:scale-[0.99] transition-all shadow-2xl shadow-blue-500/30 disabled:opacity-50 flex items-center justify-center gap-4"
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                Sintonizando Registros...
              </>
            ) : formData.birthTimes.length > 1 ? 'Iniciar Rectificación Akáshica' : 'Materializar Carta Natal'}
          </button>
        </div>
      </form>
    </div>
  );
};
