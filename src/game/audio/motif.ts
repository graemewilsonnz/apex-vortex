/**
 * 5-Note Minor Melodic Motif Definitions & Sector Tempo Maps
 * Scale Degrees: 1 - 2 - 5 - 4 - 1
 */

export interface NoteStep {
  degree: number;
  freq: number; // Hz
  durationRatio: number; // relative to beat duration
}

// A Minor Motif Base Frequencies (Hz)
export const MINOR_MOTIF_FREQS = {
  DEGREE_1: 220.00, // A3
  DEGREE_2: 246.94, // B3
  DEGREE_5: 329.63, // E4
  DEGREE_4: 293.66, // D4
  DEGREE_1_ALT: 440.00, // A4
} as const;

export const MOTIF_SEQUENCE: readonly NoteStep[] = [
  { degree: 1, freq: MINOR_MOTIF_FREQS.DEGREE_1, durationRatio: 1.0 },
  { degree: 2, freq: MINOR_MOTIF_FREQS.DEGREE_2, durationRatio: 1.0 },
  { degree: 5, freq: MINOR_MOTIF_FREQS.DEGREE_5, durationRatio: 1.5 },
  { degree: 4, freq: MINOR_MOTIF_FREQS.DEGREE_4, durationRatio: 1.0 },
  { degree: 1, freq: MINOR_MOTIF_FREQS.DEGREE_1_ALT, durationRatio: 2.0 },
];

export const SECTOR_TEMPO_BPM = {
  SECTOR_1: 116,
  SECTOR_2: 128,
  SECTOR_3: 140,
  BOSS: 152,
} as const;
