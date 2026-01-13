
import React, { useState } from 'react';
import { UserSpiritualProfile, RayType } from '../types';
import { SEVEN_RAYS, STARSEED_TYPES } from '../constants';

interface RaySelectionFormProps {
  onSubmit: (profile: UserSpiritualProfile) => void;
  isLoading: boolean;
}

export const RaySelectionForm: React.FC<RaySelectionFormProps> = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState<UserSpiritualProfile>({
    name: '',
    birthDate: '',
    birthTime: '',
    birthPlace: '',
    soulRay: null,
    personalityRay: null,
    monadicRay: null,
    mentalRay: null,
    starseedOrigin: 'Desconocido'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <form onSubmit={handleSubmit} className="glass p-8 rounded-3xl space-y-8 border border-white/10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-xs uppercase tracking-widest text-slate-400 font-bold">Nombre Completo</label>
          <input
            required
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors"
            placeholder="Tu nombre espiritual o terrestre"
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs uppercase tracking-widest text-slate-400 font-bold">Origen Estelar (Sugerido)</label>
          <select
            name="starseedOrigin"
            value={formData.starseedOrigin}
            onChange={handleChange}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors appearance-none"
          >
            {STARSEED_TYPES.map(type => (
              <option key={type} value={type} className="bg-[#05070a]">{type}</option>
            ))}
            <option value="Desconocido" className="bg-[#05070a]">Desconocido / Terrestre</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="space-y-2">
          <label className="text-xs uppercase tracking-widest text-slate-400 font-bold">Fecha de Nacimiento</label>
          <input
            required
            type="date"
            name="birthDate"
            value={formData.birthDate}
            onChange={handleChange}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs uppercase tracking-widest text-slate-400 font-bold">Hora</label>
          <input
            type="time"
            name="birthTime"
            value={formData.birthTime}
            onChange={handleChange}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs uppercase tracking-widest text-slate-400 font-bold">Lugar</label>
          <input
            name="birthPlace"
            value={formData.birthPlace}
            onChange={handleChange}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors"
            placeholder="Ciudad, País"
          />
        </div>
      </div>

      <div className="space-y-6">
        <h3 className="text-sm font-bold cinzel text-blue-400 tracking-widest uppercase border-b border-blue-400/20 pb-2">Identificación de Rayos</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <RaySelectField
            label="Rayo del Alma"
            name="soulRay"
            value={formData.soulRay}
            onChange={handleChange}
          />
          <RaySelectField
            label="Rayo de la Personalidad"
            name="personalityRay"
            value={formData.personalityRay}
            onChange={handleChange}
          />
          <RaySelectField
            label="Rayo Monádico"
            name="monadicRay"
            value={formData.monadicRay}
            onChange={handleChange}
          />
          <RaySelectField
            label="Rayo de la Mente"
            name="mentalRay"
            value={formData.mentalRay}
            onChange={handleChange}
          />
        </div>
      </div>

      <button
        disabled={isLoading}
        type="submit"
        className="w-full py-4 rounded-xl ray-gradient text-black font-bold text-lg uppercase tracking-widest hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? 'Invocando Sabiduría del Ashram...' : 'Generar Perfil Espiritual'}
      </button>
    </form>
  );
};

const RaySelectField: React.FC<{ label: string, name: string, value: string | null, onChange: any }> = ({ label, name, value, onChange }) => (
  <div className="space-y-2">
    <label className="text-xs uppercase tracking-widest text-slate-400 font-bold">{label}</label>
    <select
      name={name}
      value={value || ''}
      onChange={onChange}
      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors appearance-none"
    >
      <option value="" className="bg-[#05070a]">Seleccionar Rayo...</option>
      {SEVEN_RAYS.map(ray => (
        <option key={ray.id} value={ray.name} className="bg-[#05070a]">
          {ray.name}
        </option>
      ))}
    </select>
  </div>
);
