import React, { useState, useEffect } from 'react';
import { supabase } from './supabaseClient';

function RewardsPage() {
  const [rewards, setRewards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchRewards();
  }, []);

  async function fetchRewards() {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('rewards')
        .select('*')
        .order('points_required', { ascending: true });

      if (error) throw error;
      setRewards(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-purple-600 to-pink-500">
        <div className="text-white text-2xl">Loading rewards...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-purple-600 to-pink-500">
        <div className="text-white text-2xl">Error: {error}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 to-pink-500 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4">
            Rewards
          </h1>
          <p className="text-xl text-white/90">
            Redeem your points for amazing rewards
          </p>
        </div>

        {/* Rewards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rewards.map((reward) => (
            <div
              key={reward.id}
              className="bg-white rounded-2xl shadow-2xl overflow-hidden transform transition hover:scale-105"
            >
              {/* Image Placeholder */}
              <div className="h-48 bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center">
                {reward.image_url ? (
                  <img
                    src={reward.image_url}
                    alt={reward.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-white text-6xl">🎁</div>
                )}
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                  {reward.name}
                </h3>
                <p className="text-gray-600 mb-4">
                  {reward.description}
                </p>

                {/* Points Badge */}
                <div className="flex items-center justify-between">
                  <div className="bg-purple-100 text-purple-700 px-4 py-2 rounded-full font-bold">
                    {reward.points_required} Points
                  </div>
                  {reward.category && (
                    <span className="text-sm text-gray-500">
                      {reward.category}
                    </span>
                  )}
                </div>

                {/* Redeem Button */}
                <button className="w-full mt-4 bg-gradient-to-r from-purple-600 to-pink-500 text-white py-3 rounded-xl font-bold hover:from-purple-700 hover:to-pink-600 transition">
                  Redeem Now
                </button>

                {/* Availability */}
                {!reward.is_available && (
                  <div className="mt-2 text-center text-red-500 text-sm font-semibold">
                    Out of Stock
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {rewards.length === 0 && (
          <div className="text-center text-white text-xl">
            No rewards available at the moment.
          </div>
        )}
      </div>
    </div>
  );
}

export default RewardsPage;