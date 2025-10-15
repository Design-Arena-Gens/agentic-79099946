import { useState } from 'react';
import GameHUD from './components/GameHUD';
import MissionSelection from './components/MissionSelection';
import InventorySystem from './components/InventorySystem';
import OptionsMenu from './components/OptionsMenu';
import TraversalDemo from './components/TraversalDemo';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

function App() {
  const [activeTab, setActiveTab] = useState('hud');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-red-950">
      <div className="container mx-auto p-4">
        <div className="mb-8 text-center">
          <h1 className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-red-500 to-blue-600 mb-2">
            SPIDER-MAN
          </h1>
          <p className="text-blue-300 text-sm">Open World Game UI/UX Demo</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-5 bg-slate-900/50 border border-red-900/30">
            <TabsTrigger 
              value="hud" 
              className="data-[state=active]:bg-red-600 data-[state=active]:text-white"
            >
              Game HUD
            </TabsTrigger>
            <TabsTrigger 
              value="traversal" 
              className="data-[state=active]:bg-red-600 data-[state=active]:text-white"
            >
              Traversal
            </TabsTrigger>
            <TabsTrigger 
              value="inventory" 
              className="data-[state=active]:bg-red-600 data-[state=active]:text-white"
            >
              Inventory
            </TabsTrigger>
            <TabsTrigger 
              value="missions" 
              className="data-[state=active]:bg-red-600 data-[state=active]:text-white"
            >
              Missions
            </TabsTrigger>
            <TabsTrigger 
              value="options" 
              className="data-[state=active]:bg-red-600 data-[state=active]:text-white"
            >
              Options
            </TabsTrigger>
          </TabsList>

          <TabsContent value="hud" className="mt-6">
            <GameHUD />
          </TabsContent>

          <TabsContent value="traversal" className="mt-6">
            <TraversalDemo />
          </TabsContent>

          <TabsContent value="inventory" className="mt-6">
            <InventorySystem />
          </TabsContent>

          <TabsContent value="missions" className="mt-6">
            <MissionSelection />
          </TabsContent>

          <TabsContent value="options" className="mt-6">
            <OptionsMenu />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

export default App;
