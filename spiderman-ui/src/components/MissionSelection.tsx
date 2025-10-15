import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Target, Clock, Trophy, Star, Lock } from 'lucide-react';

interface Mission {
  id: number;
  title: string;
  description: string;
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'Extreme';
  estimatedTime: string;
  rewards: {
    xp: number;
    tokens: number;
    unlocks?: string;
  };
  unlocked: boolean;
  completed: boolean;
  featured?: boolean;
}

const MissionSelection = () => {
  const [selectedMission, setSelectedMission] = useState<number | null>(1);

  const missions: Mission[] = [
    {
      id: 1,
      title: 'The Sinister Six',
      description: 'Stop the villainous alliance from taking over the city. Face multiple enemies in epic boss battles.',
      difficulty: 'Extreme',
      estimatedTime: '45-60 min',
      rewards: { xp: 5000, tokens: 1000, unlocks: 'Iron Spider Suit' },
      unlocked: true,
      completed: false,
      featured: true,
    },
    {
      id: 2,
      title: 'Bank Heist',
      description: 'Criminals are robbing the central bank. Stop them before they escape with the money.',
      difficulty: 'Medium',
      estimatedTime: '15-20 min',
      rewards: { xp: 1500, tokens: 300 },
      unlocked: true,
      completed: true,
    },
    {
      id: 3,
      title: 'Rescue Operation',
      description: 'Hostages are trapped in a burning building. Save them all before time runs out.',
      difficulty: 'Hard',
      estimatedTime: '25-30 min',
      rewards: { xp: 2500, tokens: 500, unlocks: 'Fireproof Suit' },
      unlocked: true,
      completed: false,
    },
    {
      id: 4,
      title: 'Street Crimes',
      description: 'Clean up the neighborhood by stopping random crimes across the city.',
      difficulty: 'Easy',
      estimatedTime: '10-15 min',
      rewards: { xp: 800, tokens: 150 },
      unlocked: true,
      completed: false,
    },
    {
      id: 5,
      title: 'Kingpin Showdown',
      description: 'Infiltrate Kingpin\'s fortress and bring him to justice once and for all.',
      difficulty: 'Extreme',
      estimatedTime: '50-70 min',
      rewards: { xp: 6000, tokens: 1200, unlocks: 'Stealth Master Suit' },
      unlocked: false,
      completed: false,
    },
    {
      id: 6,
      title: 'Photo Safari',
      description: 'Take photos of landmarks around the city for the Daily Bugle.',
      difficulty: 'Easy',
      estimatedTime: '20-25 min',
      rewards: { xp: 1000, tokens: 200 },
      unlocked: true,
      completed: false,
    },
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch(difficulty) {
      case 'Easy': return 'bg-green-600';
      case 'Medium': return 'bg-yellow-600';
      case 'Hard': return 'bg-orange-600';
      case 'Extreme': return 'bg-red-600';
      default: return 'bg-slate-600';
    }
  };

  const selectedMissionData = missions.find(m => m.id === selectedMission);

  return (
    <div className="grid grid-cols-3 gap-6">
      <div className="col-span-2 space-y-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-red-400">Available Missions</h2>
          <div className="flex gap-2">
            <Badge className="bg-green-600">Easy</Badge>
            <Badge className="bg-yellow-600">Medium</Badge>
            <Badge className="bg-orange-600">Hard</Badge>
            <Badge className="bg-red-600">Extreme</Badge>
          </div>
        </div>

        <div className="space-y-3">
          {missions.map((mission) => (
            <Card
              key={mission.id}
              onClick={() => mission.unlocked && setSelectedMission(mission.id)}
              className={`relative cursor-pointer transition-all p-4 ${
                selectedMission === mission.id
                  ? 'border-2 border-red-500 shadow-lg shadow-red-500/30 bg-slate-900/70'
                  : 'border border-slate-700 hover:border-slate-500 bg-slate-900/50'
              } ${!mission.unlocked ? 'opacity-50' : ''} ${
                mission.featured ? 'bg-gradient-to-r from-red-900/30 to-blue-900/30' : ''
              }`}
            >
              {!mission.unlocked && (
                <div className="absolute top-4 right-4">
                  <Lock className="w-6 h-6 text-slate-500" />
                </div>
              )}
              
              {mission.featured && (
                <div className="absolute top-2 right-2">
                  <Badge className="bg-gradient-to-r from-yellow-600 to-orange-600">
                    <Star className="w-3 h-3 mr-1" />
                    FEATURED
                  </Badge>
                </div>
              )}

              {mission.completed && (
                <div className="absolute top-2 right-2">
                  <Badge className="bg-green-600">COMPLETED</Badge>
                </div>
              )}

              <div className="flex items-start gap-4">
                <div className="w-24 h-24 bg-gradient-to-br from-red-600 to-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Target className="w-12 h-12 text-white" />
                </div>
                
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-xl font-bold text-white">{mission.title}</h3>
                  </div>
                  
                  <p className="text-sm text-slate-400 mb-3">{mission.description}</p>
                  
                  <div className="flex items-center gap-4">
                    <Badge className={getDifficultyColor(mission.difficulty)}>
                      {mission.difficulty}
                    </Badge>
                    <div className="flex items-center gap-1 text-sm text-slate-400">
                      <Clock className="w-4 h-4" />
                      {mission.estimatedTime}
                    </div>
                    <div className="flex items-center gap-1 text-sm text-blue-400">
                      <Trophy className="w-4 h-4" />
                      {mission.rewards.xp} XP
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <div>
        {selectedMissionData && (
          <Card className="bg-slate-900/70 border-red-900/30 p-6 sticky top-4">
            <div className="mb-6">
              <div className="w-full h-48 bg-gradient-to-br from-red-600 to-blue-600 rounded-lg flex items-center justify-center mb-4">
                <Target className="w-24 h-24 text-white" />
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-2">{selectedMissionData.title}</h3>
              <Badge className={getDifficultyColor(selectedMissionData.difficulty)}>
                {selectedMissionData.difficulty}
              </Badge>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <h4 className="text-sm font-semibold text-slate-400 mb-2">DESCRIPTION</h4>
                <p className="text-sm text-slate-300">{selectedMissionData.description}</p>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-slate-400 mb-2">ESTIMATED TIME</h4>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-blue-400" />
                  <span className="text-white">{selectedMissionData.estimatedTime}</span>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-slate-400 mb-3">REWARDS</h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between bg-black/30 p-2 rounded">
                    <span className="text-sm text-slate-300">Experience Points</span>
                    <span className="text-blue-400 font-semibold">{selectedMissionData.rewards.xp} XP</span>
                  </div>
                  <div className="flex items-center justify-between bg-black/30 p-2 rounded">
                    <span className="text-sm text-slate-300">Hero Tokens</span>
                    <span className="text-yellow-400 font-semibold">{selectedMissionData.rewards.tokens}</span>
                  </div>
                  {selectedMissionData.rewards.unlocks && (
                    <div className="bg-gradient-to-r from-purple-900/30 to-pink-900/30 p-3 rounded border border-purple-500/30">
                      <div className="text-xs text-purple-400 mb-1">UNLOCK</div>
                      <div className="text-sm text-white font-semibold">{selectedMissionData.rewards.unlocks}</div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {selectedMissionData.unlocked ? (
              selectedMissionData.completed ? (
                <button className="w-full py-3 bg-green-600 text-white font-semibold rounded-lg cursor-not-allowed opacity-50">
                  COMPLETED
                </button>
              ) : (
                <button className="w-full py-3 bg-gradient-to-r from-red-600 to-blue-600 hover:from-red-700 hover:to-blue-700 text-white font-semibold rounded-lg transition-all">
                  START MISSION
                </button>
              )
            ) : (
              <button className="w-full py-3 bg-slate-700 text-slate-400 font-semibold rounded-lg cursor-not-allowed flex items-center justify-center gap-2">
                <Lock className="w-4 h-4" />
                LOCKED
              </button>
            )}
          </Card>
        )}
      </div>
    </div>
  );
};

export default MissionSelection;
