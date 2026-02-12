import React, { useState } from 'react';
import { GAMES } from '../constants';
import { Game } from '../types';
import { Blink } from './Blink';
import { X } from 'lucide-react';

export const SoftwareSection: React.FC = () => {
    const [selectedImage, setSelectedImage] = useState<string | null>(null);
    const launchGames = GAMES.filter(g => g.isLaunch);
    const futureGames = GAMES.filter(g => !g.isLaunch);

    const GameCard = ({ game }: { game: Game }) => (
        <div className="flex gap-4 bg-[#000030] border border-gray-600 p-2 hover:border-blue-400 transition-colors animate-fade-in">
            <div className="flex-shrink-0 relative group cursor-pointer" onClick={() => setSelectedImage(game.imageUrl)}>
                <img
                    src={game.imageUrl}
                    width="140"
                    height="100"
                    alt={game.title}
                    className="border border-gray-500 object-cover h-full w-[140px] bg-black group-hover:opacity-80 transition-opacity"
                />
                {game.isLaunch && <div className="absolute top-0 left-0 bg-red-600 text-white text-[10px] font-bold px-1 shadow-md">ローンチ</div>}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="bg-black/70 text-white text-xs px-2 py-1 rounded border border-white">ZOOM</span>
                </div>
            </div>
            <div className="flex-1 flex flex-col justify-between">
                <div>
                    <h3 className="text-lg font-bold text-yellow-400 font-sans tracking-tight leading-none mb-1">
                        {game.title}
                    </h3>
                    <div className="text-xs text-blue-300 mb-2">{game.publisher} | {game.genre}</div>
                    <p className="text-xs text-gray-300 leading-tight mb-2">
                        {game.description}
                    </p>
                </div>
                <div className="flex gap-2 text-[9px] font-mono text-gray-400 border-t border-gray-700 pt-1 mt-1">
                    <span>{game.media}</span>
                    {game.isHddCompatible && <span className="bg-gray-700 text-white px-1">HDD対応</span>}
                    {game.isNetCompatible && <span className="bg-blue-900 text-white px-1">ネット対戦</span>}
                </div>
            </div>
        </div>
    );

    return (
        <div className="space-y-8 animate-fade-in relative">
            <div>
                <div className="flex items-center justify-between border-b-2 border-red-600 mb-4 pb-1">
                    <h2 className="text-2xl font-bold text-white font-sans italic">ローンチ日に全弾投下 (1996.12.12)</h2>
                    <Blink><span className="text-red-500 font-bold text-sm">今すぐ買え!!</span></Blink>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {launchGames.map(game => <GameCard key={game.id} game={game} />)}
                </div>
            </div>

            <div>
                <div className="flex items-center justify-between border-b-2 border-blue-600 mb-4 pb-1">
                    <h2 className="text-2xl font-bold text-white font-sans italic">1997年の弾薬庫</h2>
                    <span className="text-blue-400 text-sm font-mono">鋭意暴走開発中</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {futureGames.map(game => <GameCard key={game.id} game={game} />)}
                </div>
            </div>

            <div className="bg-gray-900 border-2 border-dashed border-gray-600 p-4 text-center mt-8">
                <p className="text-gray-400 text-sm">
                    世界中のパートナーから50本以上が開発中。弾は尽きない。
                </p>
            </div>

            {/* Image Modal */}
            {selectedImage && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
                    onClick={() => setSelectedImage(null)}
                >
                    <div className="relative max-w-4xl w-full bg-black border-2 border-blue-500 shadow-2xl p-1" onClick={e => e.stopPropagation()}>
                        <button
                            className="absolute -top-4 -right-4 bg-red-600 text-white p-2 rounded-full border-2 border-white hover:bg-red-700 transition"
                            onClick={() => setSelectedImage(null)}
                        >
                            <X size={20} />
                        </button>
                        <img
                            src={selectedImage}
                            alt="Game Screenshot"
                            className="w-full h-auto max-h-[80vh] object-contain block"
                        />
                        <div className="absolute bottom-2 right-2 text-white/50 text-xs font-mono">
                            MEGA DRIVE 3 ACTUAL SCREENSHOT
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};