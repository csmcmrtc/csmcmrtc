import { useState, useEffect } from 'react';
import { Smile, Frown, Meh, Heart, AlertCircle, TrendingUp, Calendar } from 'lucide-react';
import { api } from '../services/api';
import type { MoodHistoryResponse } from '../types';

const moodOptions = [
  { value: 'happy', label: 'Happy', icon: Smile, color: 'from-green-400 to-emerald-500' },
  { value: 'calm', label: 'Calm', icon: Heart, color: 'from-blue-400 to-cyan-500' },
  { value: 'neutral', label: 'Neutral', icon: Meh, color: 'from-gray-400 to-slate-500' },
  { value: 'anxious', label: 'Anxious', icon: AlertCircle, color: 'from-yellow-400 to-orange-500' },
  { value: 'sad', label: 'Sad', icon: Frown, color: 'from-blue-500 to-indigo-600' },
];

export function MoodTracker() {
  const [selectedMood, setSelectedMood] = useState('');
  const [intensity, setIntensity] = useState(5);
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [history, setHistory] = useState<MoodHistoryResponse | null>(null);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      const data = await api.getMoodHistory(10);
      setHistory(data);
    } catch (err) {
      console.error('Failed to load history:', err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);
    setLoading(true);

    try {
      await api.saveMood(selectedMood, intensity, notes);
      setSuccess(true);
      setSelectedMood('');
      setIntensity(5);
      setNotes('');
      await loadHistory();
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save mood');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl p-8 border border-teal-100">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">How are you feeling?</h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-4">Select your mood</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {moodOptions.map((mood) => {
                const Icon = mood.icon;
                return (
                  <button
                    key={mood.value}
                    type="button"
                    onClick={() => setSelectedMood(mood.value)}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      selectedMood === mood.value
                        ? 'border-teal-500 bg-teal-50 scale-105'
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className={`w-12 h-12 bg-gradient-to-br ${mood.color} rounded-xl flex items-center justify-center mx-auto mb-2`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <p className="text-sm font-medium text-gray-700">{mood.label}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Intensity: <span className="text-teal-600 font-bold">{intensity}</span>
            </label>
            <input
              type="range"
              min="1"
              max="10"
              value={intensity}
              onChange={(e) => setIntensity(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-teal-600"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>Mild</span>
              <span>Intense</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Notes (optional)</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-none"
              placeholder="What's on your mind?"
            />
          </div>

          {error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-xl">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          {success && (
            <div className="p-4 bg-green-50 border border-green-200 rounded-xl">
              <p className="text-sm text-green-600">Mood saved successfully!</p>
            </div>
          )}

          <button
            type="submit"
            disabled={!selectedMood || loading}
            className="w-full py-3 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-xl font-semibold hover:shadow-lg hover:scale-[1.02] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Saving...' : 'Save Mood'}
          </button>
        </form>
      </div>

      <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl p-8 border border-teal-100">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Mood History</h2>

        {history && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl">
                <div className="flex items-center gap-2 mb-1">
                  <Calendar className="w-4 h-4 text-teal-600" />
                  <p className="text-sm font-medium text-teal-700">Total Entries</p>
                </div>
                <p className="text-3xl font-bold text-teal-900">{history.total_entries}</p>
              </div>

              <div className="p-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl">
                <div className="flex items-center gap-2 mb-1">
                  <TrendingUp className="w-4 h-4 text-blue-600" />
                  <p className="text-sm font-medium text-blue-700">Avg Intensity</p>
                </div>
                <p className="text-3xl font-bold text-blue-900">{history.average_intensity.toFixed(1)}</p>
              </div>
            </div>

            <div className="space-y-3 max-h-[400px] overflow-y-auto">
              {history.moods.map((entry, index) => {
                const moodConfig = moodOptions.find((m) => m.value === entry.mood);
                const Icon = moodConfig?.icon || Meh;
                const color = moodConfig?.color || 'from-gray-400 to-slate-500';

                return (
                  <div key={index} className="p-4 bg-gray-50 rounded-xl border border-gray-200 hover:border-teal-200 transition-colors">
                    <div className="flex items-start gap-3">
                      <div className={`w-10 h-10 bg-gradient-to-br ${color} rounded-lg flex items-center justify-center flex-shrink-0`}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <p className="font-semibold text-gray-900 capitalize">{entry.mood}</p>
                          <span className="text-xs px-2 py-1 bg-teal-100 text-teal-700 rounded-full font-medium">
                            {entry.intensity}/10
                          </span>
                        </div>
                        <p className="text-sm text-gray-600">
                          {entry.date} at {entry.time}
                        </p>
                        {entry.notes && (
                          <p className="text-sm text-gray-700 mt-2 italic">{entry.notes}</p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {!history?.moods.length && (
          <div className="text-center py-12">
            <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600">No mood entries yet. Start tracking your feelings!</p>
          </div>
        )}
      </div>
    </div>
  );
}
