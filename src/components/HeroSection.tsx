import { Heart } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-20 overflow-hidden">
      <div className="max-w-4xl mx-auto text-center z-10">
        <div className="animate-fade-in-down">
          <div className="inline-block mb-6 animate-bounce-slow">
            <div className="text-9xl">🧸</div>
            <Heart className="w-12 h-12 text-rose-400 absolute top-0 right-0 animate-pulse" fill="currentColor" />
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-rose-400 via-pink-400 to-rose-500 bg-clip-text text-transparent animate-fade-in">
            Happy Teddy Day, My Love
          </h1>

          <p className="text-xl md:text-2xl text-rose-600/80 font-light mb-8 animate-fade-in-up leading-relaxed">
            This teddy carries all my hugs, kisses, and love for you.
          </p>

          <div className="flex gap-3 justify-center animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <span className="text-4xl animate-pulse" style={{ animationDelay: '0s' }}>💕</span>
            <span className="text-4xl animate-pulse" style={{ animationDelay: '0.2s' }}>✨</span>
            <span className="text-4xl animate-pulse" style={{ animationDelay: '0.4s' }}>💝</span>
          </div>
        </div>
      </div>
    </section>
  );
}
