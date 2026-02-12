import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Marquee } from './components/Marquee';
import { HardwareSection } from './components/HardwareSection';
import { SoftwareSection } from './components/SoftwareSection';
import { TowerSection } from './components/TowerSection';
import { DevZoneSection } from './components/DevZoneSection';
import { SoundSection } from './components/SoundSection';
import { BBSSection } from './components/BBSSection';
import { UI, THIRD_PARTY } from './constants';
import { Menu, X } from 'lucide-react';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    setIsMobileMenuOpen(false);
  };

  const renderContent = () => {
    switch (currentPage) {
      case 'hardware': return <HardwareSection />;
      case 'software': return <SoftwareSection />;
      case 'tower': return <TowerSection />;
      case 'dev': return <DevZoneSection />;
      case 'sound': return <SoundSection />;
      case 'bbs': return <BBSSection />;
      case 'thirdparty':
        return (
            <div className="space-y-6 animate-fade-in">
                <div className="border-b-4 border-yellow-600 pb-2 mb-6">
                    <h2 className="text-3xl font-bold text-white italic">GLOBAL PARTNERS</h2>
                    <p className="text-yellow-500 text-sm">THE WORLD'S BEST DEVELOPERS CHOOSE MD3</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {THIRD_PARTY.map((tp, i) => (
                        <div key={i} className="bg-gray-900 border-l-4 border-blue-600 p-4">
                            <h3 className="text-xl text-white font-bold">{tp.name}</h3>
                            <div className="text-xs text-gray-500 mb-2">{tp.region}</div>
                            <p className="text-gray-300 italic text-sm">
                                {tp.comment}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        );
      case 'home':
      default:
        return (
          <div className="text-center space-y-12 animate-fade-in">
            {/* Hero Banner */}
            <div className="relative border-y-4 border-blue-900 bg-black py-12 px-4 overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-30"></div>
                <div className="relative z-10">
                    <h1 className="text-5xl md:text-7xl font-black italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-white to-blue-400 mb-4" style={{ filter: 'drop-shadow(0 0 10px rgba(0,0,255,0.5))' }}>
                        MEGA DRIVE 3
                    </h1>
                    <p className="text-xl md:text-2xl text-blue-300 font-sans tracking-widest uppercase">
                        {UI.hero.subtitle}
                    </p>
                </div>
            </div>

            {/* Welcome Message */}
            <div className="max-w-2xl mx-auto bg-gray-900/80 border border-gray-600 p-6 shadow-2xl">
                <div className="flex items-center justify-center mb-4">
                    <div className="h-[1px] bg-gray-500 w-12 mr-4"></div>
                    <span className="text-gray-400 text-xs font-mono tracking-widest">OFFICIAL STATEMENT</span>
                    <div className="h-[1px] bg-gray-500 w-12 ml-4"></div>
                </div>
                <p className="text-gray-200 text-lg font-serif leading-relaxed">
                    {UI.hero.welcomeMessage}
                </p>
            </div>

            {/* Quick Links Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
                <button onClick={() => handleNavigate('hardware')} className="group bg-blue-900/30 border border-blue-600 p-4 hover:bg-blue-900 transition-all">
                    <div className="text-blue-300 font-bold mb-1 group-hover:text-white">HARDWARE</div>
                    <div className="text-[10px] text-gray-400">PowerPC Technology</div>
                </button>
                <button onClick={() => handleNavigate('software')} className="group bg-blue-900/30 border border-blue-600 p-4 hover:bg-blue-900 transition-all">
                    <div className="text-blue-300 font-bold mb-1 group-hover:text-white">SOFTWARE</div>
                    <div className="text-[10px] text-gray-400">Launch Titles</div>
                </button>
                <button onClick={() => handleNavigate('tower')} className="group bg-blue-900/30 border border-blue-600 p-4 hover:bg-blue-900 transition-all">
                    <div className="text-blue-300 font-bold mb-1 group-hover:text-white">EXPANSION</div>
                    <div className="text-[10px] text-gray-400">Tower System</div>
                </button>
            </div>

            <div className="mt-8">
                {/* Visual filler */}
                <div className="w-16 h-1 bg-blue-900 mx-auto animate-pulse"></div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen bg-[#000010] overflow-hidden select-none font-sans">
      <div className="scanlines"></div>
      
      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
            <div className="w-64 h-full bg-[#000030] border-r-2 border-blue-500 shadow-2xl relative">
                <button 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="absolute top-2 right-2 text-white bg-red-600 p-1 border border-white"
                >
                    <X size={20} />
                </button>
                <Sidebar onNavigate={handleNavigate} currentPage={currentPage} />
            </div>
            <div className="flex-1 bg-black/50 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)}></div>
        </div>
      )}

      {/* Desktop Sidebar */}
      <div className="w-[240px] flex-shrink-0 h-full hidden md:block z-30">
        <Sidebar onNavigate={handleNavigate} currentPage={currentPage} />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-full relative z-10">
        {/* Header */}
        <div className="h-auto bg-black border-b-2 border-gray-600 z-20 shadow-md">
           <div className="flex items-center justify-between px-4 md:px-6 py-3 metal-gradient relative">
              <div className="flex items-center gap-3">
                  {/* Mobile Menu Button */}
                  <button 
                    className="md:hidden text-black border-2 border-black p-1 hover:bg-white/20"
                    onClick={() => setIsMobileMenuOpen(true)}
                  >
                    <Menu size={24} />
                  </button>

                  <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-blue-700 rounded-full flex items-center justify-center text-white font-serif font-bold italic border-2 border-white shadow-lg">S</div>
                      <h1 className="text-sm md:text-lg font-bold italic tracking-tighter text-gray-900 drop-shadow-sm">
                         SEGA ENTERPRISES
                      </h1>
                  </div>
              </div>
              <div className="hidden md:flex text-[10px] font-mono gap-4 text-gray-900 font-bold opacity-80">
                 <span>TOKYO</span>
                 <span>SAN FRANCISCO</span>
                 <span>LONDON</span>
              </div>
           </div>
           <Marquee text="*** NEWS FLASH: SEGA UNVEILS MEGA DRIVE 3 AT TOKYO GAME SHOW *** VIRTUA FIGHTER 3 CONFIRMED LAUNCH TITLE *** PARTNERSHIP WITH YAMAHA FOR AUDIO CHIP ***" className="text-xs" />
        </div>

        {/* Content Scroll Area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-10 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] scrollbar-thin">
            <div className="max-w-5xl mx-auto min-h-full flex flex-col">
                <div className="flex-1">
                    {renderContent()}
                </div>

                {/* Footer */}
                <div className="mt-16 pt-8 border-t border-gray-800 text-center space-y-2 opacity-60 pb-8">
                    <p className="text-[10px] text-gray-500 font-sans tracking-widest">
                        {UI.footer.disclaimer}
                    </p>
                    <p className="text-[10px] text-blue-500">
                        {UI.footer.contact}
                    </p>
                </div>
            </div>
        </main>
      </div>
    </div>
  );
};

export default App;