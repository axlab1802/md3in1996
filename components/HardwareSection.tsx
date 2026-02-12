import React from 'react';
import { SPECS, UI } from '../constants';

export const HardwareSection: React.FC = () => {
  return (
    <div className="space-y-8 font-sans">
      <div className="border-b-4 border-blue-800 pb-2">
         <h2 className="text-3xl font-bold text-white tracking-widest italic">
            {UI.hardware.title}
         </h2>
         <p className="text-blue-400 text-sm font-mono mt-1">MODEL: HAA-2510 / NTSC-J ── 日本が世界を変える</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8 items-start">
          <div className="flex-1 space-y-4">
              <blockquote className="bg-[#000040] text-blue-200 p-4 border-l-4 border-yellow-500 italic">
                {UI.hardware.quote}
              </blockquote>

              <p className="text-gray-300 text-sm leading-relaxed text-justify">
                  常識を疑え。CPUを2つ載せた。それでも足りないからもう1つ載せた。
                  「非対称マルチプロセッシング」──つまりCPUが役割分担して全力で殴り合う設計。
                  PowerPC RISCが計算を、68030が入出力を、VGE-Proが毎秒200万ポリゴンを叩き出す。
                  入力遅延？ ゼロだ。サターンの反省を全部ぶち込んだ。これが答えだ。
              </p>
              
                  <div className="bg-gray-800 p-2 border border-gray-600 text-center">
                  <span className="text-xs text-gray-400 block mb-1">暴力的構成図</span>
                  <div className="w-full h-32 border border-gray-600 bg-blue-900/20 relative flex items-center justify-center">
                      {/* CSS Drawing of Architecture */}
                      <div className="flex gap-4 items-center">
                          <div className="border border-white p-2 text-xs text-white bg-blue-800">CPU 1</div>
                          <div className="h-1 w-4 bg-white"></div>
                          <div className="border border-white p-4 text-xs text-white font-bold bg-black">BUS</div>
                          <div className="h-1 w-4 bg-white"></div>
                          <div className="border border-white p-2 text-xs text-white bg-green-800">VGE</div>
                      </div>
                  </div>
              </div>
          </div>

          <div className="flex-1 w-full">
            <table className="w-full border-collapse border-2 border-gray-600 text-sm shadow-lg">
                <thead>
                <tr className="metal-gradient">
                    <th className="border border-gray-500 p-2 text-left w-1/3">サブシステム</th>
                    <th className="border border-gray-500 p-2 text-left">技術詳細</th>
                </tr>
                </thead>
                <tbody className="bg-black">
                {SPECS.map((spec, index) => (
                    <tr key={index}>
                    <td className="border border-gray-700 text-blue-300 p-3 font-bold bg-[#000020]">{spec.component}</td>
                    <td className="border border-gray-700 text-gray-300 p-3 font-mono">
                        <div className="font-bold text-white">{spec.detail}</div>
                        {spec.subDetail && <div className="text-xs text-gray-500 mt-1">{spec.subDetail}</div>}
                    </td>
                    </tr>
                ))}
                </tbody>
            </table>
          </div>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          <div className="bg-gray-900 border border-blue-900 p-2 text-center">
              <div className="text-2xl text-white font-bold">128-bit</div>
              <div className="text-[10px] text-blue-400">メモリバス幅（正気か？）</div>
          </div>
          <div className="bg-gray-900 border border-blue-900 p-2 text-center">
              <div className="text-2xl text-white font-bold">16M</div>
              <div className="text-[10px] text-blue-400">ポリゴン/秒（暴力）</div>
          </div>
          <div className="bg-gray-900 border border-blue-900 p-2 text-center">
              <div className="text-2xl text-white font-bold">DVD</div>
              <div className="text-[10px] text-blue-400">当然対応</div>
          </div>
          <div className="bg-gray-900 border border-blue-900 p-2 text-center">
              <div className="text-2xl text-white font-bold">USB</div>
              <div className="text-[10px] text-blue-400">1996年にUSB！？</div>
          </div>
      </div>
    </div>
  );
};