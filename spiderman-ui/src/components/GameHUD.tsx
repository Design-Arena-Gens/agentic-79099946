import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Target, AlertTriangle, Zap, Wind, Activity } from 'lucide-react';

interface Crime {
  id: number;
  type: string;
  distance: number;
  urgency: 'low' | 'medium' | 'high';
}

const GameHUD = () => {
  const [health] = useState(87);
  const [webFluid] = useState(65);
  const [speed, setSpeed] = useState(0);
  const [altitude, setAltitude] = useState(0);
  const [combo] = useState(0);
  
  const [crimes] = useState<Crime[]>([
    { id: 1, type: 'Armed Robbery', distance: 240, urgency: 'high' },
    { id: 2, type: 'Car Theft', distance: 580, urgency: 'medium' },
    { id: 3, type: 'Mugging', distance: 820, urgency: 'low' },
  ]);

  const [mission] = useState({
    title: 'Stop the Sinister Six',
    objectives: [
      { text: 'Locate Electro\'s hideout', completed: true },
      { text: 'Disable the power grid', completed: true },
      { text: 'Defeat Electro', completed: false },
      { text: 'Save the hostages', completed: false },
    ],
    progress: 50,
  });

  useEffect(() => {
    const speedInterval = setInterval(() => {
      setSpeed(Math.floor(Math.random() * 120));
      setAltitude(Math.floor(Math.random() * 300));
    }, 2000);

    return () => clearInterval(speedInterval);
  }, []);

  const getUrgencyColor = (urgency: string) => {
    switch(urgency) {
      case 'high': return 'bg-red-600';
      case 'medium': return 'bg-yellow-600';
      case 'low': return 'bg-blue-600';
      default: return 'bg-gray-600';
    }
  };

  return (
    <div className="relative w-full h-screen bg-gradient-to-b from-sky-900/20 to-slate-900/20 rounded-lg overflow-hidden">
      <div className="absolute top-4 left-4 space-y-3 max-w-sm">
        <Card className="bg-black/60 border-red-900/50 p-4 backdrop-blur-sm">
          <div className="flex items-center gap-2 mb-3">
            <Activity className="text-red-500 w-5 h-5" />
            <span className="text-red-400 font-semibold text-sm">VITALS</span>
          </div>
          <div className="space-y-2">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-red-300">Health</span>
                <span className="text-red-300">{health}%</span>
              </div>
              <Progress value={health} className="h-2 bg-slate-800" />
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-blue-300">Web Fluid</span>
                <span className="text-blue-300">{webFluid}%</span>
              </div>
              <Progress value={webFluid} className="h-2 bg-slate-800" />
            </div>
          </div>
        </Card>

        <Card className="bg-black/60 border-blue-900/50 p-4 backdrop-blur-sm">
          <div className="flex items-center gap-2 mb-3">
            <Target className="text-blue-500 w-5 h-5" />
            <span className="text-blue-400 font-semibold text-sm">MISSION: {mission.title.toUpperCase()}</span>
          </div>
          <div className="space-y-2">
            {mission.objectives.map((obj, idx) => (
              <div key={idx} className="flex items-center gap-2 text-xs">
                <div className={`w-3 h-3 rounded-full ${obj.completed ? 'bg-green-500' : 'bg-slate-600'}`} />
                <span className={obj.completed ? 'text-green-400 line-through' : 'text-slate-300'}>
                  {obj.text}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-3">
            <Progress value={mission.progress} className="h-1 bg-slate-800" />
          </div>
        </Card>

        <Card className="bg-black/60 border-yellow-900/50 p-4 backdrop-blur-sm">
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="text-yellow-500 w-5 h-5" />
            <span className="text-yellow-400 font-semibold text-sm">NEARBY CRIMES</span>
          </div>
          <div className="space-y-2">
            {crimes.map((crime) => (
              <div key={crime.id} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <Badge className={`${getUrgencyColor(crime.urgency)} text-white text-xs px-2 py-0`}>
                    {crime.urgency.toUpperCase()}
                  </Badge>
                  <span className="text-slate-300">{crime.type}</span>
                </div>
                <span className="text-slate-400">{crime.distance}m</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="absolute top-4 right-4 space-y-3 max-w-xs">
        <Card className="bg-black/60 border-cyan-900/50 p-4 backdrop-blur-sm">
          <div className="flex items-center gap-2 mb-3">
            <Wind className="text-cyan-500 w-5 h-5" />
            <span className="text-cyan-400 font-semibold text-sm">WEB-SWINGING</span>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="text-2xl font-bold text-cyan-400">{speed}</div>
              <div className="text-xs text-cyan-300">MPH</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-cyan-400">{altitude}</div>
              <div className="text-xs text-cyan-300">FEET</div>
            </div>
          </div>
        </Card>

        {combo > 0 && (
          <Card className="bg-gradient-to-br from-red-600/80 to-blue-600/80 border-white/50 p-4 backdrop-blur-sm">
            <div className="flex items-center gap-2">
              <Zap className="text-white w-6 h-6" />
              <div>
                <div className="text-3xl font-bold text-white">{combo}x</div>
                <div className="text-xs text-white/80">COMBO</div>
              </div>
            </div>
          </Card>
        )}
      </div>

      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
        <Card className="bg-black/60 border-slate-700/50 px-6 py-2 backdrop-blur-sm">
          <div className="text-center text-xs text-slate-400">
            Press <kbd className="px-2 py-1 bg-slate-800 rounded text-white mx-1">SPACE</kbd> to web-swing
          </div>
        </Card>
      </div>

      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-2 h-2 bg-white rounded-full opacity-50" />
      </div>
    </div>
  );
};

export default GameHUD;
