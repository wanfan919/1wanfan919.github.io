import React, { useState, useEffect } from 'react';
import { GameState, LocationId, Coordinates, Npc } from '../types';
import { LOCATIONS } from '../constants';
import { MapPin, ArrowRightCircle } from 'lucide-react';

interface WorldMapProps {
  gameState: GameState;
  npcs: Npc[];
  onMove: (pos: Coordinates) => void;
  onInteract: (npc: Npc) => void;
  onLocationChange: (loc: LocationId) => void;
}

export const WorldMap: React.FC<WorldMapProps> = ({ gameState, npcs, onMove, onInteract, onLocationChange }) => {
  const currentLocation = LOCATIONS[gameState.currentLocation];
  
  // Local state for smooth movement visualization
  const [visualPos, setVisualPos] = useState(gameState.playerPos);

  // Simple lerp for movement
  useEffect(() => {
    let animationFrame: number;
    const animate = () => {
      const dx = gameState.playerPos.x - visualPos.x;
      const dy = gameState.playerPos.y - visualPos.y;
      
      if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
        setVisualPos(prev => ({
          x: prev.x + dx * 0.1,
          y: prev.y + dy * 0.1
        }));
        animationFrame = requestAnimationFrame(animate);
      }
    };
    animate();
    return () => cancelAnimationFrame(animationFrame);
  }, [gameState.playerPos, visualPos]);

  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // If dialogue is open, prevent movement (game rule)
    if (gameState.activeDialogueNode) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Scale visual clicks to internal coordinates (assuming 800x600 logical size)
    // We are forcing the container to be responsive, so we need ratio
    const scaleX = 800 / rect.width;
    const scaleY = 600 / rect.height;

    onMove({ x: x * scaleX, y: y * scaleY });
  };

  const handleInteract = (e: React.MouseEvent, npc: Npc) => {
    e.stopPropagation();
    // Distance check? Let's just allow it for this demo
    onInteract(npc);
  };

  // Filter NPCs for current location
  const activeNpcs = npcs.filter(n => n.location === gameState.currentLocation);

  return (
    <div className="w-full h-full bg-black relative overflow-hidden select-none cursor-crosshair">
       {/* Background Layer with pseudo-3D transform */}
       <div 
         className="w-full h-full relative"
         onClick={handleMapClick}
       >
         {/* The image acts as the floor */}
         <img 
            src={currentLocation.backgroundUrl} 
            alt={currentLocation.name}
            className="w-full h-full object-cover opacity-60 transition-opacity duration-1000"
         />
         
         {/* Vignette */}
         <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle,transparent_20%,#0f172a_100%)]"></div>

         {/* Floor grid effect for CRPG feel */}
         <div className="absolute inset-0 pointer-events-none opacity-10 bg-[linear-gradient(0deg,transparent_24%,#ffffff_25%,#ffffff_26%,transparent_27%,transparent_74%,#ffffff_75%,#ffffff_76%,transparent_77%,transparent),linear-gradient(90deg,transparent_24%,#ffffff_25%,#ffffff_26%,transparent_27%,transparent_74%,#ffffff_75%,#ffffff_76%,transparent_77%,transparent)] bg-[length:50px_50px] [transform:perspective(500px)_rotateX(20deg)] origin-bottom"></div>

         {/* Player Character */}
         <div 
            className="absolute w-24 h-24 transform -translate-x-1/2 -translate-y-full transition-all pointer-events-none z-20"
            style={{ 
                left: `${(visualPos.x / 800) * 100}%`, 
                top: `${(visualPos.y / 600) * 100}%`,
            }}
         >
            {/* Simple CSS shape for character, replacing with uploaded logic concept */}
            <div className="relative group">
                {/* Shadow */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-4 bg-black/50 blur-sm rounded-[100%]"></div>
                {/* Sprite Container */}
                <div className="w-full h-full flex flex-col items-center">
                    <img 
                        src="https://picsum.photos/seed/wf/100/100" // Use the placeholder for WF
                        className="w-16 h-16 rounded-full border-2 border-slate-200 grayscale contrast-125 bg-slate-800"
                        alt="WF"
                    />
                    <div className="bg-slate-900 text-white text-[10px] px-2 py-0.5 rounded mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        你 (You)
                    </div>
                </div>
            </div>
         </div>

         {/* NPCs */}
         {activeNpcs.map(npc => (
            <div
                key={npc.id}
                className="absolute w-20 h-20 transform -translate-x-1/2 -translate-y-full z-10 cursor-pointer hover:scale-110 transition-transform duration-200"
                style={{
                    left: `${(npc.position.x / 800) * 100}%`,
                    top: `${(npc.position.y / 600) * 100}%`
                }}
                onClick={(e) => handleInteract(e, npc)}
            >
                <div className="relative flex flex-col items-center group">
                     {/* Interaction Indicator */}
                     <div className="absolute -top-8 animate-bounce text-orange-400 opacity-0 group-hover:opacity-100">
                        <ArrowRightCircle size={24} />
                     </div>
                     {/* Shadow */}
                     <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-3 bg-black/50 blur-sm rounded-[100%]"></div>
                     <img 
                        src={npc.avatar} 
                        className="w-14 h-14 rounded-full border-2 border-orange-500/50 grayscale contrast-125 object-cover"
                        alt={npc.name} 
                     />
                     <div className="mt-1 flex flex-col items-center">
                        <span className="bg-black/80 text-orange-200 text-xs px-2 py-0.5 rounded border border-orange-900/50 backdrop-blur-md whitespace-nowrap">
                            {npc.name}
                        </span>
                        <span className="text-[10px] text-orange-400/80 bg-black/40 px-1 rounded mt-0.5">
                            {npc.nameEn}
                        </span>
                     </div>
                </div>
            </div>
         ))}

         {/* Location Travel Points (Poor man's portals) */}
         <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2 z-30">
            {Object.values(LocationId).map((loc) => (
                <button
                    key={loc}
                    onClick={(e) => { e.stopPropagation(); onLocationChange(loc); }}
                    className={`px-4 py-2 flex flex-col items-center tracking-widest border transition-colors ${
                        gameState.currentLocation === loc 
                        ? 'bg-slate-200 text-slate-900 border-white' 
                        : 'bg-slate-900/80 text-slate-400 border-slate-700 hover:border-slate-400 hover:text-white'
                    }`}
                >
                    <span className="text-sm font-bold">{LOCATIONS[loc].name}</span>
                    <span className="text-[10px] opacity-70 font-mono uppercase">{LOCATIONS[loc].nameEn}</span>
                </button>
            ))}
         </div>
       </div>

       {/* Floating Location Name */}
       <div className="absolute top-8 left-8 pointer-events-none z-30">
            <h1 className="text-4xl font-serif text-white drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] tracking-wider">
                {currentLocation.name}
            </h1>
            <p className="text-lg font-mono text-orange-400/80 uppercase tracking-widest mt-1">
                {currentLocation.nameEn}
            </p>
            <div className="h-1 w-24 bg-orange-500 mt-2"></div>
       </div>
    </div>
  );
};