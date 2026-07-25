import { PowerupType } from '../state';

export interface PowerupSpec {
  type: PowerupType;
  name: string;
  color: string;
  radius: number;
}

export const POWERUP_SPECS: Record<PowerupType, PowerupSpec> = {
  TWIN_SHOT: {
    type: 'TWIN_SHOT',
    name: 'Twin Plasma Upgrade',
    color: '#00ff88',
    radius: 12,
  },
  SHIELD: {
    type: 'SHIELD',
    name: 'Orbit Shield Barrier',
    color: '#00f0ff',
    radius: 12,
  },
  BOMB: {
    type: 'BOMB',
    name: 'Nova Shockwave Bomb',
    color: '#ff00cd',
    radius: 12,
  },
};
