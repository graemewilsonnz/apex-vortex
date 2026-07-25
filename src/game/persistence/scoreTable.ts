export interface HighScoreRecord {
  initials: string;
  score: number;
  sector: number;
  wave: number;
  formationSweeps: number;
  accuracyPct: number;
  durationSeconds: number;
  timestamp: number;
}

const STORAGE_KEY = 'apex_vortex_high_scores';

export class ScoreTable {
  public static getTopScores(): HighScoreRecord[] {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (!data) return ScoreTable.getDefaultScores();
      const parsed = JSON.parse(data) as HighScoreRecord[];
      return parsed.sort((a, b) => b.score - a.score).slice(0, 5);
    } catch {
      return ScoreTable.getDefaultScores();
    }
  }

  public static addScore(record: HighScoreRecord): boolean {
    const scores = ScoreTable.getTopScores();
    scores.push(record);
    scores.sort((a, b) => b.score - a.score);
    const top5 = scores.slice(0, 5);

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(top5));
    } catch {
      // localStorage disabled or full
    }

    return top5.some(s => s.timestamp === record.timestamp);
  }

  private static getDefaultScores(): HighScoreRecord[] {
    return [
      { initials: 'APX', score: 25000, sector: 3, wave: 18, formationSweeps: 12, accuracyPct: 88, durationSeconds: 650, timestamp: 1 },
      { initials: 'VRX', score: 18500, sector: 3, wave: 14, formationSweeps: 8, accuracyPct: 81, durationSeconds: 510, timestamp: 2 },
      { initials: 'VEC', score: 12000, sector: 2, wave: 10, formationSweeps: 5, accuracyPct: 75, durationSeconds: 380, timestamp: 3 },
      { initials: 'RAD', score: 8500, sector: 2, wave: 7, formationSweeps: 3, accuracyPct: 70, durationSeconds: 270, timestamp: 4 },
      { initials: 'PIL', score: 5000, sector: 1, wave: 4, formationSweeps: 1, accuracyPct: 65, durationSeconds: 160, timestamp: 5 },
    ];
  }
}
