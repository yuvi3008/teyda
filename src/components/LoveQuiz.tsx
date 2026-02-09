import { useState } from 'react';
import { Heart } from 'lucide-react';

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  loveMessage: string;
}

const questions: Question[] = [
  {
    id: 1,
    question: "What's the best thing about being with me?",
    options: ["Your laugh", "Your smile", "Your heart", "All of the above"],
    correctAnswer: 3,
    loveMessage: "Because you're everything to me 💕"
  },
  {
    id: 2,
    question: "How many times a day do I think of you?",
    options: ["Many times", "All the time", "Every second", "Infinity"],
    correctAnswer: 3,
    loveMessage: "You're always on my mind 🧠💕"
  },
  {
    id: 3,
    question: "What am I most grateful for?",
    options: ["Your presence", "Your love", "Your support", "Everything"],
    correctAnswer: 3,
    loveMessage: "You complete me 💝"
  },
  {
    id: 4,
    question: "When did I fall in love with you?",
    options: ["First sight", "First conversation", "Every single day", "Forever"],
    correctAnswer: 3,
    loveMessage: "And I keep falling deeper 🌟"
  },
  {
    id: 5,
    question: "What's our love story?",
    options: ["A dream", "A gift", "An adventure", "Everything"],
    correctAnswer: 3,
    loveMessage: "The most beautiful story ever told 📖💕"
  },
];

interface LoveQuizProps {
  onWin?: () => void;
}

export default function LoveQuiz({ onWin }: LoveQuizProps) {
  const [started, setStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState<number | null>(null);
  const [showMessage, setShowMessage] = useState(false);
  const [completed, setCompleted] = useState(false);

  const handleAnswer = (optionIndex: number) => {
    setAnswered(optionIndex);
    setShowMessage(true);

    if (optionIndex === questions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }

    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setAnswered(null);
        setShowMessage(false);
      } else {
        setCompleted(true);
        setTimeout(() => onWin?.(), 500);
      }
    }, 2000);
  };

  if (!started) {
    return (
      <section className="py-20 px-4 bg-gradient-to-b from-pink-50 to-rose-50">
        <div className="max-w-4xl mx-auto text-center">
          <Heart className="w-16 h-16 mx-auto mb-6 text-rose-500 animate-pulse" fill="currentColor" />
          <h2 className="text-4xl md:text-5xl font-bold text-rose-600 mb-4">
            How Well Do You Know My Love? 💕
          </h2>
          <p className="text-lg text-rose-500/80 mb-8">
            Answer questions about my feelings for you (hint: they're all overflowing!)
          </p>
          <button
            onClick={() => setStarted(true)}
            className="px-8 py-4 bg-gradient-to-r from-rose-500 to-pink-600 text-white rounded-full text-lg font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all"
          >
            Start the Quiz ✨
          </button>
        </div>
      </section>
    );
  }

  if (completed) {
    const percentage = (score / questions.length) * 100;
    return (
      <section className="py-20 px-4 bg-gradient-to-b from-pink-50 to-rose-50">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-8xl mb-6 animate-bounce">🎊</div>
          <h3 className="text-4xl font-bold text-rose-600 mb-4">Quiz Complete!</h3>
          <div className="bg-white/80 rounded-3xl p-8 mb-8 shadow-lg">
            <p className="text-6xl font-bold text-rose-500 mb-2">{score}/{questions.length}</p>
            <p className="text-2xl text-rose-600 font-semibold mb-4">{percentage.toFixed(0)}%</p>
            <p className="text-xl text-rose-500/80">
              {percentage === 100
                ? "Perfect! You know my love is endless! 💯"
                : percentage >= 80
                ? "You know me so well! 💕"
                : "Getting to know my love better! 💖"}
            </p>
          </div>
          <button
            onClick={() => {
              setStarted(false);
              setCurrentQuestion(0);
              setScore(0);
              setAnswered(null);
              setCompleted(false);
            }}
            className="px-8 py-3 bg-rose-500 text-white rounded-full font-semibold hover:bg-rose-600 transition-all"
          >
            Try Again 🔄
          </button>
        </div>
      </section>
    );
  }

  const question = questions[currentQuestion];

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-pink-50 to-rose-50">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold text-rose-600">
              Question {currentQuestion + 1}/{questions.length}
            </h2>
            <div className="text-2xl font-bold text-rose-500">Score: {score}</div>
          </div>
          <div className="w-full bg-rose-200/50 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-rose-500 to-pink-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
            />
          </div>
        </div>

        <div className="bg-white/80 rounded-3xl p-8 shadow-lg mb-8">
          <h3 className="text-2xl md:text-3xl font-bold text-rose-600 mb-8 text-center">
            {question.question}
          </h3>

          <div className="space-y-4 mb-8">
            {question.options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => !answered && handleAnswer(idx)}
                disabled={answered !== null}
                className={`w-full p-4 rounded-xl text-lg font-semibold transition-all duration-300 transform ${
                  answered === null
                    ? 'bg-rose-100 text-rose-600 hover:bg-rose-200 hover:scale-105 cursor-pointer'
                    : idx === question.correctAnswer
                    ? 'bg-green-400 text-white scale-105'
                    : idx === answered
                    ? 'bg-red-400 text-white'
                    : 'bg-rose-100 text-rose-600 opacity-50'
                }`}
              >
                {option}
                {idx === question.correctAnswer && answered !== null && ' ✓'}
                {idx === answered && idx !== question.correctAnswer && ' ✗'}
              </button>
            ))}
          </div>

          {showMessage && (
            <div className="p-4 bg-gradient-to-r from-rose-200 to-pink-200 rounded-xl text-center animate-fade-in">
              <p className="text-rose-700 font-semibold text-lg">
                {question.loveMessage}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
