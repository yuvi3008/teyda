import { useState } from 'react';
import FloatingHearts from './components/FloatingHearts';
import HeroSection from './components/HeroSection';
import TeddyGame from './components/TeddyGame';
import MemoryGame from './components/MemoryGame';
import LoveQuiz from './components/LoveQuiz';
import FallingHeartsGame from './components/FallingHeartsGame';
import RewardModal from './components/RewardModal';
import PersonalTouchSection from './components/PersonalTouchSection';
import EndingSection from './components/EndingSection';

function App() {
  const [showReward, setShowReward] = useState(false);
  const [gameCompleted, setGameCompleted] = useState(false);

  const handleGameComplete = () => {
    setGameCompleted(true);
    setTimeout(() => {
      setShowReward(true);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 via-rose-50 to-pink-100">
      <FloatingHearts />

      <HeroSection />

      <TeddyGame onComplete={handleGameComplete} />

      {gameCompleted && (
        <>
          <MemoryGame onWin={() => console.log('Memory game won!')} />
          <LoveQuiz onWin={() => console.log('Quiz completed!')} />
          <FallingHeartsGame onWin={() => console.log('Hearts caught!')} />
          <PersonalTouchSection />
          <EndingSection />
        </>
      )}

      <RewardModal isOpen={showReward} onClose={() => setShowReward(false)} />
    </div>
  );
}

export default App;
