import { Movement, BodyPart, PillarId, PILLARS, getCoverageRulesForPillar } from './pillarConfig';
import { RoutineMovement } from '../stores/builderStore';

export interface CoverageScore {
  overall: number;
  byPillar: Record<PillarId, number>;
  muscleBalance: number;
  volumeAdequacy: number;
  varietyScore: number;
  feedback: string;
}

export const computeCoverageScore = (
  routineMovements: RoutineMovement[],
  movements: Map<string, Movement>,
  acceptedBodyParts: BodyPart[],
  pillarId: PillarId
): CoverageScore => {
  if (routineMovements.length === 0) {
    return {
      overall: 0,
      byPillar: { [PILLARS.STRENGTH]: 0, [PILLARS.CARDIO]: 0, [PILLARS.FLEXIBILITY]: 0, [PILLARS.REST]: 0 },
      muscleBalance: 0,
      volumeAdequacy: 0,
      varietyScore: 0,
      feedback: 'Add movements to start building your routine.',
    };
  }

  const score: CoverageScore = {
    overall: 0,
    byPillar: {
      [PILLARS.STRENGTH]: 0,
      [PILLARS.CARDIO]: 0,
      [PILLARS.FLEXIBILITY]: 0,
      [PILLARS.REST]: 0,
    },
    muscleBalance: 0,
    volumeAdequacy: 0,
    varietyScore: 0,
    feedback: '',
  };

  // Get the actual movement objects
  const actualMovements = routineMovements
    .map((rm) => movements.get(rm.movementId))
    .filter((m): m is Movement => m !== undefined);

  if (pillarId === PILLARS.STRENGTH) {
    score.muscleBalance = computeMuscleBal(actualMovements);
    score.volumeAdequacy = computeVolumeAdequacy(actualMovements, acceptedBodyParts);
    score.varietyScore = computeVariety(actualMovements);

    const weights = { muscleBalance: 0.3, volumeAdequacy: 0.3, varietyScore: 0.4 };
    score.overall = Math.round(
      score.muscleBalance * weights.muscleBalance +
        score.volumeAdequacy * weights.volumeAdequacy +
        score.varietyScore * weights.varietyScore
    );

    score.feedback = generateStrengthFeedback(score, actualMovements);
  } else if (pillarId === PILLARS.CARDIO) {
    score.overall = computeCardioScore(routineMovements);
    score.byPillar[PILLARS.CARDIO] = score.overall;
    score.feedback = generateCardioFeedback(routineMovements);
  } else if (pillarId === PILLARS.FLEXIBILITY) {
    score.overall = computeFlexibilityScore(routineMovements);
    score.byPillar[PILLARS.FLEXIBILITY] = score.overall;
    score.feedback = generateFlexibilityFeedback(routineMovements);
  } else if (pillarId === PILLARS.REST) {
    score.overall = 100; // Rest is always "complete" when chosen
    score.feedback = 'Rest and recovery are essential for progress.';
  }

  return score;
};

const computeMuscleBal = (movements: Movement[]): number => {
  const pushCount = movements.filter((m) => m.movementPattern === 'push').length;
  const pullCount = movements.filter((m) => m.movementPattern === 'pull').length;

  if (pushCount === 0 && pullCount === 0) return 50;
  if (pullCount === 0) return Math.max(0, 100 - pushCount * 20);
  if (pushCount === 0) return Math.max(0, 100 - pullCount * 20);

  const ratio = pushCount / pullCount;
  const deviation = Math.abs(ratio - 1.0);
  return Math.max(0, Math.round(100 * (1 - deviation)));
};

const computeVolumeAdequacy = (
  movements: Movement[],
  acceptedBodyParts: BodyPart[]
): number => {
  if (acceptedBodyParts.length === 0) return 0;

  const coveredParts = new Set<string>();
  movements.forEach((m) => {
    m.bodyPartIds.forEach((bpId) => {
      if (acceptedBodyParts.some((bp) => bp.id === bpId)) {
        coveredParts.add(bpId);
      }
    });
  });

  return Math.round((coveredParts.size / acceptedBodyParts.length) * 100);
};

const computeVariety = (movements: Movement[]): number => {
  const patterns = new Set(movements.map((m) => m.movementPattern));
  const uniqueRatio = patterns.size / movements.length;
  return Math.round(uniqueRatio * 100);
};

const computeCardioScore = (routineMovements: RoutineMovement[]): number => {
  const totalDuration = routineMovements.reduce((sum, m) => sum + (m.durationSeconds || 0), 0);
  const minDuration = 600; // 10 minutes
  const score = Math.min(100, Math.round((totalDuration / minDuration) * 100));
  return score;
};

const computeFlexibilityScore = (routineMovements: RoutineMovement[]): number => {
  const minHolds = 5;
  const score = Math.min(100, Math.round((routineMovements.length / minHolds) * 100));
  return score;
};

const generateStrengthFeedback = (score: CoverageScore, movements: Movement[]): string => {
  const issues: string[] = [];

  if (score.muscleBalance < 50) {
    const pushCount = movements.filter((m) => m.movementPattern === 'push').length;
    const pullCount = movements.filter((m) => m.movementPattern === 'pull').length;

    if (pullCount === 0) {
      issues.push('No pull movements. Consider adding a row or pull-up.');
    } else if (pushCount === 0) {
      issues.push('No push movements. Consider adding a press or push-up.');
    } else {
      issues.push('Unbalanced push/pull ratio. Adding opposite movement would help.');
    }
  }

  if (score.varietyScore < 60) {
    issues.push('Low movement variety. Mix up your patterns.');
  }

  if (score.volumeAdequacy < 70) {
    issues.push('Could hit more body parts for better coverage.');
  }

  if (issues.length > 0) {
    return issues[0]; // Return most critical issue
  }

  if (score.overall >= 85) {
    return 'Excellent coverage! This is a well-balanced session.';
  }

  return 'Good routine. Consider the feedback above for improvements.';
};

const generateCardioFeedback = (routineMovements: RoutineMovement[]): string => {
  const totalDuration = routineMovements.reduce((sum, m) => sum + (m.durationSeconds || 0), 0);
  const minutes = Math.round(totalDuration / 60);

  if (minutes < 10) {
    return `Cardio duration is ${minutes} min. Aim for 10+ minutes for solid aerobic work.`;
  }

  return `${minutes} minutes of cardio. That\'s a solid session.`;
};

const generateFlexibilityFeedback = (routineMovements: RoutineMovement[]): string => {
  if (routineMovements.length < 5) {
    return `${routineMovements.length} stretches. Aim for 5+ to cover major joints.`;
  }

  return `${routineMovements.length} stretches. Nice full-body mobility work.`;
};
