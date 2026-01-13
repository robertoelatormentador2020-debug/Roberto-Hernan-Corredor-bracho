
export enum RayType {
  Ray1 = "Ray 1: Voluntad o Poder",
  Ray2 = "Ray 2: Amor-Sabiduría",
  Ray3 = "Ray 3: Inteligencia Activa",
  Ray4 = "Ray 4: Armonía a través del Conflicto",
  Ray5 = "Ray 5: Conocimiento Concreto",
  Ray6 = "Ray 6: Devoción o Idealism",
  Ray7 = "Ray 7: Orden Ceremonial o Magia"
}

export interface RayInfo {
  id: number;
  name: string;
  color: string;
  quality: string;
  virtue: string;
  vice: string;
}

export type FigureCategory = 'Esoterismo' | 'Filosofía' | 'Historia' | 'Literatura' | 'Horror/Fantasía' | 'Cine';

export interface PlanetPosition {
  name: string;
  sign: string;
  degree: number;
  house: number;
  isRetrograde: boolean;
  symbol: string;
}

export interface NatalChartData {
  planets: PlanetPosition[];
  houses: number[]; 
  ascendant: string;
  ascendantDegree: number; 
  midheaven: string;
  midheavenDegree: number; 
}

export interface UserBirthData {
  name: string;
  birthDate: string;
  birthTimes: string[]; 
  birthPlace: string;
  currentOccupation?: string;
}

export interface UserSpiritualProfile {
  name: string;
  birthDate: string;
  birthTime: string;
  birthPlace: string;
  soulRay: string | null;
  personalityRay: string | null;
  monadicRay: string | null;
  mentalRay: string | null;
  starseedOrigin: string;
}

export interface LunarNodeData {
  northNode: { sign: string; house: number; degree: number; mission: string; ashramName: string };
  southNode: { sign: string; house: number; degree: number; origin: string; karmicMemory: string };
  axisName: string;
}

export interface OccupationalRole {
  exoteric: { title: string; description: string };
  esoteric: { function: string; description: string };
  hierarchical: { groupRole: string; description: string };
}

export interface SoulIdentity {
  spiritualTitle: string;
  esotericRuler: { planet: string; function: string; connection: string };
  pastLifeRole: { role: string; era: string; mission: string };
  energySignature: { frequency: string; element: string; originPlane: string };
}

export interface EsotericReading {
  natalChart: NatalChartData;
  soulRay: string;
  personalityRay: string;
  monadicRay: string;
  occupationalRole: OccupationalRole;
  lunarNodes: LunarNodeData;
  starseedOrigin: string;
  houseXIIAnalysis: string;
  ashramMaster: string;
  auraColor: string;
  exotericAnalysis: string;
  esotericAnalysis: string;
  soulIdentity: SoulIdentity; // Nuevo campo para la sección Creador
}

export interface ComparativeReading {
  time: string;
  ascendant: string;
  moonSign: string;
  mcSign: string;
  resonanceHint: string;
  chart: NatalChartData;
}

export interface FamousFigure {
  name: string;
  ray: number;
  ashram: string;
  role: string;
  description: string;
  era: string;
  category: FigureCategory;
}

export interface FamousFigureAnalysis {
  figure: FamousFigure;
  chartData: NatalChartData;
  esotericInsights: string;
  keyAuraColors: string[];
}
