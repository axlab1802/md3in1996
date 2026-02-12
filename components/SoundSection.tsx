import React from 'react';
import { UI } from '../constants';

export const SoundSection: React.FC = () => {
  return (
    <div className="space-y-8 font-sans">
      <div className="border-b-4 border-purple-800 pb-2">
         <h2 className="text-3xl font-bold text-white tracking-widest italic">
            {UI.sound.title}
         </h2>
         <p className="text-purple-400 text-sm font-mono mt-1">この音を聴いたら、もう他のハードには戻れない。</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
          <div className="flex-1 bg-gray-900 p-6 border-2 border-gray-700 rounded-lg text-center">
               <div className="inline-block border-4 border-white p-1 bg-black mb-4">
                  <div className="bg-black text-white w-24 h-24 flex items-center justify-center border border-gray-800">
                      <div className="text-center">
                          <div className="text-2xl font-bold">YAMAHA</div>
                          <div className="text-xl italic font-serif text-purple-400">YM-Σ</div>
                          <div className="text-[9px] text-gray-500">JAPAN 9621</div>
                      </div>
                  </div>
               </div>
               <p className="text-gray-300 text-sm italic">
                   「FMの温かみとPCMの切れ味を混ぜたら、音が生きた。この音源、もはや楽器だよ。」
               </p>
               <p className="text-right text-xs text-gray-500 mt-2">- 古代祐三（「YM-Σのためなら何でも書く」宣言）</p>
          </div>

          <div className="flex-1 space-y-4">
              <h3 className="text-white font-bold border-b border-gray-600">音の暴力 ── 試聴せよ</h3>
              {UI.sound.trackList.map((track, i) => (
                  <div key={i} className="bg-[#000030] border border-gray-600 p-2 flex items-center justify-between hover:bg-[#000050] transition-colors cursor-pointer">
                      <div className="flex items-center gap-2">
                          <div className="w-6 h-6 bg-purple-900 flex items-center justify-center text-[10px] text-white rounded-full">♪</div>
                          <span className="text-sm text-gray-200">{track}</span>
                      </div>
                      <span className="text-xs text-gray-500 font-mono">0:45</span>
                  </div>
              ))}
              <div className="text-xs text-gray-500 text-center pt-2">
                  * Sound Blaster 16以上推奨。PC内蔵スピーカーで聴くな。YM-Σに失礼だ。
              </div>
          </div>
      </div>
    </div>
  );
};