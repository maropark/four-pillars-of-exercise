import { create } from 'zustand';
import { BodyPart, Movement, PillarId, PILLARS } from '../domain/pillarConfig';

export type BuilderPhase =
  | 'pillar_select'
  | 'body_part_pass'
  | 'movement_pass'
  | 'review';

export interface Pass1State {
  queue: BodyPart[];
  accepted: BodyPart[];
  skipped: BodyPart[];
  currentIndex: number;
}

export interface Pass2State {
  queue: Movement[];
  accepted: Movement[];
  skipped: Movement[];
  currentIndex: number;
}

export interface RoutineMovement {
  movementId: string;
  order: number;
  sets: number;
  reps: number | null;
  durationSeconds: number | null;
  restSeconds: number;
  notes: string;
}

export interface BuilderState {
  // Flow control
  phase: BuilderPhase;
  selectedPillarId: PillarId | null;

  // Pass 1: Body part selection
  pass1: Pass1State;

  // Pass 2: Movement selection
  pass2: Pass2State;

  // Final assembled routine
  assembledRoutine: RoutineMovement[];

  // Actions
  selectPillar: (pillarId: PillarId) => void;
  initPass1: (bodyParts: BodyPart[]) => void;
  acceptBodyPart: () => void;
  skipBodyPart: () => void;
  undoPass1: () => void;
  completePass1: () => void;

  initPass2: (movements: Movement[]) => void;
  acceptMovement: () => void;
  skipMovement: () => void;
  undoPass2: () => void;
  completePass2: () => void;

  // Review phase
  addToRoutine: (movement: Movement) => void;
  removeFromRoutine: (movementId: string) => void;
  reorderRoutine: (fromIndex: number, toIndex: number) => void;
  updateRoutineMovement: (movementId: string, updates: Partial<RoutineMovement>) => void;
  saveRoutine: () => { movements: RoutineMovement[]; pillarId: PillarId };
  resetBuilder: () => void;
}

const initialPass1State: Pass1State = {
  queue: [],
  accepted: [],
  skipped: [],
  currentIndex: 0,
};

const initialPass2State: Pass2State = {
  queue: [],
  accepted: [],
  skipped: [],
  currentIndex: 0,
};

