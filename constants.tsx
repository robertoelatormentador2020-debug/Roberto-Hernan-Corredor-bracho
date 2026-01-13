
import { RayInfo, FamousFigure } from './types';

export const SEVEN_RAYS: RayInfo[] = [
  { id: 1, name: "Rayo 1: Voluntad y Poder", color: "from-blue-600 to-blue-900", quality: "Propósito, Dinamismo", virtue: "Valor, Iniciativa", vice: "Orgullo, Crueldad" },
  { id: 2, name: "Rayo 2: Amor-Sabiduría", color: "from-yellow-400 to-amber-600", quality: "Comprensión, Intuición", virtue: "Paciencia, Fidelidad", vice: "Amor frío, Retraimiento" },
  { id: 3, name: "Rayo 3: Inteligencia Activa", color: "from-rose-400 to-pink-600", quality: "Adaptabilidad, Creatividad", virtue: "Amplia visión, Intelecto", vice: "Orgullo intelectual, Intriga" },
  { id: 4, name: "Rayo 4: Armonía por el Conflicto", color: "from-gray-100 to-gray-400", quality: "Arte, Belleza, Unity", virtue: "Generosidad, Rapidez", vice: "Preocupación, Cobardía" },
  { id: 5, name: "Rayo 5: Conocimiento Concreto", color: "from-orange-400 to-orange-600", quality: "Ciencia, Verdad", virtue: "Exactitud, Persistencia", vice: "Estrechez mental, Crítica" },
  { id: 6, name: "Rayo 6: Devoción e Idealismo", color: "from-indigo-600 to-purple-900", quality: "Lealtad, Reverencia", virtue: "Sacrificio, Amor ardiente", vice: "Fanatismo, Exclusión" },
  { id: 7, name: "Rayo 7: Orden Ceremonial", color: "from-violet-500 to-fuchsia-700", quality: "Magia blanca, Servicio", virtue: "Cortesía, Perseverancia", vice: "Formalismo, Sectarismo" }
];

export const STARSEED_LINEAGES: Record<string, { mission: string, traits: string[], legacy: string }> = {
  "Siriano": {
    mission: "Guardianes de la geometría sagrada y la estructura evolutiva.",
    traits: ["Sabiduría profunda", "Afinidad con el agua", "Liderazgo silencioso"],
    legacy: "Conexión con el conocimiento de Lemuria y el antiguo Egipto."
  },
  "Pleyadiano": {
    mission: "Sembradores de amor incondicional y sanación vibratoria.",
    traits: ["Sensibilidad artística", "Empatía extrema", "Sanadores naturales"],
    legacy: "Legado de armonización en la transición de la Atlántida."
  },
  "Arcturiano": {
    mission: "Maestros del diseño mental y la tecnología espiritual de quinta dimensión.",
    traits: ["Intelecto superior", "Clariviridencia", "Habilidades técnicas"],
    legacy: "Arquitectos de templos de sanación y rejillas energéticas."
  },
  "Andromedano": {
    mission: "Buscadores de libertad y expansión de la conciencia creativa.",
    traits: ["Independencia", "Adaptabilidad", "Amor por el movimiento"],
    legacy: "Guías en eras de exploración y cambio radical de paradigma."
  },
  "Orión": {
    mission: "Equilibrio entre la mente lógica y el poder del corazón.",
    traits: ["Pensamiento analítico", "Disciplina", "Búsqueda de la verdad"],
    legacy: "Trascendencia del conflicto dual hacia la síntesis del conocimiento."
  },
  "Lirano": {
    mission: "Ancestros fundadores; protectores de la voluntad divina original.",
    traits: ["Valentía", "Fuerza vital", "Autoridad espiritual"],
    legacy: "Pioneros en la colonización de mundos y la defensa de la luz."
  }
};

