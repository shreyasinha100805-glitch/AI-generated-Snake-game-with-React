export interface Track {
  id: string;
  title: string;
  artist: string;
  url: string;
  duration: number;
  color: string;
}

export interface GameState {
  snake: { x: number; y: number }[];
  food: { x: number; y: number };
  direction: 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';
  isGameOver: boolean;
  score: number;
  highScore: number;
}
