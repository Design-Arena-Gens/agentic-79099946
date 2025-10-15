import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Move, Target, Zap, TrendingUp } from 'lucide-react';

const TraversalDemo = () => {
  const [position, setPosition] = useState({ x: 50, y: 50 });
  const [velocity, setVelocity] = useState(0);
  const [isSwinging, setIsSwinging] = useState(false);
  const [webTarget, setWebTarget] = useState({ x: 75, y: 25 });
  const [momentum, setMomentum] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      if (isSwinging) {
        setVelocity((v) => Math.min(v + 5, 100));
        setMomentum((m) => Math.min(m + 2, 100));
      } else {
        setVelocity((v) => Math.max(v - 3, 0));
        setMomentum((m) => Math.max(m - 5, 0));
      }
    }, 100);

    return () => clearInterval(interval);
  }, [isSwinging]);

  const handleSwing = () => {
    setIsSwinging(!isSwinging);
    setWebTarget({
      x: Math.random() * 80 + 10,
      y: Math.random() * 40 + 10,
    });
  };

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-br from-slate-900 to-blue-900/50 border-blue-500/30 p-6">
        <h2 className="text-2xl font-bold text-blue-400 mb-4 flex items-center gap-2">
          <Move className="w-6 h-6" />
          Fluid Traversal System
        </h2>
        <p className="text-slate-300 mb-6">
          Experience intuitive web-swinging mechanics with visual cues and dynamic speed indicators.
        </p>

        <div className="relative h-96 bg-gradient-to-b from-sky-800/20 to-slate-900/40 rounded-lg border border-blue-500/20 overflow-hidden">
          {isSwinging && (
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
              <line
                x1={`${position.x}%`}
                y1={`${position.y}%`}
                x2={`${webTarget.x}%`}
                y2={`${webTarget.y}%`}
                stroke="rgba(59, 130, 246, 0.8)"
                strokeWidth="2"
                strokeDasharray="5,5"
              >
                <animate
                  attributeName="stroke-dashoffset"
                  from="0"
                  to="10"
                  dur="0.5s"
                  repeatCount="indefinite"
                />
              </line>
            </svg>
          )}

          <div
            className="absolute w-4 h-4 bg-red-600 rounded-full shadow-lg shadow-red-500/50 transition-all duration-300"
            style={{
              left: `${position.x}%`,
              top: `${position.y}%`,
              transform: 'translate(-50%, -50%)',
            }}
          >
            <div className="absolute inset-0 bg-red-600 rounded-full animate-ping opacity-75" />
          </div>

          {isSwinging && (
            <div
              className="absolute w-3 h-3 bg-blue-400 rounded-full"
              style={{
                left: `${webTarget.x}%`,
                top: `${webTarget.y}%`,
                transform: 'translate(-50%, -50%)',
              }}
            >
              <Target className="w-6 h-6 text-blue-400 -ml-1.5 -mt-1.5" />
            </div>
          )}

          <div className="absolute bottom-4 left-4 right-4 flex gap-4">
            <Card className="flex-1 bg-black/60 border-cyan-500/50 p-3 backdrop-blur-sm">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-4 h-4 text-cyan-400" />
                <span className="text-xs text-cyan-400 font-semibold">VELOCITY</span>
              </div>
              <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-300"
                  style={{ width: `${velocity}%` }}
                />
              </div>
              <div className="text-right text-xl font-bold text-cyan-400 mt-1">{velocity}</div>
            </Card>

            <Card className="flex-1 bg-black/60 border-purple-500/50 p-3 backdrop-blur-sm">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-4 h-4 text-purple-400" />
                <span className="text-xs text-purple-400 font-semibold">MOMENTUM</span>
              </div>
              <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-300"
                  style={{ width: `${momentum}%` }}
                />
              </div>
              <div className="text-right text-xl font-bold text-purple-400 mt-1">{momentum}</div>
            </Card>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4">
          <button
            onClick={handleSwing}
            className={`py-3 px-6 rounded-lg font-semibold transition-all ${
              isSwinging
                ? 'bg-red-600 hover:bg-red-700 text-white'
                : 'bg-blue-600 hover:bg-blue-700 text-white'
            }`}
          >
            {isSwinging ? 'Release Web' : 'Web-Swing'}
          </button>
          <button
            onClick={() => setPosition({ x: Math.random() * 80 + 10, y: Math.random() * 80 + 10 })}
            className="py-3 px-6 rounded-lg font-semibold bg-slate-700 hover:bg-slate-600 text-white transition-all"
          >
            Wall Run
          </button>
        </div>
      </Card>

      <div className="grid grid-cols-3 gap-4">
        <Card className="bg-black/40 border-blue-500/30 p-4">
          <Badge className="bg-blue-600 text-white mb-3">CONTROLS</Badge>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-slate-300">
              <span>Web-Swing</span>
              <kbd className="px-2 py-1 bg-slate-800 rounded text-white text-xs">SPACE</kbd>
            </div>
            <div className="flex justify-between text-slate-300">
              <span>Jump</span>
              <kbd className="px-2 py-1 bg-slate-800 rounded text-white text-xs">X</kbd>
            </div>
            <div className="flex justify-between text-slate-300">
              <span>Sprint</span>
              <kbd className="px-2 py-1 bg-slate-800 rounded text-white text-xs">SHIFT</kbd>
            </div>
          </div>
        </Card>

        <Card className="bg-black/40 border-red-500/30 p-4">
          <Badge className="bg-red-600 text-white mb-3">ABILITIES</Badge>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-slate-300">
              <span>Web Strike</span>
              <kbd className="px-2 py-1 bg-slate-800 rounded text-white text-xs">E</kbd>
            </div>
            <div className="flex justify-between text-slate-300">
              <span>Zip to Point</span>
              <kbd className="px-2 py-1 bg-slate-800 rounded text-white text-xs">Q</kbd>
            </div>
            <div className="flex justify-between text-slate-300">
              <span>Point Launch</span>
              <kbd className="px-2 py-1 bg-slate-800 rounded text-white text-xs">R</kbd>
            </div>
          </div>
        </Card>

        <Card className="bg-black/40 border-green-500/30 p-4">
          <Badge className="bg-green-600 text-white mb-3">TIPS</Badge>
          <ul className="space-y-1 text-xs text-slate-300">
            <li>• Build momentum for speed</li>
            <li>• Higher swings = more distance</li>
            <li>• Chain moves for combos</li>
            <li>• Use environment wisely</li>
          </ul>
        </Card>
      </div>
    </div>
  );
};

export default TraversalDemo;
