import { Leaf, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import PageWrapper from "../components/PageWrapper";

function Tips() {
  const { user } = useAuth();
  const [insights, setInsights] = useState([]);

  const staticTips = [
    "🚴 Use a bicycle or walk for short trips instead of driving.",
    "💡 Switch to LED bulbs to save energy.",
    "🌱 Eat more plant-based meals each week.",
    "🛍️ Carry a reusable bag, bottle, and cup.",
    "♻️ Recycle and compost whenever possible.",
    "☀️ Consider installing solar panels if feasible.",
    "🚿 Take shorter showers to reduce water heating energy.",
    "🖥️ Unplug chargers and electronics when not in use."
  ];

  useEffect(() => {
    if (!user) return;

    axios
      .get("http://localhost:5000/api/insights", {
        params: { user: user.email }
      })
      .then(res => setInsights(res.data.insights || []))
      .catch(() => setInsights([]));
  }, [user]);

  return (
    <PageWrapper>
    <div className="p-10 bg-gradient-to-br from-green-50 to-green-100 min-h-screen">

      {/* Personalized Insights */}
      <h1 className="text-4xl font-extrabold text-green-700 mb-6 flex items-center justify-center gap-2">
        <Sparkles className="w-8 h-8 text-emerald-600" />
        Your Personalized Insights
      </h1>

      <div className="max-w-3xl mx-auto mb-12 space-y-4">
        {insights.length > 0 ? (
          insights.map((insight, idx) => (
            <div
              key={idx}
              className="p-4 bg-white rounded-xl shadow border-l-4 border-green-500"
            >
              {insight}
            </div>
          ))
        ) : (
          <div className="p-4 bg-white rounded-xl shadow text-center text-gray-600">
            Calculate your carbon footprint to receive personalized insights.
          </div>
        )}
      </div>

      {/* Static Eco Tips */}
      <h2 className="text-3xl font-bold text-green-700 mb-6 flex items-center justify-center gap-2">
        <Leaf className="w-7 h-7 text-emerald-600" />
        Eco-Friendly Tips
      </h2>

      <ul className="max-w-2xl mx-auto space-y-4 text-lg text-gray-700">
        {staticTips.map((tip, idx) => (
          <li
            key={idx}
            className="p-4 bg-white rounded-xl shadow hover:shadow-lg transition"
          >
            {tip}
          </li>
        ))}
      </ul>
    </div>
    </PageWrapper>
  );
}

export default Tips;
