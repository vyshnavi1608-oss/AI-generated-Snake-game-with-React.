import React, { useState } from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';

export default function App() {
  const [highScore, setHighScore] = useState(0);

  const handleScoreUpdate = (score: number) => {
    if (score > highScore) {
      setHighScore(score);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 md:p-8 gap-8 font-digital relative z-10">
      <div className="static-noise"></div>
      
      {/* Header */}
      <header className="text-center space-y-2 screen-tear">
        <h1 className="text-6xl md:text-8xl font-pixel tracking-tighter text-white uppercase glitch" data-text="SYS.OVERRIDE">
          SYS.OVERRIDE
        </h1>
        <p className="text-[#00ffff] text-xl tracking-widest uppercase bg-[#ff00ff] text-black inline-block px-2">
          // NEURAL_LINK_ESTABLISHED
        </p>
      </header>

      {/* Main Content Area */}
      <main className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Stats & Info */}
        <div className="lg:col-span-3 space-y-6 order-2 lg:order-1 screen-tear" style={{ animationDelay: '1s' }}>
          <div className="bg-dark-surface p-6 neon-border-cyan space-y-4">
            <div className="flex items-center gap-3 text-[#ff00ff]">
              <h2 className="font-bold uppercase tracking-wider text-2xl">{">"} MAX_MEMORY</h2>
            </div>
            <div 
              className="text-6xl font-digital font-bold text-[#00ffff] glitch"
              data-text={highScore.toString().padStart(5, '0')}
            >
              {highScore.toString().padStart(5, '0')}
            </div>
          </div>

          <div className="bg-dark-surface p-6 neon-border-magenta space-y-4">
            <h3 className="text-xl font-bold text-[#00ffff] uppercase tracking-widest">{">"} EXECUTE_PROTOCOL</h3>
            <ul className="space-y-3 text-lg text-white">
              <li className="flex items-center gap-2">
                <span className="w-3 h-3 bg-[#00ffff]" />
                INPUT: ARROW_KEYS
              </li>
              <li className="flex items-center gap-2">
                <span className="w-3 h-3 bg-[#ff00ff]" />
                TARGET: MAGENTA_DATA
              </li>
              <li className="flex items-center gap-2">
                <span className="w-3 h-3 bg-white" />
                AVOID: SELF_COLLISION
              </li>
            </ul>
          </div>
        </div>

        {/* Center Column: Snake Game */}
        <div className="lg:col-span-6 flex flex-col items-center gap-4 order-1 lg:order-2">
          <div className="w-full bg-[#ff00ff] text-black font-bold p-1 text-center text-xl tracking-[0.3em] uppercase screen-tear">
            [ TERMINAL_ACTIVE ]
          </div>
          <SnakeGame onScoreUpdate={handleScoreUpdate} />
        </div>

        {/* Right Column: Music Player */}
        <div className="lg:col-span-3 flex flex-col items-center lg:items-end gap-4 order-3 screen-tear" style={{ animationDelay: '2s' }}>
          <div className="w-full bg-[#00ffff] text-black font-bold p-1 text-center text-xl tracking-[0.3em] uppercase">
            [ AUDIO_SUBSYSTEM ]
          </div>
          <MusicPlayer />
          
          <div className="mt-8 text-lg text-[#ff00ff] text-right font-digital uppercase tracking-widest leading-relaxed hidden lg:block glitch" data-text="STATUS: CORRUPTED">
            STATUS: CORRUPTED<br />
            DATA_STREAM: UNSTABLE<br />
            ERR_CODE: 0x00F3FF
          </div>
        </div>
      </main>
    </div>
  );
}
