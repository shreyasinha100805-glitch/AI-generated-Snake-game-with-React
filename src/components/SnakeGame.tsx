import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Trophy } from 'lucide-react';
import { motion } from 'motion/react';

interface SnakeGameProps {
  onScoreChange: (score: number) => void;
}

const GRID_SIZE = 20;
const CANVAS_SIZE = 400;

export default function SnakeGame({ onScoreChange }: SnakeGameProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState([{ x: 10, y: 10 }]);
  const [food, setFood] = useState({ x: 15, y: 10 });
  const [direction, setDirection] = useState<'UP' | 'DOWN' | 'LEFT' | 'RIGHT'>('RIGHT');
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);

  const generateFood = useCallback((currentSnake: { x: number; y: number }[]) => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * (CANVAS_SIZE / GRID_SIZE)),
        y: Math.floor(Math.random() * (CANVAS_SIZE / GRID_SIZE)),
      };
      const onSnake = currentSnake.some((segment) => segment.x === newFood.x && segment.y === newFood.y);
      if (!onSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setFood(generateFood([{ x: 10, y: 10 }]));
    setDirection('RIGHT');
    setIsGameOver(false);
    setScore(0);
    setIsPaused(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction !== 'DOWN') setDirection('UP');
          break;
        case 'ArrowDown':
          if (direction !== 'UP') setDirection('DOWN');
          break;
        case 'ArrowLeft':
          if (direction !== 'RIGHT') setDirection('LEFT');
          break;
        case 'ArrowRight':
          if (direction !== 'LEFT') setDirection('RIGHT');
          break;
        case ' ': // Space to start/pause
          if (isGameOver) resetGame();
          else setIsPaused((prev) => !prev);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction, isGameOver]);

  useEffect(() => {
    if (isGameOver || isPaused) return;

    const moveSnake = () => {
      const head = { ...snake[0] };
      switch (direction) {
        case 'UP': head.y -= 1; break;
        case 'DOWN': head.y += 1; break;
        case 'LEFT': head.x -= 1; break;
        case 'RIGHT': head.x += 1; break;
      }

      // Check collisions
      if (
        head.x < 0 ||
        head.x >= CANVAS_SIZE / GRID_SIZE ||
        head.y < 0 ||
        head.y >= CANVAS_SIZE / GRID_SIZE ||
        snake.some((segment) => segment.x === head.x && segment.y === head.y)
      ) {
        setIsGameOver(true);
        if (score > highScore) setHighScore(score);
        return;
      }

      const newSnake = [head, ...snake];

      // Check food
      if (head.x === food.x && head.y === food.y) {
        const newScore = score + 10;
        setScore(newScore);
        onScoreChange(newScore);
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      setSnake(newSnake);
    };

    const gameInterval = setInterval(moveSnake, 70);
    return () => clearInterval(gameInterval);
  }, [snake, direction, food, isGameOver, isPaused, score, highScore, generateFood, onScoreChange]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear board with slight transparency for a subtle motion trail
    ctx.fillStyle = 'rgba(10, 10, 10, 0.4)';
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

    // Draw Grid (Subtle)
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= CANVAS_SIZE; i += GRID_SIZE) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, CANVAS_SIZE);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(CANVAS_SIZE, i);
      ctx.stroke();
    }

    // Draw Snake
    snake.forEach((segment, index) => {
      const isHead = index === 0;
      
      // Chromatic Aberration effect for head
      if (isHead) {
        ctx.fillStyle = '#ff00ff';
        ctx.fillRect(segment.x * GRID_SIZE - 1, segment.y * GRID_SIZE, GRID_SIZE, GRID_SIZE);
        ctx.fillStyle = '#00ffff';
        ctx.fillRect(segment.x * GRID_SIZE + 1, segment.y * GRID_SIZE, GRID_SIZE, GRID_SIZE);
      }

      ctx.fillStyle = isHead ? '#ffffff' : 'rgba(0, 255, 255, 0.8)';
      
      const padding = 1;
      const size = GRID_SIZE - padding * 2;
      
      // Sharp rectangular segments
      ctx.fillRect(
        segment.x * GRID_SIZE + padding,
        segment.y * GRID_SIZE + padding,
        size,
        size
      );
    });

    // Draw Food (Glitching)
    const glitchOffset = Math.random() > 0.9 ? (Math.random() - 0.5) * 4 : 0;
    ctx.fillStyle = '#ff00ff';
    ctx.fillRect(
      food.x * GRID_SIZE + 4 + glitchOffset,
      food.y * GRID_SIZE + 4,
      GRID_SIZE - 8,
      GRID_SIZE - 8
    );
  }, [snake, food]);

  return (
    <div className="relative flex flex-col items-center gap-6">
      <div className="flex justify-between w-full px-2 items-end font-mono">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-widest text-zinc-600">DATA_VAL</span>
          <span className="text-3xl font-bold text-neon-cyan leading-none glow-cyan">{score.toString().padStart(4, '0')}</span>
        </div>
        <div className="flex flex-col items-end">
          <div className="flex items-center gap-2 text-zinc-600">
            <Trophy size={14} className="icon-glow-pink text-neon-pink" />
            <span className="text-[10px] uppercase tracking-widest">MAX_VAL</span>
          </div>
          <span className="text-xl font-bold text-zinc-400">{highScore.toString().padStart(4, '0')}</span>
        </div>
      </div>

      <div className="relative border-4 border-neon-cyan p-1 bg-neon-cyan">
        <canvas
          ref={canvasRef}
          width={CANVAS_SIZE}
          height={CANVAS_SIZE}
          className="bg-black"
          id="snake-canvas"
        />

        {(isGameOver || isPaused) && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/80 backdrop-blur-[2px]">
            <div className="text-center p-8 glitch-panel border-neon-pink shadow-none">
              <h2 className="text-4xl font-bold mb-4 font-sans tracking-tighter text-neon-pink animate-glitch">
                {isGameOver ? 'FATAL_ERR' : 'ST4NDBY'}
              </h2>
              {isGameOver && (
                <p className="text-zinc-500 mb-6 font-mono text-[10px] uppercase tracking-tighter">Memory Leak Detected. Final Score: {score}</p>
              )}
              <motion.button
                whileHover={{ scale: 1.05, backgroundColor: '#00ffff', color: '#000' }}
                whileTap={{ scale: 0.95 }}
                onClick={resetGame}
                className="px-8 py-3 border-2 border-neon-cyan text-neon-cyan font-bold uppercase tracking-tighter text-sm bg-black transition-all"
              >
                {isGameOver ? '[ RE_INITIALIZE ]' : '[ EXECUTE ]'}
              </motion.button>
            </div>
          </div>
        )}
      </div>

      <div className="text-zinc-600 text-[9px] font-mono uppercase tracking-[0.3em]">
        INPUT: [ARROWS] • CTL: [SPACE]
      </div>
    </div>
  );
}
