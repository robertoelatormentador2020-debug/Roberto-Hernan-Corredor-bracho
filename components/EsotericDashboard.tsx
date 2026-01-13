
import React, { useState } from 'react';
import { UserBirthData, EsotericReading } from '../types';
import { NatalChart } from './NatalChart';
import { STARSEED_LINEAGES } from '../constants';
import { FamousResonances } from './FamousResonances';

interface EsotericDashboardProps {
  profile: UserBirthData;
  reading: EsotericReading;
  onReset: () => void;
  onAdjust: (adjustedData: Partial<UserBirthData>) => void;
  isAdjusting: boolean;
}

export const EsotericDashboard: React.FC<EsotericDashboardProps> = ({ profile, reading, onReset, onAdjust, isAdjusting }) => {
  const [activeLayer, setActiveLayer] = useState<'exoteric' | 'esoteric' | 'ashram' | 'akasha' | 'creator'>('exoteric');

  const starseedData = STARSEED_LINEAGES[reading?.starseedOrigin] || STARSEED_LINEAGES["Siriano"];

  // Helper de seguridad exhaustivo para evitar errores de undefined en propiedades anidadas
  const getSafeReading = () => {
    const defaultVal = "Dato no disponible.";
    return {
      exotericAnalysis: reading?.exotericAnalysis || defaultVal,
      esotericAnalysis: reading?.esotericAnalysis || defaultVal,
      soulIdentity: {
        spiritualTitle: reading?.soulIdentity?.spiritualTitle || "Iniciado del Cosmos",
        esotericRuler: {
          planet: reading?.soulIdentity?.esotericRuler?.planet || "Planeta Regente",
          function: reading?.soulIdentity?.esotericRuler?.function || "Función de Regencia",
          connection: reading?.soulIdentity?.esotericRuler?.connection || "Conexión con el Alma"
        },
        pastLifeRole: {
          role: reading?.soulIdentity?.pastLifeRole?.role || "Buscador de Verdad",
          era: reading?.soulIdentity?.pastLifeRole?.era || "Era Desconocida",
          mission: reading?.soulIdentity?.pastLifeRole?.mission || "Misión por definir"
        },
        energySignature: {
          frequency: reading?.soulIdentity?.energySignature?.frequency || "Frecuencia en resonancia",
          element: reading?.soulIdentity?.energySignature?.element || "Éter",
          originPlane: reading?.soulIdentity?.energySignature?.originPlane || "Plano de Manifestación"
        }
      },
      occupationalRole: {
        exoteric: { 
          title: reading?.occupationalRole?.exoteric?.title || "Rol en el Mundo", 
          description: reading?.occupationalRole?.exoteric?.description || defaultVal 
        },
        esoteric: { 
          function: reading?.occupationalRole?.esoteric?.function || "Función del Alma", 
          description: reading?.occupationalRole?.esoteric?.description || defaultVal 
        },
        hierarchical: { 
          groupRole: reading?.occupationalRole?.hierarchical?.groupRole || "Orientación Grupal", 
          description: reading?.occupationalRole?.hierarchical?.description || defaultVal 
        }
      },
      lunarNodes: {
        axisName: reading?.lunarNodes?.axisName || "Eje del Devenir",
        northNode: { 
          sign: reading?.lunarNodes?.northNode?.sign || "N/A", 
          house: reading?.lunarNodes?.northNode?.house || 0, 
          degree: reading?.lunarNodes?.northNode?.degree ?? 0, 
          mission: reading?.lunarNodes?.northNode?.mission || defaultVal 
        },
        southNode: { 
          sign: reading?.lunarNodes?.southNode?.sign || "N/A", 
          house: reading?.lunarNodes?.southNode?.house || 0, 
          degree: reading?.lunarNodes?.southNode?.degree ?? 0, 
          karmicMemory: reading?.lunarNodes?.southNode?.karmicMemory || defaultVal 
        }
      }
    };
  };

  const safeData = getSafeReading();

  return (
    <div className="space-y-24 animate-in fade-in zoom-in duration-1000 relative pb-32">
      {/* Header Informativo */}
      <section className="text-center space-y-8 pt-12">
        <div className="inline-block px-6 py-2 rounded-full border border-blue-500/20 bg-blue-500/5 text-[10px] uppercase tracking-[0.5em] text-blue-400 font-bold">
          Pasaporte Iniciático • {profile?.name || "Iniciado"}
        </div>
        <h2 className="text-6xl md:text-8xl cinzel font-bold text-white tracking-tighter">
          Camino de <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-violet-500">Servicio</span>
        </h2>
      </section>

      {/* Navegación por Capas de Conciencia */}
      <nav className="flex flex-wrap justify-center gap-4 sticky top-24 z-50">
        <LayerButton active={activeLayer === 'exoteric'} onClick={() => setActiveLayer('exoteric')} label="1. Personalidad" icon="🌍" />
        <LayerButton active={activeLayer === 'esoteric'} onClick={() => setActiveLayer('esoteric')} label="2. Rayos" icon="🌈" />
        <LayerButton active={activeLayer === 'ashram'} onClick={() => setActiveLayer('ashram')} label="3. Ashram" icon="👁️" />
        <LayerButton active={activeLayer === 'creator'} onClick={() => setActiveLayer('creator')} label="4. Vidas Pasadas" icon="⏳" />
        <LayerButton active={activeLayer === 'akasha'} onClick={() => setActiveLayer('akasha')} label="5. Akasha" icon="🌌" />
      </nav>

      {/* Main Content Areas */}
      <div className="min-h-[600px] scroll-mt-32" id="main-content">
        {activeLayer === 'creator' && (
          <div id="creator-section" className="animate-in fade-in slide-in-from-bottom-8 duration-700 space-y-16 max-w-6xl mx-auto scroll-mt-40">
            <div className="text-center space-y-4">
              <h3 className="cinzel text-5xl font-bold text-white">Anamnesis: Vidas Pasadas</h3>
              <p className="text-xs uppercase tracking-[0.4em] text-amber-500 font-bold">Reconstrucción del Registro Akáshico Individual</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Resumen Kármico Central */}
              <div className="lg:col-span-8 space-y-8">
                <div className="glass p-12 rounded-[4rem] border-amber-500/30 bg-amber-500/5 relative overflow-hidden group shadow-2xl">
                  <div className="absolute -top-24 -left-24 w-64 h-64 bg-amber-500/10 blur-[100px] rounded-full group-hover:bg-amber-500/20 transition-all"></div>
                  
                  <div className="relative z-10 space-y-10">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                      <div className="space-y-2">
                        <p className="text-[10px] uppercase tracking-[0.6em] text-amber-600 font-bold">Rol en Vidas Anteriores</p>
                        <h4 className="cinzel text-4xl font-bold text-white group-hover:text-amber-200 transition-colors">{safeData.soulIdentity.pastLifeRole.role}</h4>
                        <p className="text-[10px] text-slate-500 uppercase tracking-widest font-mono italic">Procedencia Temporal: {safeData.soulIdentity.pastLifeRole.era}</p>
                      </div>
                      <div className="px-6 py-4 rounded-3xl glass border-white/10 text-center min-w-[150px]">
                        <p className="text-[8px] uppercase tracking-widest text-slate-500 mb-1">Inercia del Alma</p>
                        <p className="text-amber-400 font-bold text-sm tracking-widest">{safeData.lunarNodes.southNode.sign} {(safeData.lunarNodes.southNode.degree ?? 0).toFixed(1)}°</p>
                      </div>
                    </div>

                    <div className="p-10 rounded-[3rem] bg-white/5 border border-white/5 space-y-6">
                      <h5 className="text-[10px] uppercase tracking-widest text-blue-400 font-bold flex items-center gap-3">
                        <span className="text-xl">📜</span> Memoria de la Casa XII y Saturno
                      </h5>
                      <p className="text-slate-300 text-lg leading-relaxed italic font-light whitespace-pre-line">
                        "{safeData.soulIdentity.pastLifeRole.mission}"
                      </p>
                      <div className="pt-6 border-t border-white/5 grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-1">
                          <p className="text-[9px] uppercase tracking-widest text-slate-500">Lección de Saturno (Deuda)</p>
                          <p className="text-xs text-slate-400">Residuos de responsabilidad y estructura que el alma busca equilibrar en esta encarnación.</p>
                        </div>
                        <div className="space-y-1">
                          <p className="text-[9px] uppercase tracking-widest text-slate-500">Velo de la Casa XII</p>
                          <p className="text-xs text-slate-400">Cualidades cultivadas en el retiro que ahora emergen como intuición natural.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="glass p-10 rounded-[3rem] border-violet-500/20 bg-violet-500/5 space-y-4">
                    <p className="text-[10px] uppercase tracking-widest text-violet-400 font-bold">Regencia Esotérica</p>
                    <div className="flex items-center gap-4">
                      <div className="text-4xl text-white cinzel">{(safeData.soulIdentity.esotericRuler.planet || "P")[0]}</div>
                      <div>
                        <p className="text-white font-bold text-xl cinzel">{safeData.soulIdentity.esotericRuler.planet}</p>
                        <p className="text-[10px] text-slate-400 italic">"{safeData.soulIdentity.esotericRuler.function}"</p>
                      </div>
                    </div>
                  </div>
                  <div className="glass p-10 rounded-[3rem] border-emerald-500/20 bg-emerald-500/5 space-y-4">
                    <p className="text-[10px] uppercase tracking-widest text-emerald-400 font-bold">Identidad Astra</p>
                    <p className="text-white font-bold text-xl cinzel tracking-tight">{safeData.soulIdentity.spiritualTitle}</p>
                    <p className="text-[10px] text-slate-400 uppercase tracking-widest">{safeData.soulIdentity.energySignature.originPlane}</p>
                  </div>
                </div>
              </div>

              {/* Firma Vibratoria */}
              <div className="lg:col-span-4 space-y-8">
                <div className="glass p-10 rounded-[3.5rem] border-white/5 bg-gradient-to-br from-white/[0.03] to-transparent text-center space-y-10 group">
                  <div className="w-40 h-40 rounded-full ray-gradient p-[3px] mx-auto animate-pulse relative">
                    <div className="absolute inset-0 bg-blue-500/10 blur-2xl rounded-full"></div>
                    <div className="w-full h-full bg-[#05070a] rounded-full flex items-center justify-center relative z-10">
                      <span className="text-6xl group-hover:rotate-12 transition-transform duration-700">⏳</span>
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div>
                      <h5 className="cinzel text-2xl font-bold text-white mb-2">Sello del Tiempo</h5>
                      <div className="h-px w-16 bg-white/10 mx-auto"></div>
                    </div>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center text-[10px] uppercase tracking-widest">
                        <span className="text-slate-500">Resonancia</span>
                        <span className="text-white font-mono">{safeData.soulIdentity.energySignature.frequency}</span>
                      </div>
                      <div className="flex justify-between items-center text-[10px] uppercase tracking-widest">
                        <span className="text-slate-500">Elemento</span>
                        <span className="text-white">{safeData.soulIdentity.energySignature.element}</span>
                      </div>
                    </div>
                    <p className="text-slate-500 text-[10px] leading-relaxed italic pt-4">
                      "Tu presente es la síntesis de mil inviernos y mil primaveras del alma."
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeLayer === 'exoteric' && (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-700 space-y-12">
            <ContentCard title="Análisis de la Personalidad" desc={safeData.exotericAnalysis} accent="blue" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <ContentCard title="Vocación en el Mundo" desc={safeData.occupationalRole.exoteric.description} accent="slate" small />
              <ContentCard title="Manifestación Terrestre" desc={safeData.occupationalRole.exoteric.title} accent="slate" small />
            </div>
          </div>
        )}

        {activeLayer === 'esoteric' && (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-700 space-y-12">
            <ContentCard title="Psicología de los Rayos" desc={safeData.esotericAnalysis} accent="violet" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <RayCard label="Mónada" ray={reading?.monadicRay || "N/A"} color="indigo" />
              <RayCard label="Alma" ray={reading?.soulRay || "N/A"} color="blue" />
              <RayCard label="Personalidad" ray={reading?.personalityRay || "N/A"} color="violet" />
            </div>
          </div>
        )}

        {activeLayer === 'ashram' && (
          <div id="ashram-section" className="animate-in fade-in slide-in-from-bottom-8 duration-700 space-y-12 max-w-5xl mx-auto scroll-mt-40">
            <div className="p-8 rounded-[2rem] bg-amber-500/5 border border-amber-500/10 text-center mb-12">
              <p className="text-[10px] uppercase tracking-[0.4em] text-amber-500 font-bold mb-4">Aviso Ético sobre Identificación de Ashram</p>
              <p className="text-slate-400 text-xs leading-relaxed max-w-2xl mx-auto italic font-light">
                "Este análisis es una orientación educativa basada en patrones astrológicos. El Ashram es un campo de servicio compartido."
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-5 glass p-12 rounded-[4rem] border-amber-500/20 bg-amber-500/5 text-center space-y-8 flex flex-col justify-center">
                <div className="text-7xl">👁️</div>
                <h4 className="cinzel text-4xl font-bold text-white leading-tight">{reading?.ashramMaster || "Servidor"}</h4>
                <p className="text-[9px] uppercase tracking-[0.5em] text-amber-400 font-bold">Jerarquía Grupal</p>
              </div>
              <div className="lg:col-span-7 space-y-6">
                <div className="glass p-10 rounded-[2.5rem] border-white/5 bg-white/[0.02]">
                  <p className="text-slate-300 text-lg leading-relaxed font-light italic">"{safeData.occupationalRole.hierarchical.description}"</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeLayer === 'akasha' && (
          <div id="akashic-section" className="animate-in fade-in slide-in-from-bottom-8 duration-700 space-y-12 scroll-mt-40">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="glass p-12 rounded-[3.5rem] border-emerald-500/20 bg-emerald-500/5 space-y-8">
                <div className="flex items-center gap-6">
                  <div className="text-5xl">🌌</div>
                  <div>
                    <h5 className="cinzel text-2xl font-bold text-white">{reading?.starseedOrigin || "No Identificado"}</h5>
                    <p className="text-[10px] uppercase tracking-widest text-emerald-400 font-bold">Origen Estelar</p>
                  </div>
                </div>
                <p className="text-slate-300 leading-relaxed italic font-light">"{starseedData?.mission || "Descubriendo origen..."}"</p>
              </div>
              <div className="glass p-12 rounded-[3.5rem] border-red-500/20 bg-red-500/5 space-y-8">
                <div className="flex items-center gap-6">
                  <div className="text-5xl">🛡️</div>
                  <div>
                    <h5 className="cinzel text-2xl font-bold text-white">Fortaleza del Karma</h5>
                    <p className="text-[10px] uppercase tracking-widest text-red-400 font-bold">Velos Subconscientes</p>
                  </div>
                </div>
                <p className="text-slate-300 leading-relaxed italic font-light">"{reading?.houseXIIAnalysis || "Memoria velada."}"</p>
              </div>
            </div>

            <div className="glass p-12 rounded-[3.5rem] border-white/5 space-y-8">
               <div className="text-center space-y-4">
                 <h4 className="cinzel text-3xl font-bold text-white">Eje del Destino (Nodos)</h4>
                 <p className="text-[10px] uppercase tracking-widest text-blue-400 font-bold">{safeData.lunarNodes.axisName}</p>
               </div>
               <div className="flex flex-col md:flex-row gap-8 items-center justify-center">
                 <div className="flex-1 text-center p-8 bg-white/5 rounded-3xl border border-white/5">
                   <p className="text-[9px] uppercase tracking-widest text-red-400 mb-2">Pasado: Inercia</p>
                   <p className="text-white font-bold cinzel text-lg">{safeData.lunarNodes.southNode.sign} {(safeData.lunarNodes.southNode.degree ?? 0).toFixed(2)}°</p>
                   <p className="text-xs text-slate-400 mt-4 italic leading-relaxed">"{safeData.lunarNodes.southNode.karmicMemory}"</p>
                 </div>
                 <div className="text-3xl opacity-20 hidden md:block">⟷</div>
                 <div className="flex-1 text-center p-8 bg-blue-500/10 rounded-3xl border border-blue-500/20">
                   <p className="text-[9px] uppercase tracking-widest text-emerald-400 mb-2">Futuro: Misión</p>
                   <p className="text-white font-bold cinzel text-lg">{safeData.lunarNodes.northNode.sign} {(safeData.lunarNodes.northNode.degree ?? 0).toFixed(2)}°</p>
                   <p className="text-xs text-slate-300 mt-4 italic leading-relaxed">"{safeData.lunarNodes.northNode.mission}"</p>
                 </div>
               </div>
            </div>
          </div>
        )}
      </div>

      <FamousResonances userSoulRayId={parseInt(reading?.soulRay?.match(/\d+/)?.[0] || "1")} />

      <div className="text-center py-24">
        <button onClick={onReset} className="px-24 py-6 rounded-full glass border border-white/10 text-[10px] uppercase tracking-[0.6em] font-bold text-slate-500 hover:text-white hover:bg-white/5 transition-all group">
          <span className="group-hover:mr-4 transition-all">←</span> Nueva Consulta
        </button>
      </div>
    </div>
  );
};

const LayerButton: React.FC<{ active: boolean, onClick: () => void, label: string, icon: string }> = ({ active, onClick, label, icon }) => (
  <button 
    onClick={onClick}
    className={`px-6 py-4 rounded-full glass border transition-all flex items-center gap-3 text-[10px] uppercase tracking-widest font-bold ${
      active 
        ? 'border-blue-500/50 text-white bg-blue-500/10 scale-105 shadow-lg shadow-blue-500/10' 
        : 'border-white/5 text-slate-500 hover:text-slate-300'
    }`}
  >
    <span>{icon}</span>
    {label}
  </button>
);

const InfoBadge: React.FC<{ label: string, value: string, color: string }> = ({ label, value, color }) => {
  const themes: any = {
    blue: 'text-blue-400 bg-blue-500/5 border-blue-500/20',
    violet: 'text-violet-400 bg-violet-500/5 border-violet-500/20',
    amber: 'text-amber-400 bg-amber-500/5 border-amber-500/20',
    emerald: 'text-emerald-400 bg-emerald-500/5 border-emerald-500/20'
  };
  return (
    <div className={`p-4 rounded-2xl border ${themes[color]}`}>
      <p className="text-[8px] uppercase tracking-widest opacity-60 mb-1">{label}</p>
      <p className="font-bold text-xs truncate">{value}</p>
    </div>
  );
};

const ContentCard: React.FC<{ title: string, desc: string, accent: string, small?: boolean }> = ({ title, desc, accent, small }) => (
  <div className={`glass rounded-[3rem] border-white/5 bg-gradient-to-br from-white/[0.02] to-transparent ${small ? 'p-8' : 'p-12'}`}>
    <h4 className={`cinzel font-bold text-white mb-6 ${small ? 'text-xl' : 'text-3xl'}`}>{title}</h4>
    <p className="text-slate-300 leading-relaxed italic font-light whitespace-pre-line text-sm md:text-base">{desc}</p>
  </div>
);

const RayCard: React.FC<{ label: string, ray: string, color: string }> = ({ label, ray, color }) => {
  const themes: any = {
    indigo: 'from-indigo-500/20 text-indigo-300 border-indigo-500/20',
    blue: 'from-blue-500/20 text-blue-300 border-blue-500/20',
    violet: 'from-violet-500/20 text-violet-300 border-violet-500/20'
  };
  return (
    <div className={`p-8 rounded-[2.5rem] glass border bg-gradient-to-br to-transparent ${themes[color]}`}>
      <p className="text-[9px] uppercase tracking-widest mb-2 opacity-60 font-bold">{label}</p>
      <p className="cinzel text-lg font-bold">{ray}</p>
    </div>
  );
};
