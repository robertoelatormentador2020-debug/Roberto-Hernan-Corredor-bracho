
import React, { useState } from 'react';
import { FAMOUS_RESONANCES, SEVEN_RAYS } from '../constants';
import { FamousFigure, FigureCategory, FamousFigureAnalysis } from '../types';
import { generateFamousFigureAnalysis } from '../services/gemini';
import { NatalChart } from './NatalChart';

interface FamousResonancesProps {
  userSoulRayId: number;
}

const CATEGORIES: (FigureCategory | 'Todas')[] = ['Todas', 'Esoterismo', 'Filosofía', 'Historia', 'Literatura', 'Horror/Fantasía', 'Cine'];

export const FamousResonances: React.FC<FamousResonancesProps> = ({ userSoulRayId }) => {
  const [selectedRayFilter, setSelectedRayFilter] = useState<number>(userSoulRayId);
  const [selectedCategory, setSelectedCategory] = useState<FigureCategory | 'Todas'>('Todas');
  const [analyzingFigure, setAnalyzingFigure] = useState<FamousFigure | null>(null);
  const [analysisResult, setAnalysisResult] = useState<FamousFigureAnalysis | null>(null);
  const [isModalLoading, setIsModalLoading] = useState(false);
  
  const resonances = FAMOUS_RESONANCES.filter(f => 
    f.ray === selectedRayFilter && (selectedCategory === 'Todas' || f.category === selectedCategory)
  );
  
  const activeRayInfo = SEVEN_RAYS.find(r => r.id === selectedRayFilter);

  const handleViewAnalysis = async (figure: FamousFigure) => {
    setAnalyzingFigure(figure);
    setAnalysisResult(null);
    setIsModalLoading(true);
    try {
      const result = await generateFamousFigureAnalysis(figure);
      setAnalysisResult(result);
    } catch (error) {
      console.error(error);
    } finally {
      setIsModalLoading(false);
    }
  };

  const closeModal = () => {
    setAnalyzingFigure(null);
    setAnalysisResult(null);
  };

  return (
    <div id="library-section" className="space-y-16 py-12 animate-in fade-in duration-1000">
      <div className="flex flex-col items-center space-y-8 text-center">
        <div className="space-y-3">
          <h3 className="text-xs uppercase tracking-[0.6em] text-blue-500 font-bold">Biblioteca de Almas & Resonancias</h3>
          <h4 className="cinzel text-4xl font-bold text-white">Figuras del Pensamiento y la Imaginación</h4>
          <p className="text-slate-400 text-sm italic max-w-3xl mx-auto leading-relaxed">
            "El conocimiento de los Siete Rayos se manifiesta a través de los siglos en la obra de aquellos que canalizaron la luz de su Ashram hacia la cultura humana. Aquí estudiamos sus perfiles como arquetipos de conciencia."
          </p>
        </div>

        {/* Filtro de Rayos */}
        <div className="w-full overflow-x-auto pb-4 no-scrollbar">
          <div className="flex justify-center gap-3 min-w-max px-4">
            {SEVEN_RAYS.map((ray) => (
              <button
                key={ray.id}
                onClick={() => setSelectedRayFilter(ray.id)}
                className={`px-6 py-3 rounded-2xl text-[10px] uppercase tracking-widest font-bold transition-all border ${
                  selectedRayFilter === ray.id 
                    ? `bg-gradient-to-r ${ray.color} text-white border-white/20 shadow-lg shadow-blue-500/20 scale-105` 
                    : 'bg-white/5 text-slate-500 border-white/5 hover:text-slate-300 hover:border-white/10'
                }`}
              >
                {selectedRayFilter === ray.id && ray.id === userSoulRayId ? '✨ ' : ''}
                R{ray.id}
              </button>
            ))}
          </div>
        </div>

        {/* Filtro de Categorías */}
        <div className="flex flex-wrap justify-center gap-6 text-[10px] uppercase tracking-[0.3em] font-bold">
          {CATEGORIES.map(cat => (
            <button 
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`group flex flex-col items-center gap-2 transition-all ${selectedCategory === cat ? 'text-blue-400' : 'text-slate-500 hover:text-slate-300'}`}
            >
              {cat}
              <div className={`h-1 w-8 rounded-full transition-all ${selectedCategory === cat ? 'bg-blue-500 scale-x-100' : 'bg-transparent scale-x-0 group-hover:scale-x-50 group-hover:bg-slate-700'}`}></div>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {resonances.length > 0 ? (
          resonances.map((figure, idx) => (
            <div 
              key={idx} 
              className={`glass p-10 rounded-[2.5rem] border-white/5 flex flex-col gap-8 hover:border-blue-500/30 transition-all group relative overflow-hidden h-full ${
                selectedRayFilter === userSoulRayId ? 'ring-1 ring-blue-500/10' : ''
              }`}
            >
              <div className={`absolute -right-16 -top-16 w-48 h-48 bg-gradient-to-br ${activeRayInfo?.color} opacity-0 group-hover:opacity-10 blur-[60px] transition-all duration-700`}></div>
              
              <div className="flex justify-between items-start z-10">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${activeRayInfo?.color} flex items-center justify-center text-3xl shadow-xl shrink-0 group-hover:rotate-6 transition-all duration-500`}>
                  <IconByCategory category={figure.category} />
                </div>
                <div className="text-right">
                  <span className="block text-[9px] px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-blue-400 font-bold uppercase tracking-tighter mb-1">
                    {figure.category}
                  </span>
                  <span className="block text-[8px] text-slate-600 uppercase tracking-widest font-bold">
                    {figure.era}
                  </span>
                </div>
              </div>
              
              <div className="space-y-4 z-10 flex-grow">
                <div className="space-y-1">
                  <h4 className="cinzel text-2xl font-bold text-white group-hover:text-blue-300 transition-colors duration-300">
                    {figure.name}
                  </h4>
                  <p className="text-[10px] text-blue-500/80 font-bold uppercase tracking-[0.2em]">
                    Canal: {figure.ashram}
                  </p>
                </div>

                <div className="h-px w-full bg-gradient-to-r from-white/10 to-transparent"></div>

                <div className="space-y-3">
                  <p className="text-xs text-slate-400 uppercase tracking-widest font-semibold">
                    Rol: {figure.role}
                  </p>
                  <p className="text-sm text-slate-300 leading-relaxed italic border-l-2 border-blue-500/30 pl-4 py-1">
                    "{figure.description}"
                  </p>
                </div>
              </div>

              <div className="pt-6 flex justify-between items-center z-10 border-t border-white/5">
                <span className="text-[8px] uppercase tracking-widest text-slate-600">
                  Frecuencia R{figure.ray}
                </span>
                <button 
                  onClick={() => handleViewAnalysis(figure)}
                  className="text-[9px] uppercase tracking-[0.3em] text-blue-400 hover:text-white transition-colors font-bold"
                >
                  Ver Carta Natal →
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-24 text-center glass rounded-3xl border-dashed border-white/10 flex flex-col items-center space-y-4">
            <span className="text-4xl opacity-20">📜</span>
            <p className="text-slate-500 cinzel italic tracking-widest">Los registros permanecen velados para esta categoría.</p>
          </div>
        )}
      </div>

      {/* Analysis Modal */}
      {analyzingFigure && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-8 animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-black/90 backdrop-blur-sm" onClick={closeModal}></div>
          
          <div className="relative w-full max-w-6xl max-h-[90vh] glass rounded-[3rem] border-white/10 overflow-y-auto no-scrollbar shadow-2xl flex flex-col lg:flex-row animate-in zoom-in duration-500">
            <button 
              onClick={closeModal}
              className="absolute top-8 right-8 z-[210] w-12 h-12 rounded-full glass flex items-center justify-center text-slate-400 hover:text-white transition-all hover:scale-110"
            >
              ✕
            </button>

            {isModalLoading ? (
              <div className="w-full py-32 flex flex-col items-center justify-center space-y-8">
                <div className="w-24 h-24 rounded-full ray-gradient animate-spin p-[2px]">
                  <div className="w-full h-full bg-[#05070a] rounded-full"></div>
                </div>
                <p className="cinzel text-xl text-white tracking-[0.3em] animate-pulse">Accediendo a la Memoria de {analyzingFigure.name}...</p>
              </div>
            ) : analysisResult ? (
              <>
                <div className="lg:w-1/2 p-12 lg:border-r border-white/5 flex flex-col items-center justify-center bg-gradient-to-b from-blue-500/5 to-transparent">
                  <div className="scale-[0.7] lg:scale-[0.85] origin-center">
                    <NatalChart data={analysisResult.chartData} />
                  </div>
                  <div className="mt-8 flex gap-8">
                    <div className="text-center">
                      <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-1">Ascendente</p>
                      <p className="cinzel text-xl text-blue-400 font-bold">{analysisResult.chartData.ascendant}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-1">Medio Cielo</p>
                      <p className="cinzel text-xl text-violet-400 font-bold">{analysisResult.chartData.midheaven}</p>
                    </div>
                  </div>
                </div>

                <div className="lg:w-1/2 p-12 space-y-10">
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <IconByCategory category={analysisResult.figure.category} />
                      <div>
                        <h2 className="cinzel text-4xl font-bold text-white">{analysisResult.figure.name}</h2>
                        <p className="text-xs uppercase tracking-[0.4em] text-blue-500 font-bold">{analysisResult.figure.role} • {analysisResult.figure.era}</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {analysisResult.keyAuraColors.map((color, i) => (
                        <span key={i} className="text-[8px] uppercase tracking-widest px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-400">
                          Color Áurico: {color}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="p-6 rounded-3xl bg-white/5 border border-white/10">
                      <h5 className="text-[10px] uppercase tracking-widest text-blue-400 font-bold mb-4">Análisis Esotérico del Destino</h5>
                      <p className="text-slate-300 leading-relaxed italic text-sm">
                        "{analysisResult.esotericInsights}"
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 rounded-2xl glass border-white/5">
                        <p className="text-[9px] uppercase tracking-widest text-slate-500 mb-1">Rayo de Alma</p>
                        <p className="font-bold text-slate-200">Rayo {analysisResult.figure.ray}</p>
                      </div>
                      <div className="p-4 rounded-2xl glass border-white/5">
                        <p className="text-[9px] uppercase tracking-widest text-slate-500 mb-1">Ashram Principal</p>
                        <p className="font-bold text-slate-200">{analysisResult.figure.ashram}</p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-8 border-t border-white/5 text-center">
                    <p className="text-[10px] text-slate-600 uppercase tracking-[0.3em]">
                      Este registro ha sido recuperado para tu aprendizaje espiritual.
                    </p>
                  </div>
                </div>
              </>
            ) : (
              <div className="w-full py-32 text-center">
                <p className="text-red-400 cinzel">No se pudo materializar la conexión con el registro.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {selectedRayFilter === userSoulRayId && (
        <div className="text-center py-6">
          <div className="inline-block px-8 py-3 rounded-full border border-blue-500/20 bg-blue-500/5 text-[10px] uppercase tracking-[0.4em] text-blue-400 font-bold animate-pulse">
            Sintonía Directa: Tu Linaje de Conciencia
          </div>
        </div>
      )}
    </div>
  );
};

const IconByCategory: React.FC<{ category: FigureCategory }> = ({ category }) => {
  switch (category) {
    case 'Cine': return <span className="text-3xl">🎬</span>;
    case 'Horror/Fantasía': return <span className="text-3xl">🕯️</span>;
    case 'Literatura': return <span className="text-3xl">🖋️</span>;
    case 'Filosofía': return <span className="text-3xl">🏛️</span>;
    case 'Esoterismo': return <span className="text-3xl">🔮</span>;
    case 'Historia': return <span className="text-3xl">📜</span>;
    default: return <span className="text-3xl">👤</span>;
  }
};
