
import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { BirthDataForm } from './components/BirthDataForm';
import { EsotericDashboard } from './components/EsotericDashboard';
import { NatalChart } from './components/NatalChart';
import { UserBirthData, EsotericReading, ComparativeReading } from './types';
import { generateEsotericReading, generateComparativeSummaries } from './services/gemini';

const App: React.FC = () => {
  const [profile, setProfile] = useState<UserBirthData | null>(null);
  const [comparisons, setComparisons] = useState<ComparativeReading[] | null>(null);
  const [reading, setReading] = useState<EsotericReading | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isAdjusting, setIsAdjusting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleBirthDataSubmit = async (data: UserBirthData) => {
    setIsLoading(true);
    setError(null);
    try {
      if (data.birthTimes.filter(t => t).length > 1) {
        const summaries = await generateComparativeSummaries(data);
        setProfile(data);
        setComparisons(summaries);
      } else {
        const result = await generateEsotericReading(data, data.birthTimes[0]);
        setProfile(data);
        setReading(result);
      }
    } catch (err: any) {
      setError(err.message || "Error en la conexión etérica.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectResonance = async (comp: ComparativeReading) => {
    if (!profile) return;
    setIsLoading(true);
    try {
      const result = await generateEsotericReading(profile, comp.time);
      setReading(result);
      setComparisons(null);
    } catch (err: any) {
      setError("Fallo en la lectura profunda.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleManualAdjustment = async (adjustments: Partial<UserBirthData>) => {
    setIsAdjusting(true);
    try {
      if (!profile) return;
      const result = await generateEsotericReading(profile, profile.birthTimes[0]);
      setReading(result);
    } catch (err) {
      setError("No se pudo sincronizar la frecuencia.");
    } finally {
      setIsAdjusting(false);
    }
  };

  const reset = () => {
    setProfile(null);
    setReading(null);
    setComparisons(null);
    setError(null);
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-6 py-12">
        {!profile && (
          <div className="max-w-4xl mx-auto space-y-16 py-12">
            <header className="text-center space-y-6">
              <div className="inline-block px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/5 text-[10px] uppercase tracking-[0.3em] text-blue-400 mb-4 animate-pulse">
                Plataforma de Rectificación & Alineación Solar
              </div>
              <h2 className="text-6xl md:text-8xl cinzel font-bold leading-none tracking-tighter text-white">
                Astra<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-violet-500 italic">Esoterica</span>
              </h2>
              <p className="text-slate-500 uppercase tracking-widest text-xs max-w-lg mx-auto leading-relaxed">
                Descubre tu Ashram espiritual y el propósito de tu encarnación mediante el triple análisis de rol.
              </p>
            </header>
            <BirthDataForm onSubmit={handleBirthDataSubmit} isLoading={isLoading} />
          </div>
        )}

        {profile && comparisons && !reading && (
          <div className="space-y-12 animate-in fade-in slide-in-from-bottom-12 duration-1000">
            <div className="text-center max-w-2xl mx-auto space-y-4">
              <h2 className="text-4xl cinzel font-bold text-white">Rectificación Consciente</h2>
              <p className="text-slate-400 uppercase tracking-[0.2em] text-xs leading-relaxed">
                Compara las vibraciones de tus horas probables. Selecciona el mapa que refleje tu verdad interna.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {comparisons.map((comp, idx) => (
                <div key={idx} className="glass p-8 rounded-[2.5rem] border-white/5 flex flex-col items-center space-y-6 hover:border-blue-500/40 transition-all cursor-pointer group" onClick={() => handleSelectResonance(comp)}>
                  <div className="text-center">
                    <p className="text-blue-400 font-bold cinzel text-3xl mb-1">{comp.time}</p>
                    <p className="text-[10px] uppercase tracking-widest text-slate-500">Probabilidad #{idx + 1}</p>
                  </div>
                  <div className="scale-[0.45] origin-center -my-32">
                    <NatalChart data={comp.chart} />
                  </div>
                  <div className="w-full space-y-4 pt-6 border-t border-white/5">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] uppercase tracking-widest text-slate-500">Ascendente</span>
                      <span className="cinzel text-sm text-blue-400">{comp.ascendant}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] uppercase tracking-widest text-slate-500">Luna</span>
                      <span className="cinzel text-sm text-slate-300">{comp.moonSign}</span>
                    </div>
                    <p className="text-xs text-center text-slate-400 italic leading-relaxed pt-2">"{comp.resonanceHint}"</p>
                  </div>
                  <button className="w-full py-4 rounded-xl glass group-hover:bg-blue-600 transition-all text-[10px] uppercase tracking-widest font-bold">Seleccionar Frecuencia</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {profile && reading && (
          <EsotericDashboard 
            profile={profile} 
            reading={reading} 
            onReset={reset} 
            onAdjust={handleManualAdjustment}
            isAdjusting={isAdjusting}
          />
        )}

        {isLoading && (
          <div className="fixed inset-0 z-[150] bg-black/80 backdrop-blur-xl flex flex-col items-center justify-center space-y-8">
            <div className="w-32 h-32 rounded-full border-2 border-blue-500/20 flex items-center justify-center animate-pulse">
               <div className="w-24 h-24 rounded-full ray-gradient animate-spin p-[2px]">
                 <div className="w-full h-full bg-black rounded-full"></div>
               </div>
            </div>
            <div className="text-center space-y-2">
              <p className="cinzel text-2xl text-white tracking-[0.3em]">Accediendo al Ashram</p>
              <p className="text-[10px] uppercase tracking-[0.5em] text-blue-400 animate-pulse">Sintonizando niveles jerárquicos...</p>
            </div>
          </div>
        )}

        {error && (
          <div className="fixed bottom-12 right-12 p-6 glass border-red-500/30 text-red-400 rounded-2xl animate-bounce z-[200]">
            {error}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default App;
