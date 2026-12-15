export const W = 288;
export const H = 512;
export const GROUND_H = 112;
export const GROUND_Y = H - GROUND_H;
export const BIRD_X = 76;
export const PIPE_WIDTH = 52;
export const PIPE_SPEED = 1.9;
export const PIPE_GAP = 98;
export const PIPE_SPACING = 170;

export const PHYSICS = {
  gravity: 0.25,
  flapVel: -4.65,
  maxFall: 8.0
};

export const TIERS = {
  common: { label: 'CƠ BẢN', color: '#78909c' },
  rare: { label: 'HIẾM', color: '#0288d1' },
  epic: { label: 'SỬ THI', color: '#8e24aa' },
  legend: { label: 'HUYỀN THOẠI', color: '#f57c00' },
  mythic: { label: 'THẦN THOẠI', color: '#d50000' }
};