export const useBuilderStore = create<BuilderState>((set, get) => ({
  phase: 'pillar_select',
  selectedPillarId: null,
  pass1: initialPass1State,
  pass2: initialPass2State,
  assembledRoutine: [],

  selectPillar: (pillarId: PillarId) => {
    set({
      selectedPillarId: pillarId,
      phase: 'body_part_pass',
    });
  },

  initPass1: (bodyParts: BodyPart[]) => {
    set({
      pass1: {
        queue: bodyParts,
        accepted: [],
        skipped: [],
        currentIndex: 0,
      },
      phase: 'body_part_pass',
    });
  },

  acceptBodyPart: () => {
    const state = get();
    if (state.pass1.currentIndex >= state.pass1.queue.length) return;

    const current = state.pass1.queue[state.pass1.currentIndex];
    set({
      pass1: {
        ...state.pass1,
        accepted: [...state.pass1.accepted, current],
        currentIndex: state.pass1.currentIndex + 1,
      },
    });
  },

  skipBodyPart: () => {
    const state = get();
    if (state.pass1.currentIndex >= state.pass1.queue.length) return;

    const current = state.pass1.queue[state.pass1.currentIndex];
    set({
      pass1: {
        ...state.pass1,
        skipped: [...state.pass1.skipped, current],
        currentIndex: state.pass1.currentIndex + 1,
      },
    });
  },

  undoPass1: () => {
    const state = get();
    if (state.pass1.currentIndex === 0) return;

    const prevIndex = state.pass1.currentIndex - 1;
    const lastAccepted = state.pass1.accepted[state.pass1.accepted.length - 1];
    const lastSkipped = state.pass1.skipped[state.pass1.skipped.length - 1];

    if (lastAccepted && lastAccepted === state.pass1.queue[prevIndex]) {
      set({
        pass1: {
          ...state.pass1,
          accepted: state.pass1.accepted.slice(0, -1),
          currentIndex: prevIndex,
        },
      });
    } else if (lastSkipped && lastSkipped === state.pass1.queue[prevIndex]) {
      set({
        pass1: {
          ...state.pass1,
          skipped: state.pass1.skipped.slice(0, -1),
          currentIndex: prevIndex,
        },
      });
    }
  },

  completePass1: () => {
    set({ phase: 'movement_pass' });
  },

  initPass2: (movements: Movement[]) => {
    set({
      pass2: {
        queue: movements,
        accepted: [],
        skipped: [],
        currentIndex: 0,
      },
    });
  },

  acceptMovement: () => {
    const state = get();
    if (state.pass2.currentIndex >= state.pass2.queue.length) return;

    const current = state.pass2.queue[state.pass2.currentIndex];
    const newRoutineMovement: RoutineMovement = {
      movementId: current.id,
      order: state.assembledRoutine.length,
      sets: current.defaultSets,
      reps: current.defaultReps,
      durationSeconds: current.defaultDurationSeconds,
      restSeconds: 60,
      notes: '',
    };

    set({
      assembledRoutine: [...state.assembledRoutine, newRoutineMovement],
      pass2: {
        ...state.pass2,
        accepted: [...state.pass2.accepted, current],
        currentIndex: state.pass2.currentIndex + 1,
      },
    });
  },

  skipMovement: () => {
    const state = get();
    if (state.pass2.currentIndex >= state.pass2.queue.length) return;

    const current = state.pass2.queue[state.pass2.currentIndex];
    set({
      pass2: {
        ...state.pass2,
        skipped: [...state.pass2.skipped, current],
        currentIndex: state.pass2.currentIndex + 1,
      },
    });
  },

  undoPass2: () => {
    const state = get();
    if (state.pass2.currentIndex === 0) return;

    const prevIndex = state.pass2.currentIndex - 1;
    const lastAccepted = state.pass2.accepted[state.pass2.accepted.length - 1];
    const lastSkipped = state.pass2.skipped[state.pass2.skipped.length - 1];
    const queue = state.pass2.queue[prevIndex];

    if (lastAccepted && lastAccepted.id === queue.id) {
      set({
        pass2: {
          ...state.pass2,
          accepted: state.pass2.accepted.slice(0, -1),
          currentIndex: prevIndex,
        },
        assembledRoutine: state.assembledRoutine.filter(
          (m) => m.movementId !== queue.id
        ),
      });
    } else if (lastSkipped && lastSkipped.id === queue.id) {
      set({
        pass2: {
          ...state.pass2,
          skipped: state.pass2.skipped.slice(0, -1),
          currentIndex: prevIndex,
        },
      });
    }
  },

  completePass2: () => {
    set({ phase: 'review' });
  },

  addToRoutine: (movement: Movement) => {
    const state = get();
    const newRoutineMovement: RoutineMovement = {
      movementId: movement.id,
      order: state.assembledRoutine.length,
      sets: movement.defaultSets,
      reps: movement.defaultReps,
      durationSeconds: movement.defaultDurationSeconds,
      restSeconds: 60,
      notes: '',
    };
    set({
      assembledRoutine: [...state.assembledRoutine, newRoutineMovement],
    });
  },

  removeFromRoutine: (movementId: string) => {
    const state = get();
    const updated = state.assembledRoutine
      .filter((m) => m.movementId !== movementId)
      .map((m, idx) => ({ ...m, order: idx }));
    set({ assembledRoutine: updated });
  },

  reorderRoutine: (fromIndex: number, toIndex: number) => {
    const state = get();
    const arr = [...state.assembledRoutine];
    const [removed] = arr.splice(fromIndex, 1);
    arr.splice(toIndex, 0, removed);
    const updated = arr.map((m, idx) => ({ ...m, order: idx }));
    set({ assembledRoutine: updated });
  },

  updateRoutineMovement: (movementId: string, updates: Partial<RoutineMovement>) => {
    const state = get();
    const updated = state.assembledRoutine.map((m) =>
      m.movementId === movementId ? { ...m, ...updates } : m
    );
    set({ assembledRoutine: updated });
  },

  saveRoutine: () => {
    const state = get();
    return {
      movements: state.assembledRoutine,
      pillarId: state.selectedPillarId || PILLARS.STRENGTH,
    };
  },

  resetBuilder: () => {
    set({
      phase: 'pillar_select',
      selectedPillarId: null,
      pass1: initialPass1State,
      pass2: initialPass2State,
      assembledRoutine: [],
    });
  },
}));
