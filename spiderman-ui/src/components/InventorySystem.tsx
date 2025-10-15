import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Shirt, Zap, TrendingUp, Lock, Check } from 'lucide-react';

interface Suit {
  id: number;
  name: string;
  rarity: 'common' | 'rare' | 'legendary';
  unlocked: boolean;
  abilities: string[];
  stats: {
    defense: number;
    agility: number;
    stealth: number;
  };
}

interface Gadget {
  id: number;
  name: string;
  level: number;
  maxLevel: number;
  description: string;
  unlocked: boolean;
}

interface Skill {
  id: number;
  name: string;
  category: string;
  unlocked: boolean;
  cost: number;
  description: string;
}

const InventorySystem = () => {
  const [selectedSuit, setSelectedSuit] = useState(1);

  const suits: Suit[] = [
    {
      id: 1,
      name: 'Classic Suit',
      rarity: 'common',
      unlocked: true,
      abilities: ['Web Strike', 'Spider Sense'],
      stats: { defense: 60, agility: 70, stealth: 50 },
    },
    {
      id: 2,
      name: 'Advanced Suit',
      rarity: 'rare',
      unlocked: true,
      abilities: ['Battle Focus', 'Resupply'],
      stats: { defense: 75, agility: 80, stealth: 65 },
    },
    {
      id: 3,
      name: 'Stealth Suit',
      rarity: 'rare',
      unlocked: true,
      abilities: ['Camouflage', 'Silent Takedown'],
      stats: { defense: 55, agility: 85, stealth: 95 },
    },
    {
      id: 4,
      name: 'Iron Spider',
      rarity: 'legendary',
      unlocked: false,
      abilities: ['Spider Arms', 'Iron Shield', 'Precision Strike'],
      stats: { defense: 95, agility: 75, stealth: 60 },
    },
  ];

  const gadgets: Gadget[] = [
    {
      id: 1,
      name: 'Web Shooter',
      level: 5,
      maxLevel: 10,
      description: 'Standard web-slinging device with improved capacity',
      unlocked: true,
    },
    {
      id: 2,
      name: 'Impact Web',
      level: 3,
      maxLevel: 5,
      description: 'Explosive web that pins enemies to surfaces',
      unlocked: true,
    },
    {
      id: 3,
      name: 'Spider Drone',
      level: 2,
      maxLevel: 5,
      description: 'Autonomous drone for reconnaissance and combat',
      unlocked: true,
    },
    {
      id: 4,
      name: 'Electric Web',
      level: 0,
      maxLevel: 5,
      description: 'Electrified webbing that stuns enemies',
      unlocked: false,
    },
  ];

  const skills: Skill[] = [
    { id: 1, name: 'Perfect Dodge', category: 'combat', unlocked: true, cost: 1, description: 'Slow time during perfect dodge' },
    { id: 2, name: 'Web Throw', category: 'combat', unlocked: true, cost: 1, description: 'Throw enemies with webs' },
    { id: 3, name: 'Air Combo', category: 'combat', unlocked: false, cost: 2, description: 'Extended aerial combos' },
    { id: 4, name: 'Wall Takedown', category: 'stealth', unlocked: true, cost: 1, description: 'Silent takedowns from walls' },
    { id: 5, name: 'Point Launch Boost', category: 'traversal', unlocked: false, cost: 2, description: 'Increased point launch speed' },
    { id: 6, name: 'Web Zip', category: 'traversal', unlocked: true, cost: 1, description: 'Quickly zip to points' },
  ];

  const getRarityColor = (rarity: string) => {
    switch(rarity) {
      case 'legendary': return 'from-yellow-600 to-orange-600';
      case 'rare': return 'from-blue-600 to-purple-600';
      default: return 'from-slate-600 to-slate-700';
    }
  };

  return (
    <div className="space-y-6">
      <Tabs defaultValue="suits" className="w-full">
        <TabsList className="grid w-full grid-cols-3 bg-slate-900/50 border border-red-900/30">
          <TabsTrigger value="suits" className="data-[state=active]:bg-red-600">
            <Shirt className="w-4 h-4 mr-2" />
            Suits
          </TabsTrigger>
          <TabsTrigger value="gadgets" className="data-[state=active]:bg-red-600">
            <Zap className="w-4 h-4 mr-2" />
            Gadgets
          </TabsTrigger>
          <TabsTrigger value="skills" className="data-[state=active]:bg-red-600">
            <TrendingUp className="w-4 h-4 mr-2" />
            Skills
          </TabsTrigger>
        </TabsList>

        <TabsContent value="suits" className="mt-6">
          <div className="grid grid-cols-4 gap-4">
            {suits.map((suit) => (
              <Card
                key={suit.id}
                onClick={() => suit.unlocked && setSelectedSuit(suit.id)}
                className={`relative cursor-pointer transition-all ${
                  selectedSuit === suit.id
                    ? 'border-2 border-red-500 shadow-lg shadow-red-500/50'
                    : 'border border-slate-700 hover:border-slate-500'
                } ${!suit.unlocked ? 'opacity-50' : ''} bg-gradient-to-br ${getRarityColor(suit.rarity)} p-4`}
              >
                {!suit.unlocked && (
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center rounded-lg backdrop-blur-sm">
                    <Lock className="w-8 h-8 text-slate-400" />
                  </div>
                )}
                <div className="aspect-square bg-black/30 rounded-lg mb-3 flex items-center justify-center">
                  <Shirt className="w-16 h-16 text-white/80" />
                </div>
                <h3 className="font-semibold text-white text-sm mb-1">{suit.name}</h3>
                <Badge className={`bg-gradient-to-r ${getRarityColor(suit.rarity)} text-white text-xs`}>
                  {suit.rarity.toUpperCase()}
                </Badge>
              </Card>
            ))}
          </div>

          {selectedSuit && (
            <Card className="mt-6 bg-slate-900/50 border-red-900/30 p-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h3 className="text-2xl font-bold text-red-400 mb-4">
                    {suits.find(s => s.id === selectedSuit)?.name}
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-slate-400">Defense</span>
                        <span className="text-red-400">{suits.find(s => s.id === selectedSuit)?.stats.defense}</span>
                      </div>
                      <Progress value={suits.find(s => s.id === selectedSuit)?.stats.defense} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-slate-400">Agility</span>
                        <span className="text-blue-400">{suits.find(s => s.id === selectedSuit)?.stats.agility}</span>
                      </div>
                      <Progress value={suits.find(s => s.id === selectedSuit)?.stats.agility} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-slate-400">Stealth</span>
                        <span className="text-purple-400">{suits.find(s => s.id === selectedSuit)?.stats.stealth}</span>
                      </div>
                      <Progress value={suits.find(s => s.id === selectedSuit)?.stats.stealth} className="h-2" />
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-slate-300 mb-3">Suit Abilities</h4>
                  <div className="space-y-2">
                    {suits.find(s => s.id === selectedSuit)?.abilities.map((ability, idx) => (
                      <div key={idx} className="flex items-center gap-2 bg-black/30 p-2 rounded">
                        <Zap className="w-4 h-4 text-yellow-500" />
                        <span className="text-slate-300 text-sm">{ability}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="gadgets" className="mt-6">
          <div className="grid grid-cols-2 gap-4">
            {gadgets.map((gadget) => (
              <Card
                key={gadget.id}
                className={`p-4 ${
                  gadget.unlocked
                    ? 'bg-slate-900/50 border-blue-900/30'
                    : 'bg-slate-900/30 border-slate-800 opacity-60'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    {gadget.unlocked ? (
                      <Zap className="w-5 h-5 text-blue-500" />
                    ) : (
                      <Lock className="w-5 h-5 text-slate-500" />
                    )}
                    <h3 className="font-semibold text-white">{gadget.name}</h3>
                  </div>
                  <Badge className={gadget.unlocked ? 'bg-blue-600' : 'bg-slate-700'}>
                    Lv. {gadget.level}/{gadget.maxLevel}
                  </Badge>
                </div>
                <p className="text-sm text-slate-400 mb-3">{gadget.description}</p>
                {gadget.unlocked && (
                  <div>
                    <Progress value={(gadget.level / gadget.maxLevel) * 100} className="h-2 mb-2" />
                    <button className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white rounded text-sm font-semibold transition-all">
                      Upgrade
                    </button>
                  </div>
                )}
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="skills" className="mt-6">
          <div className="space-y-6">
            {['combat', 'stealth', 'traversal'].map((category) => (
              <div key={category}>
                <h3 className="text-xl font-bold text-red-400 mb-4 capitalize">{category} Skills</h3>
                <div className="grid grid-cols-3 gap-4">
                  {skills
                    .filter((skill) => skill.category === category)
                    .map((skill) => (
                      <Card
                        key={skill.id}
                        className={`p-4 ${
                          skill.unlocked
                            ? 'bg-green-900/20 border-green-500/30'
                            : 'bg-slate-900/30 border-slate-700'
                        }`}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-semibold text-white text-sm">{skill.name}</h4>
                          {skill.unlocked ? (
                            <Check className="w-5 h-5 text-green-500" />
                          ) : (
                            <Badge className="bg-red-600 text-white text-xs">{skill.cost} SP</Badge>
                          )}
                        </div>
                        <p className="text-xs text-slate-400">{skill.description}</p>
                        {!skill.unlocked && (
                          <button className="w-full mt-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded text-xs font-semibold transition-all">
                            Unlock
                          </button>
                        )}
                      </Card>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default InventorySystem;
