export const PILLARS = {
  STRENGTH: 'strength',
  CARDIO: 'cardio',
  FLEXIBILITY: 'flexibility',
  REST: 'rest',
} as const;

export type PillarId = typeof PILLARS[keyof typeof PILLARS];

export interface Pillar {
  id: PillarId;
  name: string;
  description: string;
  weeklyTargetSessions: number;
}

export const pillarDefinitions: Record<PillarId, Pillar> = {
  [PILLARS.STRENGTH]: {
    id: PILLARS.STRENGTH,
    name: 'Strength',
    description: 'Weight lifting, resistance training',
    weeklyTargetSessions: 3,
  },
  [PILLARS.CARDIO]: {
    id: PILLARS.CARDIO,
    name: 'Cardio',
    description: 'Cardiovascular endurance, steady-state & intervals',
    weeklyTargetSessions: 2,
  },
  [PILLARS.FLEXIBILITY]: {
    id: PILLARS.FLEXIBILITY,
    name: 'Flexibility',
    description: 'Stretching, range-of-motion work, mobility',
    weeklyTargetSessions: 2,
  },
  [PILLARS.REST]: {
    id: PILLARS.REST,
    name: 'Rest',
    description: 'Recovery days, active recovery, sleep tracking',
    weeklyTargetSessions: 1,
  },
};

export type MuscleGroup = 'push' | 'pull' | 'legs' | 'core' | 'full_body';

export interface BodyPart {
  id: string;
  name: string;
  pillarId: PillarId;
  muscleGroup: MuscleGroup;
  antagonistIds: string[];
}

export const bodyPartsForPillar: Record<PillarId, BodyPart[]> = {
  [PILLARS.STRENGTH]: [
    {
      id: 'chest',
      name: 'Chest',
      pillarId: PILLARS.STRENGTH,
      muscleGroup: 'push',
      antagonistIds: ['back'],
    },
    {
      id: 'back',
      name: 'Back',
      pillarId: PILLARS.STRENGTH,
      muscleGroup: 'pull',
      antagonistIds: ['chest'],
    },
    {
      id: 'shoulders',
      name: 'Shoulders',
      pillarId: PILLARS.STRENGTH,
      muscleGroup: 'push',
      antagonistIds: [],
    },
    {
      id: 'arms',
      name: 'Arms',
      pillarId: PILLARS.STRENGTH,
      muscleGroup: 'push',
      antagonistIds: [],
    },
    {
      id: 'legs',
      name: 'Legs',
      pillarId: PILLARS.STRENGTH,
      muscleGroup: 'legs',
      antagonistIds: [],
    },
    {
      id: 'core',
      name: 'Core',
      pillarId: PILLARS.STRENGTH,
      muscleGroup: 'core',
      antagonistIds: [],
    },
  ],
  [PILLARS.CARDIO]: [
    {
      id: 'cardio-steady',
      name: 'Steady State',
      pillarId: PILLARS.CARDIO,
      muscleGroup: 'full_body',
      antagonistIds: [],
    },
    {
      id: 'cardio-interval',
      name: 'Intervals',
      pillarId: PILLARS.CARDIO,
      muscleGroup: 'full_body',
      antagonistIds: [],
    },
  ],
  [PILLARS.FLEXIBILITY]: [
    {
      id: 'flexibility-full',
      name: 'Full Body Stretch',
      pillarId: PILLARS.FLEXIBILITY,
      muscleGroup: 'full_body',
      antagonistIds: [],
    },
    {
      id: 'flexibility-lower',
      name: 'Lower Body Mobility',
      pillarId: PILLARS.FLEXIBILITY,
      muscleGroup: 'legs',
      antagonistIds: [],
    },
    {
      id: 'flexibility-upper',
      name: 'Upper Body Mobility',
      pillarId: PILLARS.FLEXIBILITY,
      muscleGroup: 'push',
      antagonistIds: [],
    },
  ],
  [PILLARS.REST]: [
    {
      id: 'rest-passive',
      name: 'Passive Rest',
      pillarId: PILLARS.REST,
      muscleGroup: 'full_body',
      antagonistIds: [],
    },
    {
      id: 'rest-active',
      name: 'Active Recovery',
      pillarId: PILLARS.REST,
      muscleGroup: 'full_body',
      antagonistIds: [],
    },
  ],
};

export type MovementPattern =
  | 'hinge'
  | 'squat'
  | 'push'
  | 'pull'
  | 'carry'
  | 'rotate'
  | 'steady_state'
  | 'interval'
  | 'stretch'
  | 'breathwork';

export type Equipment =
  | 'barbell'
  | 'dumbbell'
  | 'bodyweight'
  | 'machine'
  | 'cable'
  | 'band'
  | 'kettlebell';

export interface Movement {
  id: string;
  name: string;
  bodyPartIds: string[];
  pillarId: PillarId;
  movementPattern: MovementPattern;
  equipment: Equipment[];
  difficulty: 1 | 2 | 3;
  defaultSets: number;
  defaultReps: number | null;
  defaultDurationSeconds: number | null;
  instructions: string;
  tags: string[];
  videoUrl: string | null;
}

export const getCoverageRulesForPillar = (pillarId: PillarId) => {
  switch (pillarId) {
    case PILLARS.STRENGTH:
      return {
        minCompoundMovements: 1,
        targetPushPullRatio: 1.0, // 1:1 is ideal
        minBodyPartsToHit: 3,
      };
    case PILLARS.CARDIO:
      return {
        minDurationSeconds: 600, // 10 minutes
        preferredZoneVariety: 2, // steady-state + interval
      };
    case PILLARS.FLEXIBILITY:
      return {
        minHoldsPerSession: 5,
        majorJointsToHit: ['ankles', 'knees', 'hips', 'shoulders', 'wrists'],
      };
    case PILLARS.REST:
      return {
        maxConsecutiveTrainingDays: 6,
        minRestDaysPerWeek: 1,
      };
    default:
      return {};
  }
};
