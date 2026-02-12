import React, { useState } from 'react';
import { MODULES, UI } from '../constants';
import { CheckSquare, Square } from 'lucide-react';

export const TowerSection: React.FC = () => {
  const [activeModules, setActiveModules] = useState<Set<string>>(new Set(['base']));

  const toggleModule = (id: string) => {
    if (id === 'base') return; // Cannot uncheck base
    const newSet = new Set(activeModules);
    if (newSet.has(id)) {
        newSet.delete(id);
    } else {
        newSet.add(id);
    }
    setActiveModules(newSet);
  };

  const getPrice = () => {
    let total = 0;
    MODULES.forEach(m => {
        if (activeModules.has(m.id)) {
            total += parseInt(m.price.replace('$', ''));
        }
    });
    return total;
  };

  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-500 font-sans italic mb-2">
            {UI.tower.title}
        </h2>
        <p className="text-blue-300 text-sm">完成品なんて概念はない。積め。拡張しろ。お前だけの怪物を組み上げろ。</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
          {/* Simulator Visualizer */}
          <div className="flex-1 flex flex-col items-center justify-end min-h-[400px] bg-gradient-to-b from-[#000020] to-[#000040] border-4 border-gray-600 border-inset p-8 relative overflow-hidden">
             <div className="scanlines absolute inset-0"></div>
             
             {/* Render Modules Stacked */}
             <div className="flex flex-col items-center relative z-10 transition-all duration-500">
                {/* Top Addon (32X) */}
                {activeModules.has('gpu') && (
                    <div className="w-32 h-16 bg-gray-800 border-x-4 border-t-4 border-gray-500 rounded-t-lg mb-[-4px] flex items-center justify-center shadow-lg transform transition-transform animate-slide-down">
                        <span className="text-[10px] text-gray-400 font-bold">32X</span>
                    </div>
                )}
                
                <div className="flex items-end">
                    {/* Left Side Addon (HDD) */}
                    {activeModules.has('hdd') && (
                         <div className="w-12 h-40 bg-gray-800 border-y-4 border-l-4 border-gray-500 rounded-l-lg mr-[-2px] flex items-center justify-center shadow-lg">
                            <span className="text-[10px] text-gray-400 font-bold -rotate-90 whitespace-nowrap">GIGA-DRIVE</span>
                        </div>
                    )}

                    {/* Base Unit */}
                    <div className="w-48 h-24 bg-black border-4 border-gray-400 rounded-lg flex flex-col items-center justify-center relative shadow-2xl z-20">
                        <div className="w-32 h-2 bg-gray-800 mb-2 rounded-full"></div>
                        <span className="text-xs text-white font-bold tracking-widest italic">SEGA MD3</span>
                        <div className="absolute bottom-2 right-4 w-2 h-2 bg-red-500 rounded-full animate-pulse shadow-[0_0_10px_red]"></div>
                        {activeModules.has('sound') && (
                            <div className="absolute -right-4 top-4 w-4 h-16 bg-green-900 border border-green-500 rounded-r"></div>
                        )}
                    </div>
                </div>

                {/* Bottom Addon (DVD) */}
                {activeModules.has('dvd') && (
                    <div className="w-56 h-12 bg-gray-800 border-x-4 border-b-4 border-gray-500 rounded-b-lg mt-[-4px] flex items-center justify-center shadow-lg relative z-0">
                         <div className="w-40 h-1 bg-black"></div>
                         <span className="absolute left-4 text-[8px] text-gray-400">DVD</span>
                    </div>
                )}
             </div>
             
             <div className="mt-8 text-center font-mono text-green-500 text-xs">
                 推定合計: <span className="text-white text-lg">${getPrice()}</span>
             </div>
          </div>

          {/* Controls */}
          <div className="flex-1 space-y-4">
              <h3 className="text-white border-b border-gray-600 pb-1">装着可能パーツ【全部載せを推奨】</h3>
              <div className="space-y-3">
                  {MODULES.map(mod => (
                      <div 
                        key={mod.id} 
                        onClick={() => toggleModule(mod.id)}
                        className={`p-3 border border-gray-600 cursor-pointer transition-colors flex gap-3 ${
                            activeModules.has(mod.id) ? 'bg-blue-900/40 border-blue-400' : 'bg-black hover:bg-gray-900'
                        }`}
                      >
                          <div className={`mt-1 ${activeModules.has(mod.id) ? 'text-blue-400' : 'text-gray-600'}`}>
                              {activeModules.has(mod.id) ? <CheckSquare size={16}/> : <Square size={16}/>}
                          </div>
                          <div>
                              <div className="flex justify-between items-center w-full">
                                  <span className={`font-bold text-sm ${activeModules.has(mod.id) ? 'text-white' : 'text-gray-400'}`}>{mod.name}</span>
                                  <span className="text-xs font-mono text-yellow-500">{mod.price}</span>
                              </div>
                              <p className="text-xs text-gray-400 mt-1">{mod.description}</p>
                              <div className="text-[10px] text-gray-500 mt-1 font-mono">
                                  スペック: {mod.specs.join(', ')}
                              </div>
                          </div>
                      </div>
                  ))}
              </div>
          </div>
      </div>

      <div className="bg-black border border-green-800 p-2 font-mono text-xs text-green-500 h-24 overflow-y-auto">
         {activeModules.has('base') && <div>&gt; MD3本体 検出... 心臓、鼓動開始。[OK]</div>}
         {activeModules.has('dvd') && <div>&gt; DVDユニット ドッキング完了。映像の海へダイブせよ。[OK]</div>}
         {activeModules.has('hdd') && <div>&gt; GIGA-DRIVE 初期化... 2048MB、お前の野望を全て記録する。</div>}
         {activeModules.has('gpu') && <div>&gt; VGE-BOOSTER 覚醒!! ポリゴン処理限界突破!!</div>}
         {activeModules.has('sound') && <div>&gt; SOUND BLASTER LINK 接続... 音の洪水が始まる。</div>}
         <div className="animate-pulse">_</div>
      </div>
    </div>
  );
};