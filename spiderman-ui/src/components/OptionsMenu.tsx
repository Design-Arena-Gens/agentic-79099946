import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Settings, Volume2, Monitor, Gamepad2, Eye } from 'lucide-react';
import { Label } from '@/components/ui/label';

const OptionsMenu = () => {
  const [masterVolume, setMasterVolume] = useState([75]);
  const [musicVolume, setMusicVolume] = useState([60]);
  const [sfxVolume, setSfxVolume] = useState([80]);
  const [brightness, setBrightness] = useState([50]);
  const [mouseSensitivity, setMouseSensitivity] = useState([50]);

  const [settings, setSettings] = useState({
    vsync: true,
    motionBlur: false,
    hdr: true,
    subtitles: true,
    colorblindMode: 'none',
    difficulty: 'normal',
    language: 'english',
    resolution: '1920x1080',
    qualityPreset: 'high',
    screenMode: 'fullscreen',
  });

  const updateSetting = (key: string, value: any) => {
    setSettings({ ...settings, [key]: value });
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-red-400 flex items-center gap-3">
          <Settings className="w-8 h-8" />
          Game Settings
        </h2>
        <p className="text-slate-400 mt-2">Customize your Spider-Man experience</p>
      </div>

      <Tabs defaultValue="graphics" className="w-full">
        <TabsList className="grid w-full grid-cols-5 bg-slate-900/50 border border-red-900/30">
          <TabsTrigger value="graphics" className="data-[state=active]:bg-red-600">
            <Monitor className="w-4 h-4 mr-2" />
            Graphics
          </TabsTrigger>
          <TabsTrigger value="audio" className="data-[state=active]:bg-red-600">
            <Volume2 className="w-4 h-4 mr-2" />
            Audio
          </TabsTrigger>
          <TabsTrigger value="controls" className="data-[state=active]:bg-red-600">
            <Gamepad2 className="w-4 h-4 mr-2" />
            Controls
          </TabsTrigger>
          <TabsTrigger value="accessibility" className="data-[state=active]:bg-red-600">
            <Eye className="w-4 h-4 mr-2" />
            Accessibility
          </TabsTrigger>
          <TabsTrigger value="gameplay" className="data-[state=active]:bg-red-600">
            <Settings className="w-4 h-4 mr-2" />
            Gameplay
          </TabsTrigger>
        </TabsList>

        <TabsContent value="graphics" className="mt-6">
          <Card className="bg-slate-900/50 border-blue-900/30 p-6">
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-slate-300">Resolution</Label>
                  <Select value={settings.resolution} onValueChange={(v) => updateSetting('resolution', v)}>
                    <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1920x1080">1920 x 1080 (Full HD)</SelectItem>
                      <SelectItem value="2560x1440">2560 x 1440 (2K)</SelectItem>
                      <SelectItem value="3840x2160">3840 x 2160 (4K)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="text-slate-300">Screen Mode</Label>
                  <Select value={settings.screenMode} onValueChange={(v) => updateSetting('screenMode', v)}>
                    <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="fullscreen">Fullscreen</SelectItem>
                      <SelectItem value="windowed">Windowed</SelectItem>
                      <SelectItem value="borderless">Borderless Window</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="text-slate-300">Quality Preset</Label>
                  <Select value={settings.qualityPreset} onValueChange={(v) => updateSetting('qualityPreset', v)}>
                    <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="ultra">Ultra</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-slate-300">Brightness</Label>
                  <Slider
                    value={brightness}
                    onValueChange={setBrightness}
                    max={100}
                    step={1}
                    className="w-full"
                  />
                  <div className="text-sm text-slate-400 text-right">{brightness[0]}%</div>
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t border-slate-700">
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-slate-300">V-Sync</Label>
                    <p className="text-xs text-slate-500">Synchronize frame rate with monitor</p>
                  </div>
                  <Switch
                    checked={settings.vsync}
                    onCheckedChange={(v) => updateSetting('vsync', v)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-slate-300">Motion Blur</Label>
                    <p className="text-xs text-slate-500">Add blur effect during fast movement</p>
                  </div>
                  <Switch
                    checked={settings.motionBlur}
                    onCheckedChange={(v) => updateSetting('motionBlur', v)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-slate-300">HDR</Label>
                    <p className="text-xs text-slate-500">High dynamic range lighting</p>
                  </div>
                  <Switch
                    checked={settings.hdr}
                    onCheckedChange={(v) => updateSetting('hdr', v)}
                  />
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="audio" className="mt-6">
          <Card className="bg-slate-900/50 border-blue-900/30 p-6">
            <div className="space-y-6">
              <div className="space-y-2">
                <Label className="text-slate-300">Master Volume</Label>
                <Slider
                  value={masterVolume}
                  onValueChange={setMasterVolume}
                  max={100}
                  step={1}
                  className="w-full"
                />
                <div className="text-sm text-slate-400 text-right">{masterVolume[0]}%</div>
              </div>

              <div className="space-y-2">
                <Label className="text-slate-300">Music Volume</Label>
                <Slider
                  value={musicVolume}
                  onValueChange={setMusicVolume}
                  max={100}
                  step={1}
                  className="w-full"
                />
                <div className="text-sm text-slate-400 text-right">{musicVolume[0]}%</div>
              </div>

              <div className="space-y-2">
                <Label className="text-slate-300">Sound Effects Volume</Label>
                <Slider
                  value={sfxVolume}
                  onValueChange={setSfxVolume}
                  max={100}
                  step={1}
                  className="w-full"
                />
                <div className="text-sm text-slate-400 text-right">{sfxVolume[0]}%</div>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="controls" className="mt-6">
          <Card className="bg-slate-900/50 border-blue-900/30 p-6">
            <div className="space-y-6">
              <div className="space-y-2">
                <Label className="text-slate-300">Mouse Sensitivity</Label>
                <Slider
                  value={mouseSensitivity}
                  onValueChange={setMouseSensitivity}
                  max={100}
                  step={1}
                  className="w-full"
                />
                <div className="text-sm text-slate-400 text-right">{mouseSensitivity[0]}%</div>
              </div>

              <div className="pt-4 border-t border-slate-700">
                <h3 className="text-lg font-semibold text-slate-300 mb-4">Key Bindings</h3>
                <div className="space-y-3">
                  {[
                    { action: 'Web-Swing', key: 'SPACE' },
                    { action: 'Jump', key: 'X' },
                    { action: 'Sprint', key: 'SHIFT' },
                    { action: 'Web Strike', key: 'E' },
                    { action: 'Dodge', key: 'ALT' },
                    { action: 'Gadget Wheel', key: 'TAB' },
                  ].map((binding) => (
                    <div key={binding.action} className="flex items-center justify-between bg-black/30 p-3 rounded">
                      <span className="text-slate-300">{binding.action}</span>
                      <kbd className="px-4 py-2 bg-slate-800 rounded text-white font-mono text-sm border border-slate-600">
                        {binding.key}
                      </kbd>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="accessibility" className="mt-6">
          <Card className="bg-slate-900/50 border-green-900/30 p-6">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-slate-300">Subtitles</Label>
                  <p className="text-xs text-slate-500">Display dialogue subtitles</p>
                </div>
                <Switch
                  checked={settings.subtitles}
                  onCheckedChange={(v) => updateSetting('subtitles', v)}
                />
              </div>

              <div className="space-y-2">
                <Label className="text-slate-300">Colorblind Mode</Label>
                <Select value={settings.colorblindMode} onValueChange={(v) => updateSetting('colorblindMode', v)}>
                  <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">None</SelectItem>
                    <SelectItem value="protanopia">Protanopia (Red-Blind)</SelectItem>
                    <SelectItem value="deuteranopia">Deuteranopia (Green-Blind)</SelectItem>
                    <SelectItem value="tritanopia">Tritanopia (Blue-Blind)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="pt-4 border-t border-slate-700 space-y-4">
                <h3 className="text-lg font-semibold text-slate-300">Additional Options</h3>
                
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-slate-300">QTE Auto-Complete</Label>
                    <p className="text-xs text-slate-500">Automatically complete quick-time events</p>
                  </div>
                  <Switch />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-slate-300">Camera Shake</Label>
                    <p className="text-xs text-slate-500">Reduce camera movement during action</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-slate-300">High Contrast UI</Label>
                    <p className="text-xs text-slate-500">Increase UI element contrast</p>
                  </div>
                  <Switch />
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="gameplay" className="mt-6">
          <Card className="bg-slate-900/50 border-blue-900/30 p-6">
            <div className="space-y-6">
              <div className="space-y-2">
                <Label className="text-slate-300">Difficulty</Label>
                <Select value={settings.difficulty} onValueChange={(v) => updateSetting('difficulty', v)}>
                  <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="easy">Friendly Neighborhood</SelectItem>
                    <SelectItem value="normal">Amazing</SelectItem>
                    <SelectItem value="hard">Superior</SelectItem>
                    <SelectItem value="ultimate">Ultimate</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-slate-300">Language</Label>
                <Select value={settings.language} onValueChange={(v) => updateSetting('language', v)}>
                  <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="english">English</SelectItem>
                    <SelectItem value="spanish">Spanish</SelectItem>
                    <SelectItem value="french">French</SelectItem>
                    <SelectItem value="german">German</SelectItem>
                    <SelectItem value="japanese">Japanese</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="pt-4 border-t border-slate-700 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-slate-300">Auto-Save</Label>
                    <p className="text-xs text-slate-500">Automatically save progress</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-slate-300">Tutorial Hints</Label>
                    <p className="text-xs text-slate-500">Show gameplay tips and tutorials</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-slate-300">Damage Numbers</Label>
                    <p className="text-xs text-slate-500">Display damage values during combat</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="mt-6 flex gap-4">
        <button className="flex-1 py-3 bg-gradient-to-r from-red-600 to-blue-600 hover:from-red-700 hover:to-blue-700 text-white font-semibold rounded-lg transition-all">
          Apply Changes
        </button>
        <button className="px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white font-semibold rounded-lg transition-all">
          Reset to Default
        </button>
      </div>
    </div>
  );
};

export default OptionsMenu;
