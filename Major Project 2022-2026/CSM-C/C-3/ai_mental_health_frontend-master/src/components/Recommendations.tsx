import { useState, useEffect } from 'react';
import { Music, Film, Book, Activity, Dumbbell, Brain, Utensils, Gamepad2, Lightbulb, RefreshCw, Sparkles } from 'lucide-react';
import { api } from '../services/api';
import type { RecommendationsResponse } from '../types';

const categoryIcons = {
  music: Music,
  movies: Film,
  books: Book,
  activities: Activity,
  exercises: Dumbbell,
  meditation: Brain,
  food: Utensils,
  games: Gamepad2,
  resources: Lightbulb,
};

export function Recommendations() {
  const [data, setData] = useState<RecommendationsResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    loadRecommendations();
  }, []);

  const loadRecommendations = async () => {
    setLoading(true);
    setError('');
    try {
      const recommendations = await api.getRecommendations();
      setData(recommendations);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load recommendations');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl p-12 border border-teal-100 text-center">
        <RefreshCw className="w-12 h-12 text-teal-600 mx-auto mb-4 animate-spin" />
        <p className="text-gray-600">Loading your personalized recommendations...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl p-12 border border-teal-100 text-center">
        <p className="text-red-600 mb-4">{error}</p>
        <button
          onClick={loadRecommendations}
          className="px-6 py-3 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl p-12 border border-teal-100 text-center">
        <Sparkles className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <p className="text-gray-600 mb-4">Track your mood first to get personalized recommendations</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-3xl shadow-xl p-8">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-teal-100 text-sm font-medium mb-1">Based on your mood</p>
            <h2 className="text-3xl font-bold capitalize">{data.mood}</h2>
            <p className="text-teal-100 mt-1">Intensity: {data.intensity}/10</p>
          </div>
          <button
            onClick={loadRecommendations}
            className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-xl transition-colors flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            <span className="text-sm font-medium">Refresh</span>
          </button>
        </div>
      </div>

      {data.tips && data.tips.length > 0 && (
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl shadow-xl p-8 border border-amber-200">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl flex items-center justify-center">
              <Lightbulb className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Tips for You</h3>
          </div>
          <ul className="space-y-2">
            {data.tips.map((tip, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 bg-amber-500 rounded-full mt-2 flex-shrink-0" />
                <p className="text-gray-700">{tip}</p>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Object.entries(data.recommendations).map(([category, items]) => {
          const Icon = categoryIcons[category as keyof typeof categoryIcons];
          if (!Icon || !items || items.length === 0) return null;

          return (
            <div key={category} className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg p-6 border border-teal-100 hover:shadow-xl transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-xl flex items-center justify-center">
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 capitalize">{category}</h3>
              </div>
              <ul className="space-y-2">
                {items.map((item, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-teal-500 rounded-full mt-2 flex-shrink-0" />
                    <p className="text-sm text-gray-700">{item}</p>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
