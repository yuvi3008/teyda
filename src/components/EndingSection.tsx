import { useState } from 'react';
import { Heart } from 'lucide-react';

export default function EndingSection() {
  const [showHug, setShowHug] = useState(false);
  const [hugs, setHugs] = useState<{ id: number; x: number; y: number }[]>([]);

  const sendHug = (e: React.MouseEvent<HTMLButtonElement>) => {
    setShowHug(true);

    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    for (let i = 0; i < 20; i++) {
      setTimeout(() => {
        setHugs(prev => [...prev, {
          id: Date.now() + i,
          x: centerX + (Math.random() - 0.5) * 200,
          y: centerY + (Math.random() - 0.5) * 200
        }]);
      }, i * 50);
    }

    setTimeout(() => {
      setShowHug(false);
      setHugs([]);
    }, 3000);
  };

  return (
    <section className="relative py-20 px-4 bg-gradient-to-b from-pink-100 to-rose-200 overflow-hidden">
      <div className="max-w-4xl mx-auto text-center z-10 relative">
        <div className="mb-12">
          <div className="text-8xl mb-6 animate-bounce-slow">🧸</div>
          <Heart className="w-16 h-16 mx-auto mb-6 text-rose-500 animate-pulse" fill="currentColor" />
        </div>

        <h2 className="text-3xl md:text-4xl font-bold text-rose-700 mb-6 leading-relaxed">
          No matter where we are,<br />
          this teddy carries my love to you, always.
        </h2>

        <p className="text-xl text-rose-600/80 mb-12 leading-relaxed">
          Distance means nothing when someone means everything 💕
        </p>

        <button
          onClick={sendHug}
          className="relative px-10 py-5 bg-gradient-to-r from-rose-500 to-pink-600 text-white rounded-full text-xl font-bold shadow-2xl hover:shadow-3xl hover:scale-110 transform transition-all duration-300 animate-pulse-soft"
        >
          Send Me a Hug 🤗
        </button>

        {showHug && (
          <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none animate-fade-in">
            <div className="text-center">
              <div className="text-9xl mb-6 animate-hug-squeeze">🤗</div>
              <div className="text-4xl font-bold text-white drop-shadow-lg animate-fade-in-up">
                *Virtual Hug Sent!* 💕
              </div>
            </div>
          </div>
        )}

        {hugs.map((hug) => (
          <div
            key={hug.id}
            className="fixed text-4xl animate-float-away pointer-events-none z-50"
            style={{
              left: `${hug.x}px`,
              top: `${hug.y}px`,
            }}
          >
            {['❤️', '💕', '💝', '💖', '🧸'][Math.floor(Math.random() * 5)]}
          </div>
        ))}
      </div>

      <div className="absolute bottom-0 left-0 right-0 text-center pb-8 text-rose-600/60">
        <p className="text-sm">Made with endless love 💝</p>
      </div>
    </section>
  );
}
