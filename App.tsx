import React, { useState, useEffect } from 'react';
import { GameState, LocationId, StatType, DialogueNode, Npc, Coordinates, TimeOfDay } from './types';
import { LOCATIONS, NPCS, INITIAL_RELATIONSHIPS, INITIAL_NPC_STATE, DEFAULT_NOVEL_CONTENT } from './constants';
import { DialogueSystem } from './components/DialogueSystem';
import { WorldMap } from './components/WorldMap';
import { StatBar } from './components/UIComponents';
import { generateDialogue } from './services/gm';
import { getPremadeNode } from './services/dialogueManager';
import { NovelReader } from './components/NovelReader';
import { BookOpen, Map as MapIcon, Clock, Heart, FastForward } from 'lucide-react';

const INITIAL_STATE: GameState = {
  currentLocation: LocationId.CLASS_3_5,
  playerPos: { x: 400, y: 300 },
  targetPos: null,
  stats: {
    [StatType.SPIRIT]: 3,
    [StatType.REPRESSION]: 5,
    [StatType.LOGIC]: 4
  },
  relationships: INITIAL_RELATIONSHIPS,
  npcState: INITIAL_NPC_STATE,
  inventory: [],
  novelContent: DEFAULT_NOVEL_CONTENT,
  novelProgress: 5,
  day: 50,
  time: TimeOfDay.MORNING,
  interactionCount: 0,
  plotPhase: 'NORMAL',
  activeDialogueNode: null,
  dialogueHistory: [],
  flags: {},
  isThinking: false,
  isReadingNovel: false
};

const TIME_CYCLE = [
    TimeOfDay.MORNING,
    TimeOfDay.NOON,
    TimeOfDay.AFTERNOON,
    TimeOfDay.EVENING,
    TimeOfDay.NIGHT
];

