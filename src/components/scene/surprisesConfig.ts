export type SurpriseId =
  | 'cat'
  | 'flower-pot'
  | 'wall-clock'
  | 'tea-cup'
  | 'night-sky'
  | 'rug-note';

export interface SurpriseConfig {
  id: SurpriseId;
  ariaLabel: string;
  bounds: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  nightOnly?: boolean;
}

export const SURPRISES: SurpriseConfig[] = [
  {
    id: 'cat',
    ariaLabel: 'Surprise: pet the sleeping cat',
    bounds: { x: 834, y: 814, width: 134, height: 82 },
  },
  {
    id: 'flower-pot',
    ariaLabel: 'Surprise: water the flower pot',
    bounds: { x: 168, y: 540, width: 104, height: 176 },
  },
  {
    id: 'wall-clock',
    ariaLabel: 'Surprise: check the wall clock',
    bounds: { x: 984, y: 142, width: 108, height: 108 },
  },
  {
    id: 'tea-cup',
    ariaLabel: 'Surprise: inspect the tea cup',
    bounds: { x: 568, y: 546, width: 58, height: 52 },
  },
  {
    id: 'night-sky',
    ariaLabel: 'Surprise: wish on the moon and stars',
    bounds: { x: 318, y: 142, width: 88, height: 78 },
    nightOnly: true,
  },
  {
    id: 'rug-note',
    ariaLabel: 'Surprise: peek at the hidden note under the rug',
    bounds: { x: 500, y: 886, width: 72, height: 42 },
  },
];

export function getCozyTimeMessage(date: Date = new Date()): string {
  const timeStr = date.toLocaleTimeString([], {
    hour: 'numeric',
    minute: '2-digit',
  });
  const hour = date.getHours();

  let greeting = 'tea time?';
  if (hour >= 5 && hour < 12) {
    greeting = 'morning tea time?';
  } else if (hour >= 12 && hour < 17) {
    greeting = 'tea time?';
  } else if (hour >= 17 && hour < 21) {
    greeting = 'cozy evening tea?';
  } else {
    greeting = 'late-night tea time?';
  }

  return `${timeStr} · ${greeting}`;
}
