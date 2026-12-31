import { useState } from 'react';
import { Theme } from '../App';

interface Props { theme: Theme; onClose: () => void; onCopy: (t:string,l:string)=>void; onImport?: (gus:string,game:string)=>void; }

interface Template {
  id: string; name: string; emoji: string; category: string; tags: string[];
  description: string; difficulty: string; playerCount: string;
  gus: string; game: string;
}

const TEMPLATES: Template[] = [
  { id:'official-pvp', name:'Official PvP Rates', emoji:'⚔️', category:'PvP', tags:['official','pvp','vanilla'],
    difficulty:'Hard', playerCount:'Any',
    description:'Exact official ARK PvP server rates. Hardcore vanilla experience exactly matching official servers.',
    gus:`[ServerSettings]
DifficultyOffset=1.0
OverrideOfficialDifficulty=5.0
XPMultiplier=1.0
TamingSpeedMultiplier=1.0
HarvestAmountMultiplier=1.0
HarvestHealthMultiplier=1.0
PlayerDamageMultiplier=1.0
PlayerResistanceMultiplier=1.0
PlayerCharacterWaterDrainMultiplier=1.0
PlayerCharacterFoodDrainMultiplier=1.0
PlayerCharacterStaminaDrainMultiplier=1.0
PlayerCharacterHealthRecoveryMultiplier=1.0
DinoCharacterFoodDrainMultiplier=1.0
DinoCharacterHealthRecoveryMultiplier=1.0
DinoCountMultiplier=1.0
MaxTamedDinos=5500
AllowFlyerCarryPvE=False
PreventOfflinePvP=False
bIncreasePvPRespawnInterval=False
ServerPVE=False
ServerHardcore=False
ServerCrosshair=True
ShowMapPlayerLocation=True
AllowHitMarkers=True
ShowFloatingDamageText=False`,
    game:`[/Script/ShooterGame.ShooterGameMode]
bUseSingleplayerSettings=False
MaxDifficulty=True
bAllowSpeedLeveling=False
bAllowFlyerSpeedLeveling=False
BabyMatureSpeedMultiplier=1.0
EggHatchSpeedMultiplier=1.0
MatingIntervalMultiplier=1.0
BabyCuddleIntervalMultiplier=1.0
BabyImprintAmountMultiplier=1.0` },

  { id:'boosted-pve', name:'Boosted PvE Community', emoji:'🌱', category:'PvE', tags:['pve','boosted','community'],
    difficulty:'Easy', playerCount:'10-50',
    description:'Well-balanced boosted PvE perfect for community servers. 5× taming, 3× rates, fast breeding, QoL improvements.',
    gus:`[ServerSettings]
DifficultyOffset=1.0
OverrideOfficialDifficulty=5.0
XPMultiplier=3.0
TamingSpeedMultiplier=5.0
HarvestAmountMultiplier=3.0
HarvestHealthMultiplier=1.0
ResourcesRespawnPeriodMultiplier=0.5
ItemStackSizeMultiplier=5
MaxTamedDinos=6000
ServerPVE=True
AllowAnyoneBabyImprintCuddle=True
DisableStructureDecayPvE=True
DisableDinoDecayPvE=True
AllowCaveBuildingPvE=True
AllowFlyerCarryPvE=True
bPvEAllowTribeWar=True
ShowFloatingDamageText=True
ShowMapPlayerLocation=True
AllowCrateSpawnsOnTopOfStructures=True
AutoSavePeriodMinutes=15`,
    game:`[/Script/ShooterGame.ShooterGameMode]
bUseSingleplayerSettings=False
MaxDifficulty=True
BabyMatureSpeedMultiplier=20.0
EggHatchSpeedMultiplier=10.0
MatingIntervalMultiplier=0.1
BabyCuddleIntervalMultiplier=0.025
BabyImprintAmountMultiplier=2.0
BabyFoodConsumptionSpeedMultiplier=0.25
GlobalSpoilingTimeMultiplier=3.0
GlobalItemDecompositionTimeMultiplier=2.0
bAllowUnlimitedRespecs=True
bUseCorpseLocator=True` },

  { id:'smalltribe-pvp', name:'Small Tribe PvP (6-man)', emoji:'⚔️', category:'PvP', tags:['pvp','small tribe','competitive'],
    difficulty:'Hard', playerCount:'Any',
    description:'Popular small tribe PvP format. 6-man cap, ORP, 5× taming, 3× harvest, balanced for competitive play.',
    gus:`[ServerSettings]
DifficultyOffset=1.0
OverrideOfficialDifficulty=5.0
XPMultiplier=2.0
TamingSpeedMultiplier=5.0
HarvestAmountMultiplier=3.0
ItemStackSizeMultiplier=2
MaxTamedDinos=3000
ServerPVE=False
MaxNumberOfPlayersInTribe=6
PreventTribeAlliances=True
PreventOfflinePvP=True
PreventOfflinePvPInterval=600
PvPStructureDecay=True
PvPDinoDecay=True
bIncreasePvPRespawnInterval=True
AllowHideDamageSourceFromLogs=False
TribeLogDestroyedEnemyStructures=True
ForceAllStructureLocking=True
ServerCrosshair=True`,
    game:`[/Script/ShooterGame.ShooterGameMode]
MaxDifficulty=True
BabyMatureSpeedMultiplier=36.0
EggHatchSpeedMultiplier=20.0
MatingIntervalMultiplier=0.1
BabyCuddleIntervalMultiplier=0.015
BabyImprintAmountMultiplier=4.0
bHardLimitTurretsInRange=True
bPassiveDefensesDamageRiderlessDinos=True
bAllowSpeedLeveling=False
bAllowFlyerSpeedLeveling=False` },

  { id:'solo-sp', name:'Solo Singleplayer Optimized', emoji:'🧍', category:'Singleplayer', tags:['solo','singleplayer','relaxed'],
    difficulty:'Easy', playerCount:'1',
    description:'Perfect solo offline play. Very fast rates, unlimited respecs, all QoL features enabled.',
    gus:`[ServerSettings]
DifficultyOffset=1.0
OverrideOfficialDifficulty=6.0
XPMultiplier=3.0
TamingSpeedMultiplier=10.0
HarvestAmountMultiplier=4.0
HarvestHealthMultiplier=1.0
ResourcesRespawnPeriodMultiplier=0.25
ItemStackSizeMultiplier=10
MaxTamedDinos=5000
ServerPVE=True
AllowAnyoneBabyImprintCuddle=True
DisableStructureDecayPvE=True
AllowFlyerCarryPvE=True
ShowFloatingDamageText=True
ShowMapPlayerLocation=True
AllowCrateSpawnsOnTopOfStructures=True
AllowCaveBuildingPvE=True
bForceAllStructureLocking=False`,
    game:`[/Script/ShooterGame.ShooterGameMode]
bUseSingleplayerSettings=False
MaxDifficulty=True
BabyMatureSpeedMultiplier=50.0
EggHatchSpeedMultiplier=50.0
MatingIntervalMultiplier=0.001
BabyCuddleIntervalMultiplier=0.01
BabyImprintAmountMultiplier=10.0
BabyFoodConsumptionSpeedMultiplier=0.1
bAllowUnlimitedRespecs=True
bUseCorpseLocator=True
bAllowSpeedLeveling=True
bAllowFlyerSpeedLeveling=True
bAutoUnlockAllEngrams=True
GlobalSpoilingTimeMultiplier=5.0` },

  { id:'hardcore-survival', name:'Hardcore Survival', emoji:'💀', category:'Hardcore', tags:['hardcore','challenge','punishing'],
    difficulty:'Extreme', playerCount:'Any',
    description:'True survival. Permadeath, low rates, faster drain, disease enabled. For masochists only.',
    gus:`[ServerSettings]
DifficultyOffset=1.0
OverrideOfficialDifficulty=6.0
XPMultiplier=0.75
TamingSpeedMultiplier=0.5
HarvestAmountMultiplier=0.75
HarvestHealthMultiplier=2.0
PlayerCharacterFoodDrainMultiplier=1.5
PlayerCharacterWaterDrainMultiplier=1.5
PlayerCharacterStaminaDrainMultiplier=1.25
DinoCharacterFoodDrainMultiplier=1.5
MaxTamedDinos=2000
ServerHardcore=True
PreventDiseases=False
NonPermanentDiseases=False
ResourcesRespawnPeriodMultiplier=1.5`,
    game:`[/Script/ShooterGame.ShooterGameMode]
MaxDifficulty=True
BabyMatureSpeedMultiplier=0.5
EggHatchSpeedMultiplier=0.5
MatingIntervalMultiplier=2.0
BabyImprintAmountMultiplier=0.5
bAllowUnlimitedRespecs=False
GlobalSpoilingTimeMultiplier=0.5
GlobalItemDecompositionTimeMultiplier=0.5` },

  { id:'rp-server', name:'Roleplay Server', emoji:'🧙', category:'Roleplay', tags:['rp','roleplay','immersive'],
    difficulty:'Medium', playerCount:'10-30',
    description:'Immersive RP experience. Slower rates, proximity chat, realistic mechanics, no floating names.',
    gus:`[ServerSettings]
DifficultyOffset=1.0
OverrideOfficialDifficulty=5.0
XPMultiplier=1.0
TamingSpeedMultiplier=1.5
HarvestAmountMultiplier=1.0
MaxTamedDinos=1500
ServerPVE=True
ProximityChat=True
ServerForceNoHUD=True
GlobalVoiceChat=False
DayCycleSpeedScale=0.5
DayTimeSpeedScale=0.65
NightTimeSpeedScale=1.5
AllowAnyoneBabyImprintCuddle=True
DisableStructureDecayPvE=False
MaxNumberOfPlayersInTribe=10
TribeNameChangeCooldown=1440`,
    game:`[/Script/ShooterGame.ShooterGameMode]
MaxDifficulty=True
BabyMatureSpeedMultiplier=5.0
EggHatchSpeedMultiplier=5.0
MatingIntervalMultiplier=0.5
bAllowUnlimitedRespecs=True
bUseCorpseLocator=True
GlobalSpoilingTimeMultiplier=0.75
bPvEAllowTribeWar=True` },

  { id:'mega-server', name:'Mega Server (100+ players)', emoji:'🏰', category:'Large Server', tags:['mega','large','performance'],
    difficulty:'Any', playerCount:'100+',
    description:'Optimized for large player counts. Performance-tuned settings, balanced for massive servers.',
    gus:`[ServerSettings]
DifficultyOffset=1.0
OverrideOfficialDifficulty=5.0
XPMultiplier=2.0
TamingSpeedMultiplier=5.0
HarvestAmountMultiplier=2.0
MaxTamedDinos=8000
MaxPersonalTamedDinos=200
DinoCountMultiplier=0.6
AutoSavePeriodMinutes=25
NPCNetworkStasisRangeScalePlayerCountStart=30
NPCNetworkStasisRangeScalePlayerCountEnd=70
NPCNetworkStasisRangeScalePercentEnd=0.30
LimitNonPlayerDroppedItemsCount=800
LimitNonPlayerDroppedItemsRange=1500
UseOptimizedHarvestingHealth=True`,
    game:`[/Script/ShooterGame.ShooterGameMode]
MaxDifficulty=True
BabyMatureSpeedMultiplier=20.0
EggHatchSpeedMultiplier=15.0
MatingIntervalMultiplier=0.1
BabyCuddleIntervalMultiplier=0.025
GlobalCorpseDecompositionTimeMultiplier=0.5
GlobalItemDecompositionTimeMultiplier=0.5` },

  { id:'aberration-ready', name:'Aberration-Ready', emoji:'☢️', category:'DLC Config', tags:['aberration','dlc','radiation'],
    difficulty:'Medium', playerCount:'Any',
    description:'Configured for Aberration map gameplay. Rock Drake, Reaper, ziplines, charge light mechanics.',
    gus:`[ServerSettings]
DifficultyOffset=1.0
OverrideOfficialDifficulty=5.0
XPMultiplier=2.0
TamingSpeedMultiplier=5.0
HarvestAmountMultiplier=3.0
MaxTamedDinos=4000
ServerPVE=True
AllowAnyoneBabyImprintCuddle=True
DisableStructureDecayPvE=True
ForceAllowCaveFlyers=False`,
    game:`[/Script/ShooterGame.ShooterGameMode]
MaxDifficulty=True
BabyMatureSpeedMultiplier=25.0
EggHatchSpeedMultiplier=20.0
MatingIntervalMultiplier=0.1
BabyCuddleIntervalMultiplier=0.02
bAllowUnlimitedRespecs=True
bUseCorpseLocator=True` },
];

const CATS = [...new Set(TEMPLATES.map(t=>t.category))];
const DIFF_COLORS: Record<string,string> = { Easy:'text-emerald-400', Medium:'text-yellow-400', Hard:'text-orange-400', Extreme:'text-red-400', Any:'text-blue-400' };

export default function INITemplates({ theme, onClose, onCopy }: Props) {
  const dark = theme === 'dark';
  const [selected, setSelected] = useState<Template>(TEMPLATES[0]);
  const [tab, setTab] = useState<'gus'|'game'>('gus');
  const [cat, setCat] = useState('All');

  const filtered = TEMPLATES.filter(t => cat==='All' || t.category===cat);
  const card = dark?'bg-gray-900 border-white/[0.06]':'bg-white border-gray-200';
  const lbl = dark?'text-gray-600':'text-gray-400';
  const btnBase = `text-xs font-semibold px-2.5 py-1.5 rounded-xl border transition-all ${dark?'border-white/10 bg-white/5 hover:bg-white/10 text-gray-300':'border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-600'}`;
  const btnA = `text-xs font-semibold px-2.5 py-1.5 rounded-xl border bg-orange-600 border-orange-400/30 text-white`;

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="cat-banner bg-gradient-to-r from-teal-700 to-cyan-900 rounded-2xl p-5 border border-white/10 shadow-2xl flex items-center gap-4">
        <span className="text-4xl animate-breathe">📋</span>
        <div className="flex-1">
          <h2 className="text-lg font-black text-white">Complete INI Templates</h2>
          <p className="text-xs text-white/60 mt-0.5">Ready-to-use, battle-tested config templates for every server type. Copy both files and you're done.</p>
        </div>
        <button onClick={onClose} className="text-white/50 hover:text-white text-xl w-9 h-9 flex items-center justify-center rounded-xl">×</button>
      </div>

      <div className="flex gap-1.5 flex-wrap">
        <button onClick={()=>setCat('All')} className={cat==='All'?btnA:btnBase}>All</button>
        {CATS.map(c=><button key={c} onClick={()=>setCat(c)} className={cat===c?btnA:btnBase}>{c}</button>)}
      </div>

      <div className="flex gap-4">
        {/* Template list */}
        <div className={`w-64 shrink-0 ${card} border rounded-2xl overflow-hidden`}>
          <div className="max-h-[60vh] overflow-y-auto divide-y divide-white/[0.03]">
            {filtered.map(t => (
              <button key={t.id} onClick={()=>setSelected(t)}
                className={`w-full flex items-start gap-3 px-4 py-3 text-left transition-colors ${selected.id===t.id?(dark?'bg-teal-500/10':'bg-teal-50'):(dark?'hover:bg-white/[0.02]':'hover:bg-gray-50')}`}>
                <span className="text-xl shrink-0 mt-0.5">{t.emoji}</span>
                <div className="flex-1 min-w-0">
                  <div className={`text-xs font-bold leading-tight ${dark?'text-gray-200':'text-gray-800'}`}>{t.name}</div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className={`text-[9px] font-bold ${DIFF_COLORS[t.difficulty]||'text-gray-400'}`}>{t.difficulty}</span>
                    <span className={`text-[9px] ${lbl}`}>{t.playerCount}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Detail */}
        <div className="flex-1 space-y-3">
          <div className={`${card} border rounded-2xl p-4`}>
            <div className="flex items-start gap-3 mb-3">
              <span className="text-3xl">{selected.emoji}</span>
              <div className="flex-1">
                <h3 className="font-black text-lg">{selected.name}</h3>
                <p className={`text-xs mt-0.5 ${lbl}`}>{selected.description}</p>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {selected.tags.map(t=><span key={t} className={`text-[9px] px-2 py-0.5 rounded-full border font-bold ${dark?'bg-white/5 border-white/10 text-gray-500':'bg-gray-100 border-gray-200 text-gray-400'}`}>{t}</span>)}
                  <span className={`text-[9px] px-2 py-0.5 rounded-full border font-bold ${DIFF_COLORS[selected.difficulty]} ${dark?'border-white/10':'border-gray-200'} bg-transparent`}>{selected.difficulty}</span>
                  <span className={`text-[9px] px-2 py-0.5 rounded-full border font-bold text-blue-400 ${dark?'border-white/10':'border-gray-200'} bg-transparent`}>👥 {selected.playerCount}</span>
                </div>
              </div>
              <div className="flex gap-2 shrink-0">
                <button onClick={()=>onCopy(selected.gus+'\n\n'+selected.game,'Complete Config')}
                  className="text-xs font-bold px-3 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white transition-all">📋 Copy Both</button>
              </div>
            </div>

            {/* File tabs */}
            <div className="flex gap-1.5 mb-3">
              {([['gus','📄 GameUserSettings.ini','emerald'],['game','📄 Game.ini','blue']] as const).map(([id,lbl2,col])=>(
                <button key={id} onClick={()=>setTab(id as 'gus'|'game')}
                  className={`text-xs px-3 py-1.5 rounded-xl border font-semibold transition-all ${tab===id
                    ?(dark?`bg-${col}-500/15 border-${col}-400/30 text-${col}-300`:`bg-${col}-50 border-${col}-300 text-${col}-700`)
                    :(dark?'border-white/10 bg-white/5 text-gray-500 hover:text-gray-300':'border-gray-200 bg-white text-gray-500')}`}>
                  {lbl2}
                </button>
              ))}
              <button onClick={()=>onCopy(tab==='gus'?selected.gus:selected.game, tab==='gus'?'GameUserSettings.ini':'Game.ini')}
                className="ml-auto text-xs px-3 py-1.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold transition-all">📋 Copy</button>
            </div>

            <pre className={`text-[11px] font-mono p-4 rounded-2xl overflow-x-auto max-h-72 overflow-y-auto leading-relaxed ${dark?'bg-gray-950 text-gray-300':'bg-gray-50 text-gray-700'}`}>
              {tab==='gus'?selected.gus:selected.game}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
