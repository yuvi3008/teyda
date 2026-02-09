import { Heart, Home, Smile, Sparkles, Star, Sun } from 'lucide-react';

const reasons = [
  {
    icon: Heart,
    title: "You make me feel safe",
    description: "In your arms, the world feels perfect"
  },
  {
    icon: Smile,
    title: "Your smile is my favorite place",
    description: "It brightens even my darkest days"
  },
  {
    icon: Home,
    title: "You are my forever comfort",
    description: "Home is wherever you are"
  },
  {
    icon: Sparkles,
    title: "You bring magic to my life",
    description: "Every moment with you sparkles"
  },
  {
    icon: Star,
    title: "You're my guiding star",
    description: "Leading me to happiness always"
  },
  {
    icon: Sun,
    title: "You are my sunshine",
    description: "Warming my heart every single day"
  }
];

export default function PersonalTouchSection() {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-rose-50 to-pink-100">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-rose-600 mb-6">
            Why You're My Favorite Teddy 🧸
          </h2>
          <p className="text-xl text-rose-500/80 leading-relaxed">
            Here are just a few of the infinite reasons I love you
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 animate-fade-in-up border-2 border-rose-100"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="bg-gradient-to-br from-rose-100 to-pink-100 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                  <Icon className="w-8 h-8 text-rose-500" />
                </div>
                <h3 className="text-xl font-bold text-rose-600 mb-3">
                  {reason.title}
                </h3>
                <p className="text-rose-500/70 leading-relaxed">
                  {reason.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
