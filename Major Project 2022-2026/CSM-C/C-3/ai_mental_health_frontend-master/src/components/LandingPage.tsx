import { Brain, Heart, Sparkles, MessageCircle } from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
}

export function LandingPage({ onGetStarted }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-cyan-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="py-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Brain className="w-8 h-8 text-teal-600" />
            <span className="text-2xl font-bold bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
              MindfulAI
            </span>
          </div>
          <button
            onClick={onGetStarted}
            className="px-6 py-2 text-teal-600 hover:text-teal-700 font-medium transition-colors"
          >
            Sign In
          </button>
        </nav>

        <div className="mt-20 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-100 rounded-full text-teal-700 text-sm font-medium mb-8">
            <Sparkles className="w-4 h-4" />
            AI-Powered Mental Health Support
          </div>

          <h1 className="text-6xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            Your Personal
            <br />
            <span className="bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">
              Mental Wellness
            </span>
            <br />
            Companion
          </h1>

          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-12">
            Track your emotions, get personalized recommendations, and chat with an empathetic AI that truly understands you.
          </p>

          <button
            onClick={onGetStarted}
            className="px-8 py-4 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-xl font-semibold text-lg hover:shadow-xl hover:scale-105 transition-all duration-200"
          >
            Start Your Journey
          </button>
        </div>

        <div className="mt-32 grid md:grid-cols-3 gap-8 pb-20">
          <div className="bg-white/60 backdrop-blur-sm p-8 rounded-2xl border border-teal-100 hover:shadow-xl transition-shadow">
            <div className="w-14 h-14 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-xl flex items-center justify-center mb-4">
              <Heart className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Track Your Mood</h3>
            <p className="text-gray-600">
              Monitor your emotional patterns and understand what affects your wellbeing with beautiful visualizations.
            </p>
          </div>

          <div className="bg-white/60 backdrop-blur-sm p-8 rounded-2xl border border-cyan-100 hover:shadow-xl transition-shadow">
            <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-xl flex items-center justify-center mb-4">
              <Sparkles className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Smart Recommendations</h3>
            <p className="text-gray-600">
              Receive personalized suggestions for music, activities, and resources tailored to your current state.
            </p>
          </div>

          <div className="bg-white/60 backdrop-blur-sm p-8 rounded-2xl border border-blue-100 hover:shadow-xl transition-shadow">
            <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-teal-500 rounded-xl flex items-center justify-center mb-4">
              <MessageCircle className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">AI Companion</h3>
            <p className="text-gray-600">
              Chat with an empathetic AI trained to provide support and understanding whenever you need it.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
