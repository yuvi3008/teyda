import { useState, useEffect } from 'react';
import { Heart, Sparkles, Gift } from 'lucide-react';

interface RewardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function RewardModal({ isOpen, onClose }: RewardModalProps) {
  const [step, setStep] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const [teddyName, setTeddyName] = useState('');

  const loveLetter = [
    "My Dearest Love,",
    "Every moment with you feels like a warm embrace.",
    "You are the sunshine that brightens my darkest days,",
    "The comfort that makes everything feel safe,",
    "And the joy that fills my heart with endless happiness.",
    "Thank you for being my everything.",
    "Forever yours, with all my love 💕"
  ];

  useEffect(() => {
    if (isOpen) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none">
          {Array.from({ length: 50 }).map((_, i) => (
            <div
              key={i}
              className="absolute text-2xl animate-confetti"
              style={{
                left: `${Math.random() * 100}%`,
                top: '-10%',
                animationDelay: `${Math.random() * 2}s`,
              }}
            >
              {['❤️', '💕', '💝', '🧸', '✨', '💖'][Math.floor(Math.random() * 6)]}
            </div>
          ))}
        </div>
      )}

      <div className="bg-white rounded-3xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-scale-in">
        {step === 0 && (
          <div className="text-center">
            <Gift className="w-20 h-20 mx-auto mb-6 text-rose-400 animate-bounce" />
            <h2 className="text-4xl font-bold text-rose-600 mb-6">
              You Did It! 🎉
            </h2>
            <p className="text-xl text-rose-500/80 mb-8 leading-relaxed">
              You've unlocked a special surprise just for you!
            </p>
            <button
              onClick={() => setStep(1)}
              className="px-8 py-4 bg-gradient-to-r from-rose-400 to-pink-500 text-white rounded-full text-lg font-semibold shadow-lg hover:shadow-xl hover:scale-105 transform transition-all duration-300"
            >
              Open Surprise 💝
            </button>
          </div>
        )}

        {step === 1 && (
          <div className="text-center">
            <Sparkles className="w-16 h-16 mx-auto mb-6 text-rose-400 animate-pulse" />
            <h2 className="text-3xl font-bold text-rose-600 mb-6">
              A Love Letter For You
            </h2>
            <div className="bg-gradient-to-b from-rose-50 to-pink-50 rounded-2xl p-8 mb-8 text-left">
              {loveLetter.map((line, index) => (
                <p
                  key={index}
                  className={`text-lg text-rose-600/90 mb-3 leading-relaxed animate-fade-in-up ${
                    index === 0 || index === loveLetter.length - 1 ? 'font-semibold' : ''
                  }`}
                  style={{ animationDelay: `${index * 0.3}s` }}
                >
                  {line}
                </p>
              ))}
            </div>
            <button
              onClick={() => setStep(2)}
              className="px-8 py-4 bg-gradient-to-r from-rose-400 to-pink-500 text-white rounded-full text-lg font-semibold shadow-lg hover:shadow-xl hover:scale-105 transform transition-all duration-300"
            >
              Next Surprise 🎁
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="text-center">
            <div className="text-8xl mb-6 animate-bounce-slow">🤗</div>
            <h2 className="text-3xl font-bold text-rose-600 mb-6">
              Special Coupon Unlocked!
            </h2>
            <div className="bg-gradient-to-r from-rose-100 to-pink-100 rounded-2xl p-8 mb-8 border-4 border-dashed border-rose-300">
              <div className="text-6xl font-bold text-rose-600 mb-4">1000</div>
              <div className="text-2xl font-semibold text-rose-500 mb-2">
                Free Hugs
              </div>
              <div className="text-rose-400">Redeemable Anytime, Anywhere</div>
            </div>
            <button
              onClick={() => setStep(3)}
              className="px-8 py-4 bg-gradient-to-r from-rose-400 to-pink-500 text-white rounded-full text-lg font-semibold shadow-lg hover:shadow-xl hover:scale-105 transform transition-all duration-300"
            >
              One More Thing... 💖
            </button>
          </div>
        )}

        {step === 3 && (
          <div className="text-center">
            <div className="text-7xl mb-6">🧸</div>
            <h2 className="text-3xl font-bold text-rose-600 mb-6">
              Name Your Teddy
            </h2>
            <p className="text-lg text-rose-500/80 mb-6">
              Give your special teddy a name!
            </p>
            <input
              type="text"
              value={teddyName}
              onChange={(e) => setTeddyName(e.target.value)}
              placeholder="Enter a cute name..."
              className="w-full px-6 py-4 rounded-full border-2 border-rose-200 focus:border-rose-400 focus:outline-none text-center text-xl text-rose-600 mb-6"
            />
            {teddyName && (
              <div className="bg-rose-50 rounded-2xl p-6 mb-6 animate-fade-in">
                <Heart className="w-12 h-12 mx-auto mb-3 text-rose-400 animate-pulse" fill="currentColor" />
                <p className="text-xl text-rose-600 font-semibold">
                  Meet {teddyName}! 🧸💕
                </p>
                <p className="text-rose-500/80 mt-2">
                  Your forever companion of love
                </p>
              </div>
            )}
            <button
              onClick={onClose}
              className="px-8 py-4 bg-gradient-to-r from-rose-400 to-pink-500 text-white rounded-full text-lg font-semibold shadow-lg hover:shadow-xl hover:scale-105 transform transition-all duration-300"
            >
              Complete ✨
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
