import { FORMATION_LAYOUTS, FormationLayout } from './formationLayouts';

export function getFormationLayout(id: string): FormationLayout {
  const layout = FORMATION_LAYOUTS[id];
  if (!layout) {
    // Fallback to default
    return FORMATION_LAYOUTS['SWEEP_SQUAD_ALPHA']!;
  }
  return layout;
}
