import React from 'react';
import { Achievement } from '../types/game';
import { ArrowLeft, Lock } from 'lucide-react';

interface AchievementsScreenProps {
  achievements: Achievement[];
  onBack: () => void;
}

export const AchievementsScreen: React.FC<AchievementsScreenProps> = ({ achievements, onBack }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 p-8">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={onBack}
          className="mb-8 flex items-center gap-2 text-white hover:text-purple-400 transition-colors"
        >
          <ArrowLeft size={24} />
          <span className="text-xl font-semibold">Back</span>
        </button>

        <h1 className="text-5xl font-bold text-white mb-8">Achievements</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievements.map(achievement => (
            <div
              key={achievement.id}
              className={`bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 shadow-xl transition-all ${
                achievement.unlocked
                  ? 'border-2 border-yellow-500 shadow-yellow-500/20'
                  : 'border-2 border-gray-700 opacity-60'
              }`}
            >
              <div className="flex items-start gap-4">
                <div className="text-5xl">{achievement.unlocked ? achievement.icon : <Lock className="text-gray-600" size={48} />}</div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white mb-2">{achievement.title}</h3>
                  <p className="text-gray-400 mb-3">{achievement.description}</p>
                  
                  {!achievement.unlocked && achievement.target > 1 && (
                    <div className="mt-3">
                      <div className="flex justify-between text-sm text-gray-400 mb-1">
                        <span>Progress</span>
                        <span>{achievement.progress} / {achievement.target}</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all"
                          style={{ width: `${(achievement.progress / achievement.target) * 100}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
