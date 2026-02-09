import { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';

interface Card {
  id: number;
  pair: number;
  flipped: boolean;
  matched: boolean;
  message: string;
}

const loveMessages = [
  { message: "You make me smile 💕", pair: 1 },
  { message: "Forever yours 💝", pair: 1 },
  { message: "My happy place 🏠", pair: 2 },
  { message: "Home is you 🏠", pair: 2 },
  { message: "You're my person 👑", pair: 3 },
  { message: "Queen of my heart 👑", pair: 3 },
  { message: "Infinite love 🌟", pair: 4 },
  { message: "You sparkle 🌟", pair: 4 },
  { message: "Hug me forever 🤗", pair: 5 },
  { message: "Never let go 🤗", pair: 5 },
  { message: "My soulmate 💑", pair: 6 },
  { message: "Always & forever 💑", pair: 6 },
];

interface MemoryGameProps {
  onWin?: () => void;
}

export default function MemoryGame({ onWin }: MemoryGameProps) {
  const [cards, setCards] = useState<Card[]>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [won, setWon] = useState(false);

  useEffect(() => {
    initializeGame();
  }, []);

  const initializeGame = () => {
    const shuffled = [...loveMessages].sort(() => Math.random() - 0.5);
    const newCards: Card[] = shuffled.map((msg, idx) => ({
      id: idx,
      pair: msg.pair,
      flipped: false,
      matched: false,
      message: msg.message,
    }));
    setCards(newCards);
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setWon(false);
  };

  const handleFlip = (id: number) => {
    if (!gameStarted) setGameStarted(true);
    if (flipped.includes(id) || matched.includes(id) || flipped.length >= 2) return;

    const newFlipped = [...flipped, id];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      const [first, second] = newFlipped;
      if (cards[first].pair === cards[second].pair) {
        setMatched([...matched, first, second]);
        setFlipped([]);
        if (matched.length + 2 === cards.length) {
          setWon(true);
          setTimeout(() => onWin?.(), 500);
        }
      } else {
        setTimeout(() => setFlipped([]), 1000);
      }
      setMoves(moves + 1);
    }
  };

  if (won) {
    return (
      <section className="py-20 px-4 bg-gradient-to-b from-rose-50 to-pink-50">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-7xl mb-6 animate-bounce">🎉</div>
          <h3 className="text-4xl font-bold text-rose-600 mb-2">You Won!</h3>
          <p className="text-xl text-rose-500 mb-6">In just {moves} moves!</p>
          <button
            onClick={() => initializeGame()}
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
        <div className="text-center mb-12">
          <Sparkles className="w-12 h-12 mx-auto mb-4 text-rose-400 animate-spin" />
          <h2 className="text-4xl md:text-5xl font-bold text-rose-600 mb-2">
            Memory of Love 💕
          </h2>
          <p className="text-rose-500/80 mb-6">Match the pairs and reveal sweet moments</p>
          <div className="inline-block bg-white/80 px-6 py-2 rounded-full text-rose-600 font-semibold">
            Moves: {moves}
          </div>
        </div>

        <div className="grid grid-cols-3 md:grid-cols-4 gap-4 md:gap-6 max-w-2xl mx-auto mb-8">
          {cards.map((card) => (
            <button
              key={card.id}
              onClick={() => handleFlip(card.id)}
              className={`aspect-square rounded-xl text-4xl font-bold transition-all duration-300 transform cursor-pointer shadow-lg hover:scale-105 ${
                flipped.includes(card.id) || matched.includes(card.id)
                  ? 'bg-gradient-to-br from-rose-300 to-pink-400 text-white rotate-0'
                  : 'bg-gradient-to-br from-rose-200 to-pink-300 text-5xl hover:from-rose-300 hover:to-pink-400 rotate-y'
              }`}
              disabled={won}
            >
              {flipped.includes(card.id) || matched.includes(card.id) ? (
                <div className="flex items-center justify-center h-full">
                  <span className="text-sm text-white text-center leading-tight px-1">
                    {card.message}
                  </span>
                </div>
              ) : (
                '🧸'
              )}
            </button>
          ))}
        </div>

        {!gameStarted && (
          <div className="text-center text-rose-500/70 text-lg">
            Tap a card to start! 💚
          </div>
        )}
      </div>
    </section>
  );
}
