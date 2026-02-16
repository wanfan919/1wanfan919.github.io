import React, { useEffect, useRef } from 'react';
import { GameState, DialogueNode } from '../types';
import { AVATARS } from '../constants';
import { ActionButton } from './UIComponents';
import { XCircle } from 'lucide-react';

interface DialogueSystemProps {
  node: DialogueNode | null;
  gameState: GameState;
  onChoice: (choiceId: string, text: string) => void;
}

export const DialogueSystem: React.FC<DialogueSystemProps> = ({ node, gameState, onChoice }) => {
  const bottomRef = useRef<HTMLDivElement>(null);

  // Auto scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [node, gameState.isThinking]);

  // Loading State
  if (gameState.isThinking) {
      return (
        <div className="flex flex-col h-full bg-slate-950 border-l border-slate-700 shadow-2xl relative z-20 p-8 items-center justify-center">
            <div className="animate-spin w-12 h-12 border-4 border-slate-800 border-t-orange-500 rounded-full mb-4"></div>
            <p className="text-orange-500 font-mono text-sm animate-pulse">正在构筑现实...</p>
            <p className="text-slate-600 font-mono text-xs mt-1">Constructing Reality...</p>
        </div>
      );
  }

  if (!node) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-slate-600 p-8 text-center italic font-serif opacity-50">
        <div className="w-16 h-16 border-2 border-slate-700 rounded-full mb-4 flex items-center justify-center">
          <span className="text-2xl">?</span>
        </div>
        <p>探索校园...</p>
        <p className="text-sm mt-2 font-mono">Wander the campus...</p>
        <div className="mt-8 text-xs font-mono text-slate-700">
            Click NPCs to interact.<br/>
            Time passes as you live.
        </div>
      </div>
    );
  }

  // Determine avatar
  let avatarUrl = AVATARS.WF; // Default
  if (node.speaker.toLowerCase().includes('zhi')) avatarUrl = AVATARS.ZHI;
  else if (node.speaker.toLowerCase().includes('tr')) avatarUrl = AVATARS.TR;
  else if (node.speaker.toLowerCase().includes('hwz')) avatarUrl = AVATARS.HWZ;
  else if (node.speaker.toLowerCase().includes('li')) avatarUrl = AVATARS.LI_XIA; // Li Xia or Liu
  else if (node.speaker.toLowerCase().includes('shuozi')) avatarUrl = AVATARS.SHUOZI;
  else if (node.speaker.toLowerCase().includes('lin')) avatarUrl = AVATARS.LIN_SHUN;
  else if (node.speaker.toLowerCase().includes('liu')) avatarUrl = AVATARS.TEACHER_LIU;
  else if (node.speaker.toLowerCase().includes('wang')) avatarUrl = AVATARS.TEACHER_WANG;
  else if (node.speaker.toLowerCase().includes('zhang')) avatarUrl = AVATARS.COACH_ZHANG;
  else if (node.speaker.toLowerCase().includes('cat')) avatarUrl = AVATARS.CAT_HUANG;
  else if (node.speaker.toLowerCase().includes('pianist')) avatarUrl = AVATARS.CRUSH;
  
  const isInternal = ['REPRESSION', 'SPIRIT', 'LOGIC', 'Internal', 'System', '灵感', '压抑', '逻辑'].some(k => node.speaker.includes(k));
  if (isInternal) avatarUrl = AVATARS.INTERNAL;

  const speakerColor = isInternal ? 'text-purple-400' : 'text-orange-400';

  return (
    <div className="flex flex-col h-full bg-slate-950 border-l border-slate-700 shadow-2xl relative z-20">
      
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="flex items-center">
            <div className="w-16 h-16 rounded-sm overflow-hidden border border-slate-600 mr-4 shadow-[0_0_15px_rgba(0,0,0,0.5)]">
                <img src={avatarUrl} alt={node.speaker} className="w-full h-full object-cover grayscale contrast-125" />
            </div>
            <div>
            <h2 className={`font-bold text-xl tracking-widest ${speakerColor}`}>{node.speaker}</h2>
            <span className="text-slate-500 text-xs font-mono uppercase">Day {gameState.day} // {gameState.time}</span>
            </div>
        </div>
        
        {/* Force Exit Button */}
        <button 
            onClick={() => onChoice('leave', '[LEAVE]')}
            className="text-slate-500 hover:text-rose-500 transition-colors p-2"
            title="End Conversation"
        >
            <XCircle size={24} />
        </button>
      </div>

      {/* Narrative */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 relative">
        <div className="prose prose-invert">
           <p className="mb-2 text-xl text-slate-200 leading-relaxed font-serif tracking-wide">{node.text}</p>
           {node.subtext && (
               <p className="mb-4 text-sm text-slate-500 font-mono leading-tight italic border-l-2 border-slate-800 pl-3">{node.subtext}</p>
           )}
        </div>
        <div ref={bottomRef} />
      </div>

      {/* Choices */}
      <div className="p-4 bg-slate-900 border-t border-slate-800 space-y-2 pb-8">
        {node.choices?.length > 0 ? (
            node.choices.map((choice) => (
                <ActionButton 
                    key={choice.id} 
                    variant="choice"
                    onClick={() => onChoice(choice.id, choice.text)}
                >
                    <div className="flex flex-col">
                        <span className="text-slate-200">{choice.text}</span>
                        {choice.subtext && <span className="text-slate-500 text-xs font-mono mt-0.5">{choice.subtext}</span>}
                    </div>
                </ActionButton>
            ))
        ) : (
             <div className="text-center text-slate-500 py-4 font-mono text-xs">
                <ActionButton variant="choice" onClick={() => onChoice('continue', 'Continue...')}>
                    <span className="text-slate-400">...</span>
                </ActionButton>
             </div>
        )}
      </div>
    </div>
  );
};