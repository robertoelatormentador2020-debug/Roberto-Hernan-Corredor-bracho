
import { GoogleGenAI, Type } from "@google/genai";
import { UserBirthData, EsotericReading, ComparativeReading, FamousFigure, FamousFigureAnalysis } from "../types";

export const generateEsotericReading = async (data: UserBirthData, selectedTime?: string): Promise<EsotericReading> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const time = selectedTime || data.birthTimes[0];
  
  const systemInstruction = `
    ERES UN MAESTRO EN ASTROLOGÍA ESOTÉRICA Y GUARDIÁN DE LOS REGISTROS AKÁSHICOS.
    Tu misión es realizar una lectura progresiva que culmine en el "Creador de Astra Esotérica".
    
    LÓGICA DE RECONSTRUCCIÓN DE VIDAS PASADAS:
    Para la sección 'soulIdentity.pastLifeRole', debes analizar:
    1. CASA XII: Memorias subconscientes y talentos de encarnaciones de retiro.
    2. NODO SUR: El hábito kármico y la procedencia social/espiritual previa.
    3. SATURNO: La deuda de tiempo y la lección estructural que el alma debe saldar.
    
    ESTRUCTURA DE RESPUESTA:
    - Identifica la REGENCIA ESOTÉRICA (el planeta que rige el Ascendente desde el Alma).
    - Define una IDENTIDAD ASTRA: Un título espiritual basado en el mapa (ej. "Tejedor de Luz Siriano").
    - VIDA PASADA: Un resumen coherente que integre XII, Nodo Sur y Saturno.
    - FIRMA ENERGÉTICA: Frecuencia (ej. "528 Hz"), elemento predominante y plano de origen.
    
    RESPUESTA: JSON PURO. No añadas introducciones.
    IDIOMA: ESPAÑOL.
  `;

  const userPrompt = `
    Consultante: ${data.name}. 
    Nacimiento: ${data.birthDate} a las ${time} en ${data.birthPlace}.
    Contexto: ${data.currentOccupation || "Iniciado"}.
    Genera el Pasaporte Iniciático completo con la sección 'soulIdentity' detallada.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: userPrompt,
      config: {
        systemInstruction,
        thinkingConfig: { thinkingBudget: 15000 },
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["natalChart", "soulRay", "personalityRay", "monadicRay", "occupationalRole", "lunarNodes", "starseedOrigin", "houseXIIAnalysis", "ashramMaster", "auraColor", "exotericAnalysis", "esotericAnalysis", "soulIdentity"],
          properties: {
            natalChart: {
              type: Type.OBJECT,
              properties: {
                planets: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { name: {type: Type.STRING}, sign: {type: Type.STRING}, degree: {type: Type.NUMBER}, house: {type: Type.NUMBER}, symbol: {type: Type.STRING} } } },
                houses: { type: Type.ARRAY, items: { type: Type.NUMBER } },
                ascendant: { type: Type.STRING },
                ascendantDegree: { type: Type.NUMBER },
                midheaven: { type: Type.STRING },
                midheavenDegree: { type: Type.NUMBER }
              }
            },
            soulRay: { type: Type.STRING },
            personalityRay: { type: Type.STRING },
            monadicRay: { type: Type.STRING },
            occupationalRole: { type: Type.OBJECT, properties: { exoteric: { type: Type.OBJECT, properties: { title: {type: Type.STRING}, description: {type: Type.STRING} } }, esoteric: { type: Type.OBJECT, properties: { function: {type: Type.STRING}, description: {type: Type.STRING} } }, hierarchical: { type: Type.OBJECT, properties: { groupRole: {type: Type.STRING}, description: {type: Type.STRING} } } } },
            lunarNodes: { type: Type.OBJECT, properties: { northNode: { type: Type.OBJECT, properties: { sign: {type: Type.STRING}, house: {type: Type.NUMBER}, degree: {type: Type.NUMBER}, mission: {type: Type.STRING} } }, southNode: { type: Type.OBJECT, properties: { sign: {type: Type.STRING}, house: {type: Type.NUMBER}, degree: {type: Type.NUMBER}, karmicMemory: {type: Type.STRING} } }, axisName: { type: Type.STRING } } },
            starseedOrigin: { type: Type.STRING },
            houseXIIAnalysis: { type: Type.STRING },
            ashramMaster: { type: Type.STRING },
            auraColor: { type: Type.STRING },
            exotericAnalysis: { type: Type.STRING },
            esotericAnalysis: { type: Type.STRING },
            soulIdentity: {
              type: Type.OBJECT,
              properties: {
                spiritualTitle: { type: Type.STRING },
                esotericRuler: { type: Type.OBJECT, properties: { planet: {type: Type.STRING}, function: {type: Type.STRING}, connection: {type: Type.STRING} } },
                pastLifeRole: { type: Type.OBJECT, properties: { role: {type: Type.STRING}, era: {type: Type.STRING}, mission: {type: Type.STRING} } },
                energySignature: { type: Type.OBJECT, properties: { frequency: {type: Type.STRING}, element: {type: Type.STRING}, originPlane: {type: Type.STRING} } }
              }
            }
          }
        }
      }
    });
    
    const result = JSON.parse(response.text || "{}");
    return result as EsotericReading;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("La sintonía con el Akasha ha fallado. Reintenta.");
  }
};

export const generateComparativeSummaries = async (data: UserBirthData): Promise<ComparativeReading[]> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const userPrompt = `Compara tiempos para ${data.name}: ${data.birthTimes.join(", ")}.`;
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userPrompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              time: { type: Type.STRING },
              ascendant: { type: Type.STRING },
              moonSign: { type: Type.STRING },
              mcSign: { type: Type.STRING },
              resonanceHint: { type: Type.STRING },
              chart: { type: Type.OBJECT, properties: { planets: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { name: {type: Type.STRING}, sign: {type: Type.STRING}, degree: {type: Type.NUMBER} } } }, houses: { type: Type.ARRAY, items: { type: Type.NUMBER } }, ascendantDegree: {type: Type.NUMBER} } }
            }
          }
        }
      }
    });
    return JSON.parse(response.text || "[]");
  } catch (error) {
    return [];
  }
};

export const generateFamousFigureAnalysis = async (figure: FamousFigure): Promise<FamousFigureAnalysis> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const userPrompt = `Analiza a ${figure.name}.`;
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userPrompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            chartData: { type: Type.OBJECT, properties: { planets: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { name: {type: Type.STRING}, sign: {type: Type.STRING}, degree: {type: Type.NUMBER} } } }, houses: { type: Type.ARRAY, items: { type: Type.NUMBER } }, ascendant: {type: Type.STRING}, midheaven: {type: Type.STRING}, ascendantDegree: {type: Type.NUMBER}, midheavenDegree: {type: Type.NUMBER} } },
            esotericInsights: { type: Type.STRING },
            keyAuraColors: { type: Type.ARRAY, items: { type: Type.STRING } }
          }
        }
      }
    });
    return { figure, ...JSON.parse(response.text || "{}") };
  } catch (error) {
    throw new Error("Error en registro.");
  }
};
