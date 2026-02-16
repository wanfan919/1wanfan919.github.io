import { GameState, Npc, DialogueNode } from '../types';
import { PREMADE_DIALOGUES } from '../constants';
import { generateDialogue as generateAIDialogue } from './gm';

// Helper to get dialogue
export async function getNextDialogue(
    gameState: GameState, 
    npc: Npc, 
    context: string,
    choiceId?: string
): Promise<{ node: DialogueNode, effects?: any }> {
    
    const npcId = npc.id;
    // Get current node ID for this NPC, default to 'root'
    let currentNodeId = gameState.npcState[npcId] || 'root';

    // Logic:
    // 1. If choiceId is provided, check if it leads to a specific PREMADE ID.
    // 2. If yes, update state to that ID and return that node.
    // 3. If choice leads to 'AI_GENERATE' or null, OR if currentNodeId is not in premade, switch to AI.

    // BUT: The choiceId comes from the *previous* node.
    // If we are just *starting* interaction (choiceId undefined), we load currentNodeId.
    
    if (!choiceId) {
        // Start of conversation
        const premadeNode = PREMADE_DIALOGUES[npcId]?.[currentNodeId];
        if (premadeNode) {
            return { node: premadeNode, effects: null };
        }
    } else {
        // Continuing conversation
        // The choiceId passed here is what the user clicked.
        // We need to look at the *previous* active node to find where this choice leads.
        // However, the App.tsx handles the mapping of "nextId" from the choice object.
        // So `choiceId` arg here might be redundant if App.tsx passes the *resolved* nextId.
        // Let's assume App.tsx calls this with `context` containing the user's text choice, 
        // but we rely on GameState to know where we are? No, GameState updates happen in App.
        
        // Actually, to support the hybrid model, App.tsx should handle "nextId".
        // If "nextId" is a string key in PREMADE, we just fetch it.
        // If "nextId" is null/missing, we generate AI.
        
        // WAIT: App.tsx calls `handleInteract` -> `generateDialogue`.
        // We need `handleInteract` to call THIS function instead of direct GM.
    }

    // Fallback to AI
    return await generateAIDialogue(gameState, npc, context);
}

// Synchronous check if a node exists in premade
export function getPremadeNode(npcId: string, nodeId: string): DialogueNode | null {
    return PREMADE_DIALOGUES[npcId]?.[nodeId] || null;
}
