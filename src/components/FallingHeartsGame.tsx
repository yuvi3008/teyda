import { useState, useEffect, useRef } from 'react';
import { Zap } from 'lucide-react';

interface FallingHeart {
  id: number;
  x: number;
  y: number;
  emoji: string;
  message: string;
  speed: number;
}

const heartEmojis = [
  { emoji: '❤️', message: 'Love' },
  { emoji: '💕', message: 'Hearts' },
  { emoji: '💖', message: 'Adore' },
  { emoji: '💝', message: 'Cherish' },
  { emoji: '🧸', message: 'Comfort' },
];

interface FallingHeartsGameProps {
  onWin?: () => void;
}

export default function FallingHeartsGame({ onWin }: FallingHeartsGameProps) {
  const [gameStarted, setGameStarted] = useState(false);
  const [score, setScore] = useState(0);
  const [time, setTime] = useState(30);
  const [hearts, setHearts] = useState<FallingHeart[]>([]);
  const [gameOver, setGameOver] = useState(false);
  const [caught, setCaught] = useState<number[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!gameStarted || gameOver) return;

    const timer = setInterval(() => {
      setTime(t => {
        if (t <= 1) {
          setGameOver(true);
          setTimeout(() => onWin?.(), 500);
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [gameStarted, gameOver, onWin]);

  useEffect(() => {
    if (!gameStarted || gameOver) return;

    const spawn = setInterval(() => {
      const newHeart: FallingHeart = {
        id: Date.now() + Math.random(),
        x: Math.random() * 80 + 10,
        y: -10,
        emoji: heartEmojis[Math.floor(Math.random() * heartEmojis.length)].emoji,
        message: heartEmojis[Math.floor(Math.random() * heartEmojis.length)].message,
        speed: Math.random() * 2 + 2,
      };
      setHearts(prev => [...prev, newHeart]);
    }, 500);

    return () => clearInterval(spawn);
  }, [gameStarted, gameOver]);

  useEffect(() => {
    if (!gameStarted || gameOver) return;

    const animate = setInterval(() => {
      setHearts(prev =>
        prev
          .map(h => ({ ...h, y: h.y + h.speed }))
          .filter(h => h.y < 110)
      );
    }, 30);

    return () => clearInterval(animate);
  }, [gameStarted, gameOver]);

  const catchHeart = (id: number) => {
    if (caught.includes(id)) return;
    setCaught(prev => [...prev, id]);
    setScore(prev => prev + 1);
    setHearts(prev => prev.filter(h => h.id !== id));
  };

  if (!gameStarted) {
    return (
      <section className="py-20 px-4 bg-gradient-to-b from-rose-50 to-pink-50">
        <div className="max-w-4xl mx-auto text-center">
          <Zap className="w-16 h-16 mx-auto mb-6 text-rose-400 animate-bounce" />
          <h2 className="text-4xl md:text-5xl font-bold text-rose-600 mb-4">
            Catch the Falling Hearts 💕
          </h2>
          <p className="text-lg text-rose-500/80 mb-8">
            Quick reflexes! Catch as many hearts as you can in 30 seconds
          </p>
          <button
            onClick={() => setGameStarted(true)}
            className="px-8 py-4 bg-gradient-to-r from-rose-500 to-pink-600 text-white rounded-full text-lg font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all"
          >
            Start Challenge ⚡
          </button>
        </div>
      </section>
    );
  }

  if (gameOver) {
    return (
      <section className="py-20 px-4 bg-gradient-to-b from-rose-50 to-pink-50">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-7xl mb-6 animate-bounce">🏆</div>
          <h3 className="text-4xl font-bold text-rose-600 mb-4">Game Over!</h3>
          <div className="bg-white/80 rounded-3xl p-8 mb-8 shadow-lg">
            <p className="text-6xl font-bold text-rose-500 mb-2">{score}</p>
            <p className="text-2xl text-rose-600 font-semibold">Hearts Caught!</p>
          </div>
          <button
            onClick={() => {
              setGameStarted(false);
              setScore(0);
              setTime(30);
              setHearts([]);
              setCaught([]);
              setGameOver(false);
            }}
            className="px-8 py-3 bg-rose-500 text-white rounded-full font-semibold hover:bg-rose-600 transition-all"
          >
            Play Again 🔄
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-rose-50 to-pink-50">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div className="text-3xl font-bold text-rose-600">
            Score: {score}
          </div>
          <div className={`text-4xl font-bold ${time <= 10 ? 'text-red-500 animate-pulse' : 'text-rose-600'}`}>
            {time}s
          </div>
        </div>

        <div
          ref={containerRef}
          className="relative bg-gradient-to-b from-rose-100 to-pink-100 rounded-3xl h-96 overflow-hidden border-4 border-rose-200 shadow-xl"
        >
          {hearts.map(heart => (
            <button
              key={heart.id}
              onClick={() => catchHeart(heart.id)}
              className="absolute text-5xl hover:scale-125 transform transition-transform duration-100 cursor-pointer animate-wiggle z-10"
              style={{
                left: `${heart.x}%`,
                top: `${heart.y}%`,
              }}
            >
              {heart.emoji}
            </button>
          ))}

          <div className="absolute inset-0 flex items-center justify-center pointer-events-none text-rose-300/40 text-center">
            <div>
              <p className="text-2xl font-bold">Tap the hearts!</p>
              <p className="text-lg">Be fast! 💨</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
