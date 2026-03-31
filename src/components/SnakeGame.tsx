import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }, { x: 10, y: 11 }, { x: 10, y: 12 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const SPEED = 120;

export const SnakeGame = ({ onScoreUpdate }: { onScoreUpdate: (score: number) => void }) => {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  const gameLoopRef = useRef<number | null>(null);

  const generateFood = useCallback(() => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isOnSnake = snake.some(segment => segment.x === newFood!.x && segment.y === newFood!.y);
      if (!isOnSnake) break;
    }
    return newFood;
  }, [snake]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setFood(generateFood());
    setGameOver(false);
    setScore(0);
    onScoreUpdate(0);
    setIsPaused(false);
  };

  const moveSnake = useCallback(() => {
    if (gameOver || isPaused) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = {
        x: (head.x + direction.x + GRID_SIZE) % GRID_SIZE,
        y: (head.y + direction.y + GRID_SIZE) % GRID_SIZE,
      };

      // Check collision with self
      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check food collision
      if (newHead.x === food.x && newHead.y === food.y) {
        const newScore = score + 10;
        setScore(newScore);
        onScoreUpdate(newScore);
        setFood(generateFood());
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, gameOver, generateFood, isPaused, score, onScoreUpdate]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction.y === 0) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
          if (direction.y === 0) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
          if (direction.x === 0) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
          if (direction.x === 0) setDirection({ x: 1, y: 0 });
          break;
        case ' ':
          setIsPaused(prev => !prev);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    if (!gameOver && !isPaused) {
      const interval = setInterval(moveSnake, SPEED);
      return () => clearInterval(interval);
    }
  }, [moveSnake, gameOver, isPaused]);

  return (
    <div className="flex flex-col items-center justify-center p-4 bg-dark-surface neon-border-cyan relative overflow-hidden w-full">
      <div 
        className="grid bg-[#0a000a]" 
        style={{ 
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          width: 'min(100%, 400px)',
          aspectRatio: '1/1',
          border: '2px solid #ff00ff'
        }}
      >
        {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
          const x = i % GRID_SIZE;
          const y = Math.floor(i / GRID_SIZE);
          const isSnakeHead = snake[0].x === x && snake[0].y === y;
          const isSnakeBody = snake.slice(1).some(s => s.x === x && s.y === y);
          const isFood = food.x === x && food.y === y;

          return (
            <div 
              key={i} 
              className={`w-full h-full flex items-center justify-center`}
            >
              {isSnakeHead && (
                <div className="w-full h-full bg-[#00ffff] shadow-[0_0_5px_#00ffff]" />
              )}
              {isSnakeBody && (
                <div className="w-full h-full bg-[#00ffff] opacity-70 border border-[#0a000a]" />
              )}
              {isFood && (
                <div className="w-full h-full bg-[#ff00ff] shadow-[0_0_10px_#ff00ff] animate-pulse" />
              )}
            </div>
          );
        })}
      </div>

      <AnimatePresence>
        {(gameOver || isPaused) && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-[#020004]/90 flex flex-col items-center justify-center z-10"
          >
            {gameOver ? (
              <div className="text-center screen-tear">
                <h2 className="text-5xl font-bold text-[#ff00ff] mb-4 glitch" data-text="FATAL_ERROR">FATAL_ERROR</h2>
                <p className="text-2xl mb-6 text-[#00ffff]">DATA_COLLECTED: {score}</p>
                <button 
                  onClick={resetGame}
                  className="px-8 py-3 bg-[#00ffff] text-black font-bold text-2xl uppercase border-2 border-[#ff00ff] hover:bg-[#ff00ff] hover:text-black hover:border-[#00ffff] transition-colors"
                >
                  {">"} REBOOT_SEQ
                </button>
              </div>
            ) : (
              <div className="text-center screen-tear">
                <h2 className="text-5xl font-bold text-[#00ffff] mb-8 glitch" data-text="SYS_SUSPENDED">SYS_SUSPENDED</h2>
                <button 
                  onClick={() => setIsPaused(false)}
                  className="px-8 py-3 bg-[#ff00ff] text-black font-bold text-2xl uppercase border-2 border-[#00ffff] hover:bg-[#00ffff] hover:text-black hover:border-[#ff00ff] transition-colors"
                >
                  {">"} RESUME_OP
                </button>
                <p className="mt-4 text-[#ff00ff] text-xl">AWAITING_INPUT (SPACE)</p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-4 flex justify-between w-full px-2 items-center bg-[#0a000a] border border-[#00ffff] p-2">
        <div 
          className="text-[#ff00ff] font-digital text-4xl glitch"
          data-text={`MEM: ${score.toString().padStart(4, '0')}B`}
        >
          MEM: {score.toString().padStart(4, '0')}B
        </div>
        <div className="text-[#00ffff] text-xl flex items-center gap-2 animate-pulse">
          _AWAITING_CMD
        </div>
      </div>
    </div>
  );
};
