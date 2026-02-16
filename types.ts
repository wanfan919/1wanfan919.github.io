export enum LocationId {
  CLASS_3_5 = 'CLASS_3_5',
  OFFICE = 'OFFICE',
  CANTEEN = 'CANTEEN',
  SHUREN_HALL = 'SHUREN_HALL',
  GYMNASIUM = 'GYMNASIUM',
  GATE = 'GATE',
  ROOFTOP = 'ROOFTOP',
  DORM = 'DORM',
  GARDEN = 'GARDEN',
  LIBRARY = 'LIBRARY', // New
  LAB = 'LAB'          // New
}

export enum StatType {
  SPIRIT = 'SPIRIT',       // 灵感: Creativity, Mental Health, "Inner Empire"
  REPRESSION = 'REPRESSION', // 压抑: Desire, Hormones, "Electrochemistry"
  LOGIC = 'LOGIC'          // 逻辑: Grades, Rules, "Logic"
}

export enum TimeOfDay {
  MORNING = 'Morning',
  NOON = 'Noon',
  AFTERNOON = 'Afternoon',
  EVENING = 'Evening',
  NIGHT = 'Night'
}

export interface Coordinates {
  x: number;
  y: number;
}

export interface DialogueChoice {
  id: string;
  text: string;     // Chinese text
  subtext?: string; // English translation
  actionType?: 'MOVE' | 'TALK' | 'LEAVE' | 'WRITE_NOVEL' | 'FLIRT' | 'FIGHT';
  nextId?: string; // If null/undefined, logic handles it (AI or end)
  effect?: (state: GameState) => Partial<GameState>;
}

export interface DialogueNode {
  id: string;
  speaker: string; 
  text: string;     // Chinese text
  subtext?: string; // English translation
  choices: DialogueChoice[];
}

export interface Npc {
  id: string;
  name: string;
  nameEn: string;
  location: LocationId;
  position: Coordinates;
  avatar: string; 
  description: string;
  personalityPrompt: string; // Instructions for AI
  romanceable: boolean;
}

export interface GameState {
  currentLocation: LocationId;
  playerPos: Coordinates;
  targetPos: Coordinates | null;
  
  // RPG Stats
  stats: Record<StatType, number>;
  relationships: Record<string, number>; // NPC ID -> 0-100 affinity
  npcState: Record<string, string>; // NPC ID -> Current Dialogue Node ID (e.g. 'root', 'chapter1')
  
  // World State
  day: number; // Starts at 50 (countdown)
  time: TimeOfDay;
  interactionCount: number; // To advance time
  plotPhase: string; // 'NORMAL', 'CRACKS', 'MOTHS', 'ABYSS'
  
  // Inventory & Quest
  inventory: string[];
  novelContent: string; // The text of the novel being written
  novelProgress: number; // 0-100%
  flags: Record<string, boolean>;
  
  // Dialogue State
  activeDialogueNode: DialogueNode | null;
  dialogueHistory: { speaker: string; text: string }[]; // For context window
  isThinking: boolean; // AI Loading state
  isReadingNovel: boolean; // UI state
}

export interface GameLocation {
  id: LocationId;
  name: string;
  nameEn: string;
  backgroundUrl: string;
  width: number;
  height: number;
  spawnPoint: Coordinates;
  unlocked: boolean;
}