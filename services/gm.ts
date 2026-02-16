import { GoogleGenAI, Type } from "@google/genai";
import { GameState, DialogueNode, DialogueChoice, Npc, StatType, TimeOfDay } from "../types";
import { STORY_BIBLE } from "../constants";

// Initialize Gemini
// NOTE: In a real production app, you might want to proxy this through a backend to hide the key.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const MODEL_NAME = "gemini-3-flash-preview"; 

interface GMResponse {
    speaker: string;
    text: string;
    subtext: string;
    choices: Array<{
        id: string;
        text: string;
        subtext: string;
        actionType: 'MOVE' | 'TALK' | 'LEAVE' | 'WRITE_NOVEL' | 'FLIRT' | 'FIGHT';
    }>;
    statChanges?: {
        spirit?: number;
        repression?: number;
        logic?: number;
    };
    relationshipChanges?: {
        npcId: string;
        delta: number;
    };
}

export async function generateDialogue(
    gameState: GameState,
    npc: Npc | null, // null if internal monologue
    actionContext: string // "Player clicked Zhi", "Player chose 'Run away'", etc.
): Promise<{ node: DialogueNode, effects?: any }> {
    
    // Defensive check for history
    const history = Array.isArray(gameState.dialogueHistory) ? gameState.dialogueHistory : [];
    const recentHistory = history.slice(-5).map(h => `${h.speaker}: ${h.text}`).join(" | ");

    // Construct the context prompt
    const contextPrompt = `
    CURRENT STATE:
    - Day: ${gameState.day} / 50 (Countdown)
    - Time: ${gameState.time}
    - Location: ${gameState.currentLocation}
    - Plot Phase: ${gameState.plotPhase || 'NORMAL'}
    - Stats: Spirit ${gameState.stats.SPIRIT}, Repression ${gameState.stats.REPRESSION}, Logic ${gameState.stats.LOGIC}
    - Novel Progress: ${gameState.novelProgress}%
    - Target NPC: ${npc ? `${npc.name} (${npc.personalityPrompt})` : "Internal Monologue"}
    - Action Context: ${actionContext}
    - Recent Dialogue: ${recentHistory}
    
    STORY BIBLE (THE TRUTH OF THIS WORLD):
    ${STORY_BIBLE}
    `;

    const systemInstruction = `
    You are the "Game Master" for a Magic Realism CRPG set in a surreal Chinese High School.
    
    ROLE:
    Generate the next dialogue node in JSON format.
    
    CRITICAL RULES:
    1. **LENGTH LIMIT**: The 'text' field MUST be under 300 Chinese characters. Be concise, poetic, and sharp.
    2. **CONTINUITY**: Adhere strictly to the STORY BIBLE. 
       - If Day < 48, hint at the breakdown.
       - If Day <= 48, the countdown "3" has fallen/is falling.
       - Introduce the moths, the ink, the chemistry madness gradually.
    3. **TONE**: Disco Elysium style. Abstract, intellectual, damp, repressed.
    4. **NPCs**:
       - 'tr' is aggressive/repressed.
       - 'hwz' is chemically mad/rational.
       - 'li_xia' is the mystic guide.
    5. **CHOICES**: Always provide 2-4 choices. One choice MUST be a way to deepen the plot, one can be emotional/random. 
       - DO NOT include a "Leave" choice in the AI response unless the conversation naturally ends; the UI handles forced exit.
       - However, if the user explicitly said "Leave" in context, acknowledge it and close.
    6. **MULTI-TURN**: Encourage back-and-forth.
    
    OUTPUT JSON SCHEMA:
    {
        "speaker": "Name",
        "text": "Response text (<300 chars)",
        "subtext": "English subtext",
        "choices": [
            { "id": "unique_id", "text": "Choice text", "subtext": "Choice subtext", "actionType": "TALK" }
        ],
        "statChanges": { "spirit": 1 }
    }
    `;

    try {
        const response = await ai.models.generateContent({
            model: MODEL_NAME,
            contents: contextPrompt,
            config: {
                systemInstruction: systemInstruction,
                responseMimeType: "application/json",
                // Thinking budget disabled for speed/cost as requested "rapid generation"
                thinkingConfig: { thinkingBudget: 0 }, 
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        speaker: { type: Type.STRING },
                        text: { type: Type.STRING },
                        subtext: { type: Type.STRING },
                        choices: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    id: { type: Type.STRING },
                                    text: { type: Type.STRING },
                                    subtext: { type: Type.STRING },
                                    actionType: { type: Type.STRING }
                                }
                            }
                        },
                        statChanges: {
                            type: Type.OBJECT,
                            properties: {
                                spirit: { type: Type.NUMBER },
                                repression: { type: Type.NUMBER },
                                logic: { type: Type.NUMBER },
                            }
                        },
                        relationshipChanges: {
                            type: Type.OBJECT,
                            properties: {
                                npcId: { type: Type.STRING },
                                delta: { type: Type.NUMBER }
                            }
                        }
                    }
                }
            }
        });

        const rawJson = response.text;
        if (!rawJson) throw new Error("Empty response");
        const data = JSON.parse(rawJson) as GMResponse;

        return {
            node: {
                id: Date.now().toString(),
                speaker: data.speaker || "System",
                text: data.text || "...",
                subtext: data.subtext || "",
                choices: Array.isArray(data.choices) ? data.choices : []
            },
            effects: {
                statChanges: data.statChanges,
                relationshipChanges: data.relationshipChanges
            }
        };

    } catch (error) {
        console.error("GM Error:", error);
        return {
            node: {
                id: 'error',
                speaker: 'SYSTEM',
                text: "信号在虚构的迷宫中丢失了……",
                subtext: "Signal lost in the fictional labyrinth...",
                choices: [{ id: 'retry', text: "重试", subtext: "Retry", actionType: 'TALK' }]
            }
        };
    }
}