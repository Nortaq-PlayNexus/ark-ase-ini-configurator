import { useState } from 'react';
import { Theme } from '../App';
import { MapKey, ALL_CREATURES } from '../data/creatures';

interface Props { theme: Theme; onClose: () => void; onNavigate: (cat: string) => void; }

interface MapInfo {
  key: MapKey; emoji: string; name: string; description: string;
  difficulty: 1|2|3|4|5; dlc: boolean; dlcName?: string;
  biomes: string[]; uniqueCreatures: string[];
  bosses: string[]; specialFeatures: string[];
  recommendedSettings: Record<string, string|number|boolean>;
  tips: string[];
  color: string;
}

const MAPS: MapInfo[] = [
  { key:'TheIsland', emoji:'🏝️', name:'The Island', difficulty:2, dlc:false, color:'from-green-700 to-teal-900',
    description:'The original ARK map. Balanced across all biomes from beaches to snow mountains. Great for beginners with all base mechanics.',
    biomes:['Beach','Jungle','Plains','Snow','Desert','Swamp','Volcanic'],
    uniqueCreatures:['All base game creatures'],
    bosses:['Broodmother Lysrix','Megapithecus','Dragon','Overseer'],
    specialFeatures:['Complete boss progression path','All engrams available','Good resource distribution','Artifact cave network'],
    recommendedSettings:{ DifficultyOffset:1, OverrideOfficialDifficulty:5, TamingSpeedMultiplier:3, HarvestAmountMultiplier:2 },
    tips:['Set DifficultyOffset=1 with OverrideOfficialDifficulty=5 for level 150 wild dinos','Complete all 3 bosses for Ascension','Artifact caves require good preparation'] },
  { key:'TheCenter', emoji:'🌐', name:'The Center', difficulty:2, dlc:false, color:'from-blue-700 to-indigo-900',
    description:'A floating island paradise with a giant ice cave, tropical areas and massive underwater caverns. Free DLC with unique geography.',
    biomes:['Tropical','Ice Cave','Underground Ocean','Lava Islands','Floating Islands'],
    uniqueCreatures:['All Island creatures','Rare spawns in ice cave'],
    bosses:['Broodmother Lysrix','Megapithecus','Dragon (combined)'],
    specialFeatures:['Dual-boss arena','Massive underwater areas','Giant ice cave','Floating landmasses'],
    recommendedSettings:{ DifficultyOffset:1, OverrideOfficialDifficulty:5, TamingSpeedMultiplier:3 },
    tips:['The ice cave has unique loot','Great for underwater base building','Combined boss fight is harder than Island versions'] },
  { key:'ScorchedEarth', emoji:'🔥', name:'Scorched Earth', difficulty:4, dlc:true, dlcName:'DLC 1',
    color:'from-orange-700 to-red-900',
    description:'Brutal desert survival DLC. Extreme heat, deadly weather events, and unique creatures including Wyverns. Water is the primary challenge.',
    biomes:['Badlands','Dunes','High Desert','Canyons','Oasis','Mountains'],
    uniqueCreatures:['Fire/Lightning/Poison Wyvern','Phoenix','Rock Elemental','Mantis','Thorny Dragon','Morellatops','Jerboa','Lymantria','Vulture'],
    bosses:['Manticore'],
    specialFeatures:['Heat/weather mechanics','Wyvern nesting areas','Phoenix appears during heat waves only','Deathworm territory'],
    recommendedSettings:{ DifficultyOffset:1, OverrideOfficialDifficulty:5, DisableWeatherFog:false, PlayerCharacterWaterDrainMultiplier:0.5 },
    tips:['Water is critical — always carry water containers','Wyvern eggs are in the trench canyons','Phoenix only tames during SuperHeat events','Rock Elementals are passive tames with Sulfur'] },
  { key:'Ragnarok', emoji:'🌋', name:'Ragnarok', difficulty:3, dlc:false, color:'from-purple-700 to-indigo-900',
    description:'Massive free DLC combining Scorched Earth and Island biomes. Features all creatures from both maps plus Griffins, Ice Wyverns.',
    biomes:['Jungle','Desert','Snow','Highlands','Lava','Ocean','Viking Bay'],
    uniqueCreatures:['Griffin','Ice Wyvern','All Island + SE creatures','Lava Golem (mini-boss)'],
    bosses:['Manticore','Dragon','Iceworm Queen (Ragnarok only)'],
    specialFeatures:['Combined Manticore+Dragon fight','Griffin taming','Largest free map','Viking Bay starter area','Lava Golem mini-boss'],
    recommendedSettings:{ DifficultyOffset:1, OverrideOfficialDifficulty:6, AllowMultipleTamedUnicorns:true, EnableVolcano:true },
    tips:['Griffin area is north desert highlands','Ice Wyvern eggs in snow trench','Largest map — use flying mounts to explore','Excellent resource availability for all playstyles'] },
  { key:'Aberration', emoji:'☢️', name:'Aberration', difficulty:5, dlc:true, dlcName:'DLC 2',
    color:'from-green-800 to-teal-950',
    description:'Underground ARK with radiation, charge-based lighting mechanics, and zero surface access. No flyers. Completely unique gameplay.',
    biomes:['Surface (deadly)','Bioluminescent','Fertile','Elemental Recharge Zone','Mushroom Forest','Wyvern Scar'],
    uniqueCreatures:['Rock Drake','Reaper King/Queen','Ravager','Karkinos','Basilisk','Roll Rat','Nameless','Bulbdog','Featherlight','Glowtail','Shinehorn'],
    bosses:['Rockwell'],
    specialFeatures:['No flyers (except Rock Drake)','Radiation zones require hazmat','Charge light mechanics','Ziplines for transport','Surface accessible at night only'],
    recommendedSettings:{ DifficultyOffset:1, OverrideOfficialDifficulty:5, ForceAllowCaveFlyers:false },
    tips:['No flyers — use Ravagers on ziplines for transport','Bulbdog is essential for radiation protection','Rock Drake eggs require stealth to steal','Reaper tame is done by being implanted by a Queen'] },
  { key:'Extinction', emoji:'🌪️', name:'Extinction', difficulty:5, dlc:true, dlcName:'DLC 3',
    color:'from-gray-700 to-stone-900',
    description:'Earth post-apocalypse. Corrupted creatures, Orbital Supply Drops, Element Veins, and massive Titan bosses roam the wasteland.',
    biomes:['Sanctuary City','Wasteland','Desert Biome','Snow Biome','Forest Biome'],
    uniqueCreatures:['Managarmr','Snow Owl','Velonasaur','Gasbags','Gacha','Enforcer','Corrupted Creatures','Titans (Desert/Ice/Forest/King)'],
    bosses:['Forest Titan','Ice Titan','Desert Titan','King Titan'],
    specialFeatures:['OSD (Orbital Supply Drops)','Element Veins','4 Tameable Titans','Tek Cave access to King Titan','Corrupted creatures attack everything'],
    recommendedSettings:{ DifficultyOffset:1, OverrideOfficialDifficulty:6, bDisableDinoTaming:false },
    tips:['Gacha produces valuable resources passively','Snow Owl heals all nearby tamed dinos by hovering','Titan taming requires defending OSDs or Element Veins','Corrupted Gigas are the hardest wild creature to survive'] },
  { key:'Valguero', emoji:'❄️', name:'Valguero', difficulty:3, dlc:false, color:'from-sky-700 to-blue-900',
    description:'Free DLC with a massive white chalk cliffs map, huge ocean, and an aberration zone underground. Deinonychus exclusive.',
    biomes:['White Cliffs','Forest','Arctic','Aberration Zone','Ocean','Jungle'],
    uniqueCreatures:['Deinonychus (exclusive)','Ice Wyvern','All Island creatures','Aberrant creatures in underground'],
    bosses:['Broodmother','Megapithecus','Dragon','Manticore (Ragnarok bosses)'],
    specialFeatures:['Deinonychus nest climbing','Aberration-like underground zone','White cliff geography','Huge freshwater lake center'],
    recommendedSettings:{ DifficultyOffset:1, OverrideOfficialDifficulty:5, ForceAllowCaveFlyers:false },
    tips:['Deinonychus only available by stealing eggs here','Underground zone has Aberration resources','Great starter map with diverse biomes','Crystal Cave has unique loot spawns'] },
  { key:'Genesis1', emoji:'🌊', name:'Genesis: Part 1', difficulty:5, dlc:true, dlcName:'DLC 4',
    color:'from-cyan-700 to-blue-950',
    description:'Simulation-based map with 5 distinct biomes and mission system. Home to Bloodstalker, Magmasaur, Megachelon and Ferox.',
    biomes:['Ocean Biome','Bog Biome','Volcanic Biome','Arctic Biome','Lunar Biome'],
    uniqueCreatures:['Bloodstalker','Magmasaur','Megachelon','Ferox','Astrocetus','X-Variants of all creatures','Insect Swarm'],
    bosses:['Master Controller (Rockwell form)'],
    specialFeatures:['HLN-A companion AI','Mission system for resources','X-Creature variants','Lunar biome (low gravity)','Bog biome (leeches + diseases)'],
    recommendedSettings:{ DifficultyOffset:1, OverrideOfficialDifficulty:6, bDisableGenesisMissions:false, bGenesisUseStructuresPreventionVolumes:false },
    tips:['Missions reward resources and HLNA points','X-Creatures are stronger variants','Magmasaur smelts metal in its inventory','Bloodstalker webs drain rider HP','Megachelon provides oxygen underwater'] },
  { key:'CrystalIsles', emoji:'💎', name:'Crystal Isles', difficulty:3, dlc:false, color:'from-violet-700 to-purple-950',
    description:'Fantasy-themed free DLC with crystal formations, floating islands, and a unique passive-tame Crystal Wyvern system.',
    biomes:['Tropics','Desert','Snow','Crystal Biome','Floating Islands','Eldritch Jungle'],
    uniqueCreatures:['Ember Crystal Wyvern','Blood Crystal Wyvern','Tropical Crystal Wyvern','Griffin'],
    bosses:['Broodmother','Megapithecus','Dragon'],
    specialFeatures:['Crystal Wyvern passive taming','Primal Crystal resource','Floating sky islands','Extremely beautiful scenery'],
    recommendedSettings:{ DifficultyOffset:1, OverrideOfficialDifficulty:5, TamingSpeedMultiplier:5 },
    tips:['Crystal Wyverns tame with Primal Crystal — no egg needed!','Floating islands are great base locations','Very lush and beautiful map for RP servers','Blood Crystal Wyvern heals nearby allies with breath'] },
  { key:'Genesis2', emoji:'🚀', name:'Genesis: Part 2', difficulty:4, dlc:true, dlcName:'DLC 5',
    color:'from-indigo-700 to-violet-950',
    description:'A generation ship and a corrupted wasteland. Final chapter of Genesis story. Home to Shadowmane, Noglin and Amargasaurus.',
    biomes:['Eden Zone (ship)','Rockwell\'s Innards (corrupted)','Space (exterior)','Habitat Biomes'],
    uniqueCreatures:['Shadowmane','Noglin','Amargasaurus','R-Variants','Exo-Mek','Stryder'],
    bosses:['Rockwell Prime (final)'],
    specialFeatures:['Generation ship setting','R-Creature variants','Exo-Mek (mech suit)','Stryder (utility robot)','Space exploration areas'],
    recommendedSettings:{ DifficultyOffset:1, OverrideOfficialDifficulty:6, bDisableGenesisMissions:false },
    tips:['Shadowmane passive tame with filled fish baskets','Noglin can mind-control enemy dinos','Stryder has multiple attachment slots for utility','Final boss fight ends the ARK storyline'] },
  { key:'LostIsland', emoji:'🏔️', name:'Lost Island', difficulty:3, dlc:false, color:'from-green-700 to-emerald-950',
    description:'Free community-created DLC inspired by Pacific Northwest. Features Amargasaurus and Andrewsarchus.',
    biomes:['Tropical','Swamp','Snow','Forest','Highlands','Ocean'],
    uniqueCreatures:['Amargasaurus (introduced here)','Andrewsarchus (via Fjordur too)','All Island creatures','Fire Wyvern'],
    bosses:['Broodmother','Megapithecus','Dragon','Dinopithecus King'],
    specialFeatures:['New Dinopithecus King boss','Beautiful Pacific Northwest aesthetic','Community-developed','Amargasaurus spine mechanics'],
    recommendedSettings:{ DifficultyOffset:1, OverrideOfficialDifficulty:5 },
    tips:['Amargasaurus can store fire or frost in spines','Very large map with varied biomes','Good intermediate map between Island and Aberration'] },
  { key:'Fjordur', emoji:'🪓', name:'Fjordur', difficulty:4, dlc:false, color:'from-blue-800 to-slate-950',
    description:'Norse-themed free DLC with 4 interconnected realms: Midgard, Asgard, Jotunheim and Vanaheim. Features Fenrir boss reward.',
    biomes:['Midgard (main map)','Asgard (floating sky realm)','Jotunheim (ice realm)','Vanaheim (jungle realm)'],
    uniqueCreatures:['Andrewsarchus','Desmodus','Fjordhawk','Shadowmane','Magmasaur','Rock Drake','Deinonychus','Managarmr','All Wyvern types'],
    bosses:['Hati & Sköll','Steinbjörn','Beyla','Fenrisúlfr (final)'],
    specialFeatures:['4 realm teleportation system','Fenrir as tameable boss reward','Nordic aesthetic','Portal system to other realms','Largest creature variety of any map'],
    recommendedSettings:{ DifficultyOffset:1, OverrideOfficialDifficulty:6, AllowMultipleTamedUnicorns:true },
    tips:['Defeat all 3 minibosses to access Fenrisúlfr','Desmodus tames passively with blood packs','Fjordhawk retrieves your items on death','Most diverse creature selection of any single map','Asgard has the Andrewsarchus'] },
];

const DIFF_STARS = (n: number) => '★'.repeat(n) + '☆'.repeat(5-n);
const DIFF_COLORS = ['','text-emerald-400','text-yellow-400','text-orange-400','text-red-400','text-red-600'];
const DIFF_LABELS = ['','Beginner','Easy','Moderate','Hard','Expert'];

export default function MapGuide({ theme, onClose, onNavigate }: Props) {
  const dark = theme === 'dark';
  const [selected, setSelected] = useState<MapInfo>(MAPS[0]);
  const [tab, setTab] = useState<'overview'|'creatures'|'settings'|'tips'>('overview');

  const mapCreatures = ALL_CREATURES.filter(c => c.maps.includes(selected.key)).length;

  const card = dark ? 'bg-gray-900 border-white/[0.06]' : 'bg-white border-gray-200';
  const label = dark ? 'text-gray-600' : 'text-gray-400';
  const btnBase = `text-xs font-semibold px-3 py-1.5 rounded-xl border transition-all ${dark?'border-white/10 bg-white/5 hover:bg-white/10 text-gray-300':'border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-600'}`;
  const btnActive = `text-xs font-semibold px-3 py-1.5 rounded-xl border bg-orange-600 border-orange-400/30 text-white transition-all`;

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Banner */}
      <div className={`cat-banner bg-gradient-to-r ${selected.color} rounded-2xl p-5 border border-white/10 shadow-2xl transition-all duration-500`}>
        <div className="relative z-10 flex items-center gap-4">
          <span className="text-5xl animate-breathe">{selected.emoji}</span>
          <div className="flex-1">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <h1 className="text-2xl font-black text-white">{selected.name}</h1>
              {selected.dlc && <span className="text-xs bg-black/30 text-white/70 px-2 py-0.5 rounded-full font-bold">{selected.dlcName}</span>}
              {!selected.dlc && <span className="text-xs bg-emerald-500/30 text-emerald-200 px-2 py-0.5 rounded-full font-bold">Free DLC</span>}
            </div>
            <div className={`text-sm ${DIFF_COLORS[selected.difficulty]} font-bold mb-1`}>
              {DIFF_STARS(selected.difficulty)} {DIFF_LABELS[selected.difficulty]} Difficulty
            </div>
            <p className="text-xs text-white/70 max-w-xl leading-relaxed">{selected.description}</p>
          </div>
          <div className="hidden md:grid grid-cols-2 gap-2 shrink-0">
            <div className="bg-black/25 rounded-xl px-3 py-2 text-center"><div className="text-lg font-black text-white">{mapCreatures}</div><div className="text-[9px] text-white/50">Creatures</div></div>
            <div className="bg-black/25 rounded-xl px-3 py-2 text-center"><div className="text-lg font-black text-white">{selected.bosses.length}</div><div className="text-[9px] text-white/50">Bosses</div></div>
            <div className="bg-black/25 rounded-xl px-3 py-2 text-center"><div className="text-lg font-black text-white">{selected.biomes.length}</div><div className="text-[9px] text-white/50">Biomes</div></div>
            <div className="bg-black/25 rounded-xl px-3 py-2 text-center"><div className="text-lg font-black text-white">{selected.uniqueCreatures.length}</div><div className="text-[9px] text-white/50">Uniques</div></div>
          </div>
          <button onClick={onClose} className="text-white/50 hover:text-white text-xl w-9 h-9 flex items-center justify-center rounded-xl shrink-0">×</button>
        </div>
      </div>

      <div className="flex gap-4">
        {/* Map list */}
        <div className="w-48 shrink-0 space-y-1">
          <div className={`text-[10px] font-black uppercase tracking-widest px-1 mb-2 ${label}`}>Select Map</div>
          {MAPS.map(m => (
            <button key={m.key} onClick={() => { setSelected(m); setTab('overview'); }}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl border text-left transition-all ${
                selected.key === m.key
                  ? `bg-gradient-to-r ${m.color} border-white/20 text-white shadow-lg`
                  : `${card} hover:border-white/[0.12]`
              }`}>
              <span className="text-lg shrink-0">{m.emoji}</span>
              <div className="flex-1 min-w-0">
                <div className={`text-xs font-bold truncate ${selected.key === m.key ? 'text-white' : (dark?'text-gray-300':'text-gray-700')}`}>{m.name}</div>
                <div className={`text-[9px] font-semibold ${DIFF_COLORS[m.difficulty]}`}>{DIFF_STARS(m.difficulty)}</div>
              </div>
              {m.dlc && <span className="text-[8px] text-white/50 shrink-0">💰</span>}
            </button>
          ))}
        </div>

        {/* Detail */}
        <div className="flex-1 min-w-0 space-y-3">
          {/* Tab nav */}
          <div className="flex gap-2">
            {(['overview','creatures','settings','tips'] as const).map(t => (
              <button key={t} onClick={() => setTab(t)} className={tab===t?btnActive:btnBase}>
                {t === 'overview' ? '🗺️ Overview' : t === 'creatures' ? '🦕 Creatures' : t === 'settings' ? '⚙️ Settings' : '💡 Tips'}
              </button>
            ))}
          </div>

          {tab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
              <div className={`${card} border rounded-2xl p-4`}>
                <h3 className={`text-xs font-black uppercase tracking-wider mb-3 ${label}`}>🌍 Biomes</h3>
                <div className="flex flex-wrap gap-1.5">
                  {selected.biomes.map(b => <span key={b} className={`text-xs px-2.5 py-1 rounded-xl border font-medium ${dark?'bg-white/5 border-white/10 text-gray-400':'bg-gray-50 border-gray-200 text-gray-600'}`}>{b}</span>)}
                </div>
              </div>
              <div className={`${card} border rounded-2xl p-4`}>
                <h3 className={`text-xs font-black uppercase tracking-wider mb-3 ${label}`}>💀 Bosses</h3>
                <div className="space-y-1.5">
                  {selected.bosses.map(b => <div key={b} className={`flex items-center gap-2 text-xs ${dark?'text-gray-300':'text-gray-700'}`}><span className="text-red-400">☠</span>{b}</div>)}
                </div>
              </div>
              <div className={`${card} border rounded-2xl p-4 lg:col-span-2`}>
                <h3 className={`text-xs font-black uppercase tracking-wider mb-3 ${label}`}>✨ Special Features</h3>
                <div className="grid grid-cols-2 gap-2">
                  {selected.specialFeatures.map(f => (
                    <div key={f} className={`flex items-start gap-2 text-xs ${dark?'text-gray-400':'text-gray-600'}`}>
                      <span className="text-orange-500 mt-0.5">→</span>{f}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === 'creatures' && (
            <div className={`${card} border rounded-2xl p-4`}>
              <h3 className={`text-xs font-black uppercase tracking-wider mb-3 ${label}`}>🦕 Exclusive / Notable Creatures on {selected.name}</h3>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {selected.uniqueCreatures.map(c => (
                  <span key={c} className={`text-xs px-2.5 py-1 rounded-xl border font-medium ${dark?'bg-emerald-500/10 border-emerald-500/20 text-emerald-400':'bg-emerald-50 border-emerald-200 text-emerald-700'}`}>🦕 {c}</span>
                ))}
              </div>
              <div className={`text-xs font-semibold mb-2 ${label}`}>All Creatures Available on this Map: {mapCreatures}</div>
              <button onClick={() => onNavigate('creatures')} className={`text-xs px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold transition-all`}>
                🦕 Browse All {mapCreatures} Creatures on {selected.name} →
              </button>
            </div>
          )}

          {tab === 'settings' && (
            <div className={`${card} border rounded-2xl p-4`}>
              <h3 className={`text-xs font-black uppercase tracking-wider mb-3 ${label}`}>⚙️ Recommended Settings for {selected.name}</h3>
              <div className="space-y-2">
                {Object.entries(selected.recommendedSettings).map(([k, v]) => (
                  <div key={k} className={`flex items-center gap-3 px-3 py-2.5 rounded-xl ${dark?'bg-white/[0.03]':'bg-gray-50'}`}>
                    <code className={`text-xs font-black mono flex-1 ${dark?'text-blue-400':'text-blue-600'}`}>{k}</code>
                    <span className={`text-xs font-black mono ${dark?'text-orange-400':'text-orange-600'}`}>{String(v)}</span>
                  </div>
                ))}
              </div>
              <div className={`mt-3 text-[11px] ${label}`}>These are suggestions — adjust based on your server's needs and player base.</div>
            </div>
          )}

          {tab === 'tips' && (
            <div className={`${card} border rounded-2xl p-4`}>
              <h3 className={`text-xs font-black uppercase tracking-wider mb-3 ${label}`}>💡 {selected.name} Tips & Tricks</h3>
              <div className="space-y-2.5">
                {selected.tips.map((tip, i) => (
                  <div key={i} className={`flex items-start gap-3 p-3 rounded-xl ${dark?'bg-white/[0.03]':'bg-gray-50'}`}>
                    <span className="text-yellow-400 text-sm shrink-0 mt-0.5">💡</span>
                    <p className={`text-xs leading-relaxed ${dark?'text-gray-400':'text-gray-600'}`}>{tip}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