export const FAMOUS_RESONANCES: FamousFigure[] = [
  // Ray 1: Will & Power
  { name: "Annie Besant", ray: 1, ashram: "Maestro M.", role: "Líder Teosófica / Activista", era: "Siglo XIX-XX", description: "Voluntad aplicada a la reforma social y el liderazgo de la Sociedad Teosófica.", category: 'Esoterismo' },
  { name: "Winston Churchill", ray: 1, ashram: "Maestro M.", role: "Estadista / Autor", era: "Siglo XX", description: "Voluntad indomable que sostuvo la libertad de Europa.", category: 'Historia' },
  { name: "Christopher Nolan", ray: 1, ashram: "Maestro M.", role: "Cineasta", era: "Contemporáneo", description: "Dominio absoluto sobre la estructura temporal y la voluntad de precisión arquitectónica en el cine.", category: 'Cine' },

  // Ray 2: Love-Wisdom
  { name: "Helena Blavatsky", ray: 2, ashram: "Maestro K.H.", role: "Fundadora de la Teosofía", era: "Siglo XIX", description: "La gran mensajera de la sabiduría de los Maestros para la era moderna.", category: 'Esoterismo' },
  { name: "Alice Bailey", ray: 2, ashram: "Maestro D.K.", role: "Escritora Esotérica", era: "Siglo XX", description: "Canal de la Jerarquía para revelar el tratado sobre los Siete Rayos y la Psicología Esotérica.", category: 'Esoterismo' },
  { name: "Carl Jung", ray: 2, ashram: "Maestro K.H.", role: "Psiquiatra / Alquimista", era: "Siglo XX", description: "Sabiduría aplicada al descubrimiento del Inconsciente Colectivo y los Arquetipos del Alma.", category: 'Filosofía' },
  { name: "J.R.R. Tolkien", ray: 2, ashram: "Maestro K.H.", role: "Filólogo / Autor", era: "Siglo XX", description: "Creador de mitologías fundadas en la sabiduría ancestral.", category: 'Horror/Fantasía' },

  // Ray 3: Active Intelligence
  { name: "Manly P. Hall", ray: 3, ashram: "El Veneciano", role: "Erudito Esotérico", era: "Siglo XX", description: "Inteligencia enciclopédica que sintetizó todas las enseñanzas secretas de todas las edades.", category: 'Esoterismo' },
  { name: "Paracelso", ray: 3, ashram: "El Veneciano", role: "Alquimista / Médico", era: "Siglo XVI", description: "Inteligencia aplicada a la transmutación de la materia y el conocimiento de la naturaleza elemental.", category: 'Esoterismo' },
  { name: "Martin Scorsese", ray: 3, ashram: "El Veneciano", role: "Cineasta", era: "Contemporáneo", description: "Uso del intelecto agudo para analizar la moralidad humana.", category: 'Cine' },

  // Ray 4: Harmony through Conflict
  { name: "Nicholas Roerich", ray: 4, ashram: "Maestro Serapis Bey", role: "Pintor / Explorador", era: "Siglo XX", description: "Buscador de la armonía espiritual a través del arte y la paz en Asia Central.", category: 'Esoterismo' },
  { name: "William Blake", ray: 4, ashram: "Maestro Serapis Bey", role: "Poeta / Místico", era: "Siglo XVIII-XIX", description: "Visión profética que reconcilió los opuestos a través de la imaginación divina.", category: 'Literatura' },
  { name: "Guillermo del Toro", ray: 4, ashram: "Maestro Serapis Bey", role: "Cineasta", era: "Contemporáneo", description: "Buscador de la armonía y la belleza en lo monstruoso.", category: 'Cine' },

  // Ray 5: Concrete Knowledge
  { name: "Rudolf Steiner", ray: 5, ashram: "Maestro Hilarión", role: "Fundador de la Antroposofía", era: "Siglo XX", description: "Científico de lo espiritual que trajo el conocimiento concreto de los mundos superiores a la educación y la agricultura.", category: 'Esoterismo' },
  { name: "Francis Bacon", ray: 5, ashram: "Maestro Hilarión", role: "Filósofo / Estadista", era: "Siglo XVII", description: "Arquitecto del método científico moderno y presunto canal de la sabiduría rosacruz.", category: 'Filosofía' },
  { name: "James Cameron", ray: 5, ashram: "Maestro Hilarión", role: "Cineasta", era: "Contemporáneo", description: "Obsesión por la innovación tecnológica para revelar nuevas realidades.", category: 'Cine' },

  // Ray 6: Devotion & Idealism
  { name: "C.W. Leadbeater", ray: 6, ashram: "Maestro Jesús", role: "Clairvidente Teosófico", era: "Siglo XIX-XX", description: "Devoción al estudio de los planos invisibles y la química oculta.", category: 'Esoterismo' },
  { name: "Teresa de Ávila", ray: 6, ashram: "Maestro Jesús", role: "Mística", era: "Siglo XVI", description: "Devoción absoluta al ideal del Castillo Interior y la unión con lo divino.", category: 'Esoterismo' },
  { name: "George Lucas", ray: 6, ashram: "Maestro Jesús", role: "Cineasta / Creador", era: "Contemporáneo", description: "Devoción al ideal heroico y la mitología de la fuerza.", category: 'Cine' },

  // Ray 7: Ceremonial Order
  { name: "Comte de Saint Germain", ray: 7, ashram: "Maestro R.", role: "Alquimista / Adepto", era: "Eterno", description: "Maestro del orden ceremonial, la magia transmutadora y la libertad de las naciones.", category: 'Esoterismo' },
  { name: "Aleister Crowley", ray: 7, ashram: "Maestro R.", role: "Ocultista", era: "Siglo XX", description: "Reformador del ritual ceremonial y explorador de la voluntad mágica absoluta.", category: 'Esoterismo' },
  { name: "Eliphas Levi", ray: 7, ashram: "Maestro R.", role: "Mago / Autor", era: "Siglo XIX", description: "Restaurador de la magia ceremonial y el simbolismo del Tarot en occidente.", category: 'Esoterismo' },
  { name: "Wes Anderson", ray: 7, ashram: "Maestro R.", role: "Cineasta", era: "Contemporáneo", description: "Maestro de la simetría ceremonial y el orden estético ritualizado.", category: 'Cine' }
];

export const STARSEED_TYPES = [
  "Siriano", "Pleyadiano", "Arcturiano", "Orión", "Andromedano", "Lirano", "Vega", "Antares"
];

export const ROOT_CIVILIZATIONS = [
  "Lemuria", "Atlántida", "Civilización Aria", "Futura 6ta Raza Raíz"
];
