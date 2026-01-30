export enum IncenseState {
  IDLE = 'IDLE',       // Standing at gate
  HOLDING = 'HOLDING', // Picked up incense
  LIT = 'LIT',         // Lit the incense
  PLACED = 'PLACED',   // Placed in burner
}

export interface AudioConfig {
  bgmVolume: number;
  sfxVolume: number;
}
