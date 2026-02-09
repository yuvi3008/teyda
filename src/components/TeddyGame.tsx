import { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';

interface Teddy {
  id: number;
  x: number;
  y: number;
  message: string;
  emoji: string;
}

const loveMessages = [
  { message: "You are my comfort 🫶", emoji: "🧸" },
  { message: "You make my world softer 🧸", emoji: "🧸" },
  { message: "Every hug feels like home with you ❤️", emoji: "🧸" },
  { message: "You're my favorite person 💕", emoji: "🧸" },
  { message: "Your smile brightens my day ✨", emoji: "🧸" },
  { message: "Forever grateful for you 🌟", emoji: "🧸" },
  { message: "You make everything better 💖", emoji: "🧸" },
  { message: "My heart belongs to you 💝", emoji: "🧸" },
];

interface TeddyGameProps {
  onComplete: () => void;
}

export default function TeddyGame({ onComplete }: TeddyGameProps) {
  const [teddies, setTeddies] = useState<Teddy[]>([]);
  const [caughtCount, setCaughtCount] = useState(0);
  const [floatingMessages, setFloatingMessages] = useState<{ id: number; message: string; x: number; y: number }[]>([]);
  const [hearts, setHearts] = useState<{ id: number; x: number; y: number }[]>([]);
  const [gameStarted, setGameStarted] = useState(false);

  useEffect(() => {
    if (gameStarted && teddies.length === 0) {
      spawnTeddies();
    }
  }, [gameStarted]);

  const spawnTeddies = () => {
    const newTeddies = loveMessages.map((msg, index) => ({
      id: index,
      x: Math.random() * 80 + 10,
      y: Math.random() * 60 + 10,
      message: msg.message,
      emoji: msg.emoji,
    }));
    setTeddies(newTeddies);
  };

  const catchTeddy = (teddy: Teddy, event: React.MouseEvent) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    setFloatingMessages(prev => [...prev, { id: Date.now(), message: teddy.message, x, y }]);

    for (let i = 0; i < 5; i++) {
      setTimeout(() => {
        setHearts(prev => [...prev, {
          id: Date.now() + i,
          x: x + (Math.random() - 0.5) * 50,
          y: y + (Math.random() - 0.5) * 50
        }]);
      }, i * 50);
    }

    setTeddies(prev => prev.filter(t => t.id !== teddy.id));
    setCaughtCount(prev => prev + 1);

    setTimeout(() => {
      setFloatingMessages(prev => prev.filter(m => m.id !== Date.now()));
    }, 2000);

    if (caughtCount + 1 === loveMessages.length) {
      setTimeout(() => {
        onComplete();
      }, 1000);
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setHearts(prev => prev.filter(h => Date.now() - h.id < 1000));
    }, 100);
    return () => clearInterval(interval);
  }, []);

  if (!gameStarted) {
    return (
      <section className="py-20 px-4 bg-gradient-to-b from-pink-50 to-rose-50">
        <div className="max-w-4xl mx-auto text-center">
          <Sparkles className="w-16 h-16 mx-auto mb-6 text-rose-400 animate-pulse" />
          <h2 className="text-4xl md:text-5xl font-bold text-rose-600 mb-6">
            Catch the Love Teddies 🧸
          </h2>
          <p className="text-lg md:text-xl text-rose-500/80 mb-8 leading-relaxed">
            Tap on each teddy to collect sweet messages of love
          </p>
          <button
            onClick={() => setGameStarted(true)}
            className="px-8 py-4 bg-gradient-to-r from-rose-400 to-pink-500 text-white rounded-full text-lg font-semibold shadow-lg hover:shadow-xl hover:scale-105 transform transition-all duration-300"
          >
            Start the Magic ✨
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-pink-50 to-rose-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-rose-600 mb-4">
            Catch the Love Teddies 🧸
          </h2>
          <div className="text-2xl font-semibold text-rose-500">
            {caughtCount} / {loveMessages.length} Teddies Caught
          </div>
        </div>

        <div className="relative bg-white/50 backdrop-blur-sm rounded-3xl p-8 min-h-[500px] border-4 border-rose-200 shadow-xl overflow-hidden">
          {teddies.map((teddy) => (
            <button
              key={teddy.id}
              onClick={(e) => catchTeddy(teddy, e)}
              className="absolute text-6xl hover:scale-125 transform transition-transform duration-200 cursor-pointer animate-wiggle"
              style={{
                left: `${teddy.x}%`,
                top: `${teddy.y}%`,
              }}
            >
              {teddy.emoji}
            </button>
          ))}

          {floatingMessages.map((msg) => (
            <div
              key={msg.id}
              className="absolute text-rose-600 font-semibold text-lg animate-float-up-message pointer-events-none"
              style={{
                left: `${msg.x}px`,
                top: `${msg.y}px`,
              }}
            >
              {msg.message}
            </div>
          ))}

          {hearts.map((heart) => (
            <div
              key={heart.id}
              className="absolute text-2xl animate-ping pointer-events-none"
              style={{
                left: `${heart.x}px`,
                top: `${heart.y}px`,
              }}
            >
              ❤️
            </div>
          ))}

          {teddies.length === 0 && caughtCount === loveMessages.length && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center animate-fade-in">
                <div className="text-7xl mb-4">🎉</div>
                <h3 className="text-3xl font-bold text-rose-600">
                  All Teddies Caught!
                </h3>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
