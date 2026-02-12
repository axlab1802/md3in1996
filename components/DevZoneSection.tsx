import React from 'react';
import { UI } from '../constants';

export const DevZoneSection: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b-2 border-green-700 pb-2">
         <h2 className="text-2xl text-green-500 font-mono tracking-tighter">
            {UI.devzone.title}
         </h2>
         <span className="text-xs text-green-800 border border-green-800 px-2 py-1">VER 0.9.8 ベータ</span>
      </div>

      <div className="bg-[#001000] border border-green-900 p-6 font-mono text-sm text-green-400 shadow-[0_0_20px_rgba(0,255,0,0.1)]">
         <div className="text-center mb-6">
            <h3 className="text-white font-bold text-lg mb-2">MD3 SDK ── 武器庫はここだ</h3>
            <p className="text-xs text-green-600">{UI.devzone.warning}</p>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div>
               <h4 className="text-white border-b border-green-800 mb-2">グラフィックス (VGE-Pro)</h4>
               <ul className="list-disc pl-4 space-y-1 text-xs">
                  <li><a href="#" className="hover:text-white underline">ポリゴンソート API</a></li>
                  <li><a href="#" className="hover:text-white underline">テクスチャキャッシュ管理</a></li>
                  <li><a href="#" className="hover:text-white underline">ライティングエンジン v2.0</a></li>
               </ul>
            </div>
            <div>
               <h4 className="text-white border-b border-green-800 mb-2">音源 (YM-Sigma)</h4>
               <ul className="list-disc pl-4 space-y-1 text-xs">
                  <li><a href="#" className="hover:text-white underline">FM レジスタマップ</a></li>
                  <li><a href="#" className="hover:text-white underline">PCM ストリーミングガイド</a></li>
                  <li><a href="#" className="hover:text-white underline">MIDI 変換ツール</a></li>
               </ul>
            </div>
         </div>

         <div className="bg-black border border-green-800 p-4 relative group">
            <div className="absolute top-0 right-0 bg-green-900 text-black text-[10px] px-1">CODE_SAMPLE.C</div>
            <pre className="overflow-x-auto text-xs md:text-sm text-green-300">
               {UI.devzone.codeSnippet}
            </pre>
         </div>
      </div>
      
      <div className="flex gap-4 justify-center">
         <button className="bg-green-800 text-white px-4 py-2 text-xs font-bold hover:bg-green-700">開発キットをよこせ</button>
         <button className="bg-green-800 text-white px-4 py-2 text-xs font-bold hover:bg-green-700">BBSに突入</button>
      </div>
    </div>
  );
};