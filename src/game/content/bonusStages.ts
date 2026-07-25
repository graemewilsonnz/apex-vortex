export interface BonusStageSpec {
  id: string;
  name: string;
  afterWave: number;
  durationSeconds: number;
  targetCount: number;
  bonusPointsPerHit: number;
  completionBonus: number;
}

export const BONUS_STAGES: Record<number, BonusStageSpec> = {
  1: {
    id: 'BONUS_1',
    name: 'Sector 1 Drone Intercept',
    afterWave: 3,
    durationSeconds: 15,
    targetCount: 12,
    bonusPointsPerHit: 100,
    completionBonus: 2000,
  },
  2: {
    id: 'BONUS_2',
    name: 'Sector 2 Radial Target Lattice',
    afterWave: 9,
    durationSeconds: 18,
    targetCount: 16,
    bonusPointsPerHit: 150,
    completionBonus: 3500,
  },
  3: {
    id: 'BONUS_3',
    name: 'Sector 3 Hyper-Speed Sweep',
    afterWave: 15,
    durationSeconds: 20,
    targetCount: 20,
    bonusPointsPerHit: 200,
    completionBonus: 5000,
  },
};