export default function App() {
  const [gameState, setGameState] = useState<GameState>(INITIAL_STATE);
  const [currentNpc, setCurrentNpc] = useState<Npc | null>(null);

  // Time Advance Logic
  const advanceTime = (state: GameState): Partial<GameState> => {
      let newCount = state.interactionCount + 1;
      let newTime = state.time;
      let newDay = state.day;

      if (newCount >= 3) {
          newCount = 0;
          const currentIndex = TIME_CYCLE.indexOf(state.time);
          if (currentIndex < TIME_CYCLE.length - 1) {
              newTime = TIME_CYCLE[currentIndex + 1];
          } else {
              newTime = TIME_CYCLE[0];
              newDay = Math.max(0, state.day - 1);
          }
      }
      return { interactionCount: newCount, time: newTime, day: newDay };
  };

  // Manual Next Day Logic
  const handleNextDay = () => {
    setGameState(prev => ({
        ...prev,
        day: Math.max(0, prev.day - 1),
        time: TimeOfDay.MORNING,
        interactionCount: 0,
        // Reset or summarize history to avoid context overflow, but keep last few
        dialogueHistory: prev.dialogueHistory.slice(-5), 
        plotPhase: prev.day <= 48 ? 'CRACKS' : 'NORMAL' // Simple logic to advance plot
    }));
  };

  // HYBRID INTERACTION HANDLER
  const handleInteract = async (npc: Npc) => {
     setCurrentNpc(npc);
     setGameState(prev => ({ ...prev, isThinking: true }));

     // 1. Check Pre-made content first
     const currentNodeId = gameState.npcState[npc.id] || 'root';
     const premadeNode = getPremadeNode(npc.id, currentNodeId);

     if (premadeNode) {
         // Use Pre-made
         setGameState(prev => ({
             ...prev,
             activeDialogueNode: premadeNode,
             isThinking: false,
             dialogueHistory: [...prev.dialogueHistory, { speaker: premadeNode.speaker, text: premadeNode.text }]
         }));
     } else {
         // Fallback to AI
         const { node } = await generateDialogue(gameState, npc, `Player approached ${npc.name}.`);
         setGameState(prev => ({
             ...prev,
             activeDialogueNode: node,
             isThinking: false,
             dialogueHistory: [...prev.dialogueHistory, { speaker: node.speaker, text: node.text }]
         }));
     }
  };

  // HYBRID CHOICE HANDLER
  const handleChoice = async (choiceId: string, choiceText: string) => {
    // Handle LEAVE immediately
    if (choiceId === 'leave' || choiceText.includes("LEAVE") || choiceText.includes("离开")) {
        setGameState(prev => ({
            ...prev,
            activeDialogueNode: null,
            isThinking: false,
            // Advance time slightly on leaving conversation
            interactionCount: prev.interactionCount + 1
        }));
        setCurrentNpc(null);
        return;
    }

    // Optimistic Update history
    setGameState(prev => ({ 
        ...prev, 
        isThinking: true,
        dialogueHistory: [...prev.dialogueHistory, { speaker: "Player", text: choiceText }] 
    }));

    // Find the choice object from the *current* node to see if it has effects or nextId
    const currentChoices = gameState.activeDialogueNode?.choices || [];
    const selectedChoice = currentChoices.find(c => c.id === choiceId);
    
    // Apply immediate side effects (stats, flags, novel content)
    let stateUpdates: Partial<GameState> = {};
    if (selectedChoice?.effect) {
        stateUpdates = selectedChoice.effect(gameState);
    }

    // DETERMINE NEXT NODE
    // 1. If choice has a specific `nextId` pointing to PREMADE content
    if (selectedChoice?.nextId && currentNpc) {
        // Special case: 'ai_gen' means explicit handoff to AI
        if (selectedChoice.nextId === 'ai_gen') {
            // fall through to AI block
        } else {
            const nextPremadeNode = getPremadeNode(currentNpc.id, selectedChoice.nextId);
            if (nextPremadeNode) {
                setGameState(prev => ({
                    ...prev,
                    ...stateUpdates,
                    npcState: { ...prev.npcState, [currentNpc.id]: selectedChoice.nextId! }, // Update NPC progress
                    activeDialogueNode: nextPremadeNode,
                    isThinking: false,
                    dialogueHistory: [...prev.dialogueHistory, { speaker: nextPremadeNode.speaker, text: nextPremadeNode.text }]
                }));
                return;
            }
        }
    }

    // 2. AI GENERATION
    const { node, effects } = await generateDialogue(
        { ...gameState, ...stateUpdates }, // Pass updated state to AI
        currentNpc,
        `Player chose: "${choiceText}"`
    );

    setGameState(prev => {
        const newState = { ...prev, ...stateUpdates };
        
        // Apply AI Effects
        if (effects?.statChanges) {
            if (effects.statChanges.spirit) newState.stats[StatType.SPIRIT] += effects.statChanges.spirit;
            if (effects.statChanges.repression) newState.stats[StatType.REPRESSION] += effects.statChanges.repression;
            if (effects.statChanges.logic) newState.stats[StatType.LOGIC] += effects.statChanges.logic;
        }
        if (effects?.relationshipChanges && currentNpc) {
            const currentAffinity = newState.relationships[currentNpc.id] || 50;
            newState.relationships[currentNpc.id] = Math.min(100, Math.max(0, currentAffinity + effects.relationshipChanges.delta));
        }

        newState.activeDialogueNode = node;
        newState.isThinking = false;
        newState.dialogueHistory = [...newState.dialogueHistory, { speaker: node.speaker, text: node.text }];
        
        return newState;
    });
  };

  const handleMove = (pos: Coordinates) => {
    setGameState(prev => ({ ...prev, playerPos: pos }));
  };

  const handleLocationChange = (loc: LocationId) => {
    if (gameState.activeDialogueNode) return;
    if (!LOCATIONS[loc].unlocked) return;
    setGameState(prev => ({
      ...prev,
      currentLocation: loc,
      playerPos: LOCATIONS[loc].spawnPoint
    }));
  };

  return (
    <div className="flex w-full h-screen overflow-hidden bg-slate-950 text-slate-200 font-serif">
      
      {/* Novel Reader Modal */}
      {gameState.isReadingNovel && (
          <NovelReader 
            content={gameState.novelContent} 
            onClose={() => setGameState(prev => ({ ...prev, isReadingNovel: false }))} 
          />
      )}

      {/* LEFT SIDEBAR */}
      <div className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col z-30 shadow-xl shrink-0 relative">
        <div className="p-6 border-b border-slate-800 bg-slate-950">
           <h1 className="text-xl font-bold tracking-widest text-slate-100 uppercase mb-1">流浪小说</h1>
           <div className="flex justify-between items-center text-xs text-orange-400 font-mono mt-2">
                <span className="flex items-center"><Clock size={12} className="mr-1"/> {gameState.day} DAYS LEFT</span>
                <span>{gameState.time}</span>
           </div>
        </div>
        
        <div className="p-6 flex-1 space-y-6 overflow-y-auto mb-16">
            {/* Portrait */}
            <div className="w-full aspect-square bg-slate-800 mb-6 relative overflow-hidden border-4 border-slate-700 rounded-sm">
                <img src="https://picsum.photos/seed/wf/300/300" alt="WF" className="w-full h-full object-cover grayscale opacity-80" />
                <div className="absolute bottom-0 w-full bg-slate-950/80 p-2 text-center text-sm font-bold border-t border-slate-700">
                    WF
                </div>
            </div>

            {/* Stats */}
            <div className="space-y-4">
                <StatBar type={StatType.SPIRIT} value={gameState.stats[StatType.SPIRIT]} label="灵感 (SPIRIT)" />
                <StatBar type={StatType.REPRESSION} value={gameState.stats[StatType.REPRESSION]} label="压抑 (REPRESSION)" />
                <StatBar type={StatType.LOGIC} value={gameState.stats[StatType.LOGIC]} label="逻辑 (LOGIC)" />
            </div>

            {/* Novel Progress Widget */}
            <div 
                className="mt-6 pt-4 border-t border-slate-800 cursor-pointer group hover:bg-slate-800/50 p-2 rounded transition-colors"
                onClick={() => setGameState(prev => ({ ...prev, isReadingNovel: true }))}
            >
                <h3 className="text-xs uppercase font-bold text-slate-500 mb-2 flex items-center group-hover:text-orange-400">
                    <BookOpen size={14} className="mr-2" />
                    Novel Progress
                </h3>
                <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-purple-500" style={{ width: `${gameState.novelProgress}%` }}></div>
                </div>
                <div className="text-right text-[10px] text-slate-400 mt-1">
                    {gameState.novelProgress}% Complete <span className="text-orange-500 ml-1 opacity-0 group-hover:opacity-100">(READ)</span>
                </div>
            </div>

            {/* Relationship Info */}
            {currentNpc && (
                <div className="mt-4 p-3 bg-slate-800/50 rounded border border-slate-700">
                    <div className="flex justify-between items-center mb-1">
                        <span className="text-xs font-bold text-slate-300">{currentNpc.nameEn}</span>
                        {currentNpc.romanceable && <Heart size={12} className="text-rose-500" />}
                    </div>
                    <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                        <div 
                            className="h-full bg-rose-500 transition-all" 
                            style={{ width: `${gameState.relationships[currentNpc.id] || 50}%` }}
                        ></div>
                    </div>
                </div>
            )}
        </div>

        {/* Next Day Button (Fixed at Bottom) */}
        <div className="absolute bottom-0 left-0 w-full p-4 border-t border-slate-800 bg-slate-900">
            <button 
                onClick={handleNextDay}
                className="w-full flex items-center justify-center bg-slate-800 hover:bg-orange-900/40 text-slate-400 hover:text-orange-200 border border-slate-700 hover:border-orange-500 py-3 px-4 transition-all uppercase tracking-widest text-sm font-bold group"
            >
                <FastForward size={16} className="mr-2 group-hover:animate-pulse" />
                Next Day
            </button>
        </div>
      </div>

      {/* CENTER - GAME WORLD */}
      <div className="flex-1 relative bg-black min-w-0">
         <WorldMap 
            gameState={gameState} 
            npcs={NPCS} 
            onMove={handleMove}
            onInteract={handleInteract}
            onLocationChange={handleLocationChange}
         />
      </div>

      {/* RIGHT - DIALOGUE PANEL */}
      <div 
        className={`w-[450px] transition-transform duration-500 ease-in-out absolute right-0 top-0 bottom-0 z-40 shadow-2xl shrink-0 ${gameState.activeDialogueNode || gameState.isThinking ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <DialogueSystem 
            node={gameState.activeDialogueNode} 
            gameState={gameState}
            onChoice={handleChoice}
        />
      </div>

    </div>
  );
}