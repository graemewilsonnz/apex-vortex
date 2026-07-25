import { WaveDefinition } from '../state';

export function generateOverdriveWave(circuitIndex: number, waveInCircuit: number): WaveDefinition {
  const globalWaveIndex = 18 + circuitIndex * 6 + waveInCircuit;
  const formationOptions = [
    'SWEEP_SQUAD_ALPHA',
    'HELIX_DUO_BETA',
    'PULSE_TURRET_TRIO',
    'AEGIS_SHIELD_SQUAD',
    'HUNTER_HUNTER_PAIR',
    'VOID_MINEFIELD',
  ];

  const selectedFormations: string[] = [];
  const count = Math.min(4, 2 + Math.floor(circuitIndex / 2));

  for (let i = 0; i < count; i++) {
    const chosen = formationOptions[(globalWaveIndex + i) % formationOptions.length];
    if (chosen) {
      selectedFormations.push(chosen);
    }
  }

  return {
    waveIndex: globalWaveIndex,
    sectorIndex: 3,
    name: `Overdrive ${circuitIndex + 1}.${waveInCircuit} - Threat Level ${circuitIndex + 1}`,
    formationIds: selectedFormations,
    hasRelayPod: waveInCircuit === 3,
    hasDebris: waveInCircuit % 2 === 0,
  };
}
