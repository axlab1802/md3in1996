import React from 'react';
import { Disc, Cpu, Terminal, Speaker, Home, Users, Layers, MessageSquare } from 'lucide-react';

interface SidebarProps {
  onNavigate: (page: string) => void;
  currentPage: string;
}

export const Sidebar: React.FC<SidebarProps> = ({ onNavigate, currentPage }) => {
  const menuItems = [
    { id: 'home', label: 'トップ', icon: <Home size={14} /> },
    { id: 'hardware', label: '狂気のスペック', icon: <Cpu size={14} /> },
    { id: 'software', label: 'ソフト軍団', icon: <Disc size={14} /> },
    { id: 'tower', label: '積め!! TOWER', icon: <Layers size={14} /> },
    { id: 'sound', label: '魂のYM-Σ', icon: <Speaker size={14} /> },
    { id: 'bbs', label: '掲示板', icon: <MessageSquare size={14} /> },
    { id: 'thirdparty', label: '味方一覧', icon: <Users size={14} /> },
    { id: 'dev', label: '秘密基地', icon: <Terminal size={14} /> },
  ];

  return (
    <aside className="w-full h-full bg-[#000030] text-gray-300 border-r-2 border-gray-500 border-outset flex flex-col font-sans">
      <div className="bg-gradient-to-b from-blue-800 to-black p-4 text-center border-b-2 border-gray-600">
        <div className="border-2 border-white p-1 inline-block bg-blue-600 mb-1">
           <h2 className="font-bold text-lg italic text-white tracking-tighter">SEGA</h2>
        </div>
        <div className="text-[10px] text-gray-400 tracking-widest">unofficial</div>
      </div>

      <nav className="flex-1 overflow-y-auto">
        <ul className="flex flex-col">
          {menuItems.map((item) => (
            <li key={item.id} className="border-b border-[#000060]">
              <button
                onClick={() => onNavigate(item.id)}
                className={`w-full text-left px-4 py-3 flex items-center gap-3 transition-colors text-sm ${
                  currentPage === item.id 
                    ? 'bg-[#000080] text-white font-bold border-l-4 border-yellow-400' 
                    : 'hover:bg-[#000050] text-gray-400 hover:text-white'
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            </li>
          ))}
        </ul>
        
        <div className="p-4 mt-4">
           <div className="bg-black border border-gray-700 p-2 text-center">
              <p className="text-[10px] text-green-500 font-mono mb-1">サーバー</p>
              <div className="flex items-center justify-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                 <span className="text-xs text-green-500 font-mono">爆走中</span>
              </div>
           </div>
        </div>
        
        <div className="p-4 text-center">
            <button className="bg-gray-300 text-black border-2 border-white border-outset px-2 py-1 text-xs font-bold w-full mb-2">
                IE 3.0 ダウンロード
            </button>
            <button className="bg-gray-300 text-black border-2 border-white border-outset px-2 py-1 text-xs font-bold w-full">
                Netscape 取得
            </button>
        </div>
      </nav>
    </aside>
  );
};