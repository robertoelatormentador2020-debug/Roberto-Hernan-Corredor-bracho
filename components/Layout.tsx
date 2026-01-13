
import React, { useState } from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Carta Natal', id: 'natal-chart-section' },
    { label: 'Creador / Identidad', id: 'creator-section' },
    { label: 'Ashram', id: 'ashram-section' },
    { label: 'Biblioteca', id: 'library-section' },
    { label: 'Akasha', id: 'akashic-section' }
  ];

  const scrollToSection = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#05070a] text-slate-100 flex flex-col relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-900/10 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-violet-900/10 blur-[120px] rounded-full"></div>
      
      <header className="sticky top-0 z-[100] glass border-b border-white/5 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4 group cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            <div className="w-10 h-10 rounded-full ray-gradient flex items-center justify-center p-[2.5px] group-hover:rotate-180 transition-transform duration-700">
              <div className="w-full h-full bg-[#05070a] rounded-full flex items-center justify-center">
                <span className="text-xl">✨</span>
              </div>
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-[0.2em] uppercase cinzel bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-400 to-slate-400">
                AstraEsoterica
              </h1>
              <p className="text-[8px] uppercase tracking-[0.4em] text-slate-500 font-bold -mt-1">Portal del Alma Integral</p>
            </div>
          </div>

          <nav className="hidden lg:flex gap-4 text-[9px] uppercase tracking-[0.3em] font-bold text-slate-400">
            {navLinks.map((link, idx) => (
              <a 
                key={idx}
                href={`#${link.id}`} 
                onClick={(e) => scrollToSection(e, link.id)}
                className="hover:text-white hover:bg-white/5 px-3 py-2 rounded-lg transition-all"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button 
            className="lg:hidden p-2 text-slate-400 hover:text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? '✕' : '☰'}
          </button>
        </div>

        {isMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full glass border-b border-white/10 animate-in slide-in-from-top duration-300">
            <nav className="flex flex-col p-6 space-y-4">
              {navLinks.map((link, idx) => (
                <a 
                  key={idx}
                  href={`#${link.id}`} 
                  onClick={(e) => scrollToSection(e, link.id)}
                  className="text-xs uppercase tracking-widest text-slate-300 py-3 border-b border-white/5 hover:text-blue-400"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        )}
      </header>

      <main className="flex-grow relative z-10">
        {children}
      </main>

      <footer className="py-12 border-t border-white/5 bg-[#030407] text-center text-slate-500 text-sm relative z-20">
        <div className="max-w-4xl mx-auto px-6 space-y-6">
          <div className="w-12 h-px bg-blue-500/30 mx-auto"></div>
          <p className="cinzel tracking-[0.4em] text-[10px] text-slate-400">Que la Luz, el Amor y el Poder restablezcan el Plan en la Tierra.</p>
          <div className="flex justify-center gap-8 text-[8px] uppercase tracking-widest font-bold">
            <a href="#" className="hover:text-blue-400">Privacidad</a>
            <a href="#" className="hover:text-blue-400">Términos</a>
            <a href="#" className="hover:text-blue-400">Donaciones</a>
          </div>
          <p className="text-[10px]">&copy; 2024 AstraEsoterica</p>
        </div>
      </footer>
    </div>
  );
};
