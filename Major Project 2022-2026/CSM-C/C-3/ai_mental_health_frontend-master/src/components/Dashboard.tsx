import { useState } from 'react';
import { Brain, Heart, Sparkles, MessageCircle, LogOut, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { MoodTracker } from './MoodTracker';
import { Recommendations } from './Recommendations';
import { ChatInterface } from './ChatInterface';

type View = 'mood' | 'recommendations' | 'chat';

export function Dashboard() {
  const [currentView, setCurrentView] = useState<View>('mood');
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-cyan-50 to-blue-50">
      <nav className="bg-white/80 backdrop-blur-lg border-b border-teal-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <Brain className="w-7 h-7 text-teal-600" />
              <span className="text-xl font-bold bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
                MindfulAI
              </span>
            </div>

            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 px-4 py-2 bg-teal-50 rounded-lg">
                <User className="w-4 h-4 text-teal-600" />
                <span className="text-sm font-medium text-teal-700">{user?.username}</span>
              </div>
              <button
                onClick={logout}
                className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span className="text-sm font-medium">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setCurrentView('mood')}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
              currentView === 'mood'
                ? 'bg-gradient-to-r from-teal-600 to-cyan-600 text-white shadow-lg scale-105'
                : 'bg-white/60 text-gray-700 hover:bg-white hover:shadow-md'
            }`}
          >
            <Heart className="w-5 h-5" />
            Mood Tracker
          </button>

          <button
            onClick={() => setCurrentView('recommendations')}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
              currentView === 'recommendations'
                ? 'bg-gradient-to-r from-teal-600 to-cyan-600 text-white shadow-lg scale-105'
                : 'bg-white/60 text-gray-700 hover:bg-white hover:shadow-md'
            }`}
          >
            <Sparkles className="w-5 h-5" />
            Recommendations
          </button>

          <button
            onClick={() => setCurrentView('chat')}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
              currentView === 'chat'
                ? 'bg-gradient-to-r from-teal-600 to-cyan-600 text-white shadow-lg scale-105'
                : 'bg-white/60 text-gray-700 hover:bg-white hover:shadow-md'
            }`}
          >
            <MessageCircle className="w-5 h-5" />
            AI Companion
          </button>
        </div>

        <div className="animate-fadeIn">
          {currentView === 'mood' && <MoodTracker />}
          {currentView === 'recommendations' && <Recommendations />}
          {currentView === 'chat' && <ChatInterface />}
        </div>
      </div>
    </div>
  );
}
