import { useState, useMemo } from 'react';
import { Theme } from '../App';

interface Props { theme: Theme; onClose: () => void; onNavigate: (cat: string) => void; }

interface WikiPage {
  id: string; title: string; icon: string; category: string; summary: string;
  sections: { heading: string; content: string; code?: string }[];
  tags: string[]; relatedCat?: string;
}

const WIKI_PAGES: WikiPage[] = [
  { id:'ini-basics', title:'INI File Basics', icon:'📄', category:'Getting Started', tags:['ini','config','basics'],
    summary:'Understanding the two main config files and how they work together.',
    sections:[
      { heading:'What are INI files?', content:'ARK uses two main configuration files: GameUserSettings.ini and Game.ini. These plain-text files control every aspect of your server from taming speed to dino counts. They must be in the correct folder for your platform.' },
      { heading:'GameUserSettings.ini', content:'The primary server configuration file. Contains [ServerSettings], [SessionSettings], [/Script/Engine.GameSession] and other sections. This is where most server admins spend 90% of their time.', code:`[ServerSettings]\nTamingSpeedMultiplier=5.0\nXPMultiplier=2.0\n\n[SessionSettings]\nSessionName=My Server\n\n[/Script/Engine.GameSession]\nMaxPlayers=70` },
      { heading:'Game.ini', content:'Advanced settings for game mechanics. Contains [/Script/ShooterGame.ShooterGameMode] with breeding settings, XP multipliers, stat overrides, engram points, and more complex options.', code:`[/Script/ShooterGame.ShooterGameMode]\nBabyMatureSpeedMultiplier=20.0\nEggHatchSpeedMultiplier=10.0\nMatingIntervalMultiplier=0.01` },
      { heading:'File Encoding', content:'Both files must be saved as UTF-8 without BOM encoding. Windows Notepad can cause issues — use Notepad++ or VS Code. Do NOT add a BOM character or the game will not read the file.' },
    ], relatedCat:'server' },
  { id:'difficulty', title:'Understanding Difficulty Settings', icon:'🎯', category:'Settings Guide', tags:['difficulty','wild dinos','levels'],
    summary:'How DifficultyOffset and OverrideOfficialDifficulty work together to control wild dino levels.',
    sections:[
      { heading:'The Formula', content:'Max wild dino level = OverrideOfficialDifficulty × 30. With DifficultyOffset=1.0, this override takes full effect. Set DifficultyOffset lower and you limit the maximum possible level.', code:`[ServerSettings]\nDifficultyOffset=1.0\nOverrideOfficialDifficulty=5.0  ; Max level = 150\n; OverrideOfficialDifficulty=6.667  ; Max level = 200\n; OverrideOfficialDifficulty=10.0   ; Max level = 300` },
      { heading:'Common Mistake', content:'NEVER set DifficultyOffset < 1.0 if you want high-level dinos. Even if OverrideOfficialDifficulty=10, a DifficultyOffset of 0.5 caps wild dinos at level 75. Always use 1.0 with the override.' },
      { heading:'Level Distribution', content:'Wild dinos spawn at random levels from 1 to max. Lower difficulty levels spawn more frequently than higher ones — a level 150 Rex is rare even with max settings. This is intentional design.' },
      { heading:'MaxDifficulty', content:'Setting MaxDifficulty=True in Game.ini forces maximum difficulty regardless of offset. Combined with OverrideOfficialDifficulty, this ensures all spawns can reach the maximum level.' },
    ], relatedCat:'difficulty' },
  { id:'per-level-stats', title:'Per-Level Stat Multipliers', icon:'📊', category:'Settings Guide', tags:['stats','multipliers','levels'],
    summary:'Complete guide to PerLevelStatsMultiplier arrays for players and dinos.',
    sections:[
      { heading:'Stat Index Reference', content:'Stats are identified by index numbers:\n0=Health, 1=Stamina, 2=Torpidity, 3=Oxygen, 4=Food, 5=Water, 6=Temperature, 7=Weight, 8=Melee Damage, 9=Movement Speed, 10=Fortitude, 11=Crafting Speed\n\nNot all stats can be leveled — torpidity and temperature cannot be directly leveled.' },
      { heading:'Player Stats', content:'PerLevelStatsMultiplier_Player[index] multiplies the amount gained per stat point spent. Default is 1.0 for all stats.', code:`[/Script/ShooterGame.ShooterGameMode]\nPerLevelStatsMultiplier_Player[0]=2.0  ; 2x health per point\nPerLevelStatsMultiplier_Player[7]=3.0  ; 3x weight per point\nPerLevelStatsMultiplier_Player[8]=2.5  ; 2.5x melee per point` },
      { heading:'Tamed Dino Stats', content:'DinoTamed multipliers apply when leveling a tamed dino. DinoTamed_Add and DinoTamed_Affinity affect the taming bonus.', code:`PerLevelStatsMultiplier_DinoTamed[0]=1.5\nPerLevelStatsMultiplier_DinoTamed[8]=2.0\nPerLevelStatsMultiplier_DinoTamed_Add[0]=0.2\nPerLevelStatsMultiplier_DinoTamed_Affinity[0]=0.5` },
      { heading:'Base Stat Multipliers', content:'PlayerBaseStatMultipliers multiply the starting (base) stat value, not the per-level gain. This affects new characters before any levels are spent.', code:`PlayerBaseStatMultipliers[0]=1.5  ; 50% more base health\nPlayerBaseStatMultipliers[7]=2.0  ; 2x base weight` },
    ], relatedCat:'player' },
  { id:'breeding-math', title:'Breeding Math & Imprint Formula', icon:'🧬', category:'Settings Guide', tags:['breeding','imprint','math'],
    summary:'The exact formulas for calculating breeding settings for your desired experience.',
    sections:[
      { heading:'Mature Speed vs Cuddle Interval', content:'The key relationship: to get 100% imprint, you need enough cuddle opportunities before the baby matures. Formula:\n\nMin cuddles for 100% = 100 / (BabyImprintAmountMultiplier × 10)\n\nCuddle opportunities = TotalMatureTime / (BaseCuddleInterval × BabyCuddleIntervalMultiplier)' },
      { heading:'Fast Breeding Setup', content:'For servers with 50× mature speed, you need correspondingly fast cuddle intervals:', code:`[/Script/ShooterGame.ShooterGameMode]\nBabyMatureSpeedMultiplier=50.0\nBabyCuddleIntervalMultiplier=0.02  ; Very frequent\nBabyImprintAmountMultiplier=4.0   ; 40% per cuddle (needs 3)\nEggHatchSpeedMultiplier=50.0\nMatingIntervalMultiplier=0.001` },
      { heading:'Single-Cuddle Imprint', content:'For servers where 1 cuddle = 100% imprint:', code:`BabyImprintAmountMultiplier=10.0  ; One cuddle = 100%\n; Set interval faster than total mature time` },
      { heading:'Imprint Bonus', content:'100% imprint gives +30% to all stats when the imprinted player rides the dino. This is multiplicative, not additive. A 100% imprinted Rex with 40k HP becomes 52k when ridden by the imprinter.' },
    ], relatedCat:'breeding' },
  { id:'engram-guide', title:'Engram Override System', icon:'📖', category:'Settings Guide', tags:['engrams','override','unlock'],
    summary:'How to configure engram points per level, auto-unlock, and override individual engrams.',
    sections:[
      { heading:'OverridePlayerLevelEngramPoints', content:'This setting in Game.ini sets engram points awarded at each level. You need one entry per level. The first entry is for level 1, second for level 2, etc.', code:`[/Script/ShooterGame.ShooterGameMode]\nOverridePlayerLevelEngramPoints=8    ; Level 1: 8 points\nOverridePlayerLevelEngramPoints=10   ; Level 2: 10 points\nOverridePlayerLevelEngramPoints=10   ; Level 3: 10 points\n; ...repeat for each level` },
      { heading:'Auto-Unlock All Engrams', content:'Set bAutoUnlockAllEngrams=True to automatically unlock every engram when you reach the required level. No need for engram points at all — you automatically get everything.', code:`bAutoUnlockAllEngrams=True` },
      { heading:'EngramEntryAutoUnlocks', content:'Unlock specific engrams at specific levels automatically. Useful for giving players key blueprints without unlocking everything.', code:`EngramEntryAutoUnlocks=(EngramClassName="EngramEntry_Campfire_C",LevelToAutoUnlock=1)\nEngramEntryAutoUnlocks=(EngramClassName="EngramEntry_SpawnBed_C",LevelToAutoUnlock=15)` },
    ], relatedCat:'difficulty' },
  { id:'cluster-setup', title:'Cluster Server Setup', icon:'🌐', category:'Server Admin', tags:['cluster','transfers','multi-server'],
    summary:'How to configure multiple servers into a connected cluster.',
    sections:[
      { heading:'What is a Cluster?', content:'A cluster is multiple ARK servers linked together. Players can transfer characters, items, and dinos between them using Obelisks or supply drops. Each server is a separate instance running a different (or same) map.' },
      { heading:'Cluster ID', content:'Add the same ClusterID to all servers in the cluster. This is the unique identifier that links them.', code:`; In each server\'s command line:\n-clusterID=MyCluster2024\n-ClusterDirOverride=C:\\ARKClusters\\` },
      { heading:'Transfer Settings', content:'Control what can transfer between servers in GameUserSettings.ini:', code:`[ServerSettings]\nNoTributeDownloads=False\nPreventDownloadSurvivors=False\nPreventDownloadItems=False\nPreventDownloadDinos=False\nPreventUploadSurvivors=False\nPreventUploadItems=False\nPreventUploadDinos=False` },
      { heading:'Upload Timer', content:'Control how long items/dinos stay in the transfer system before expiring:', code:`TributeItemExpirationSeconds=86400     ; 24 hours\nTributeDinoExpirationSeconds=86400\nTributeCharacterExpirationSeconds=86400` },
    ], relatedCat:'transfers' },
  { id:'pvp-settings', title:'PvP Server Configuration Guide', icon:'⚔️', category:'Server Admin', tags:['pvp','orp','balance'],
    summary:'Recommended PvP settings for competitive servers.',
    sections:[
      { heading:'Core PvP Settings', content:'Essential settings for any PvP server:', code:`[ServerSettings]\nServerPVE=False\nPreventOfflinePvP=True\nPreventOfflinePvPInterval=900    ; 15 min ORP\nPvPStructureDecay=True\nPvPDinoDecay=True\nForceAllStructureLocking=True` },
      { heading:'Tribe Settings', content:'Popular tribe size limits and alliance controls:', code:`MaxNumberOfPlayersInTribe=6      ; Small tribe\n; MaxNumberOfPlayersInTribe=0    ; Unlimited (mega)\nPreventTribeAlliances=True        ; No alliances in small tribe\nbIncreasePvPRespawnInterval=True  ; Respawn penalty` },
      { heading:'Anti-Exploit', content:'Settings that prevent common exploits:', code:`bPassiveDefensesDamageRiderlessDinos=True\nbHardLimitTurretsInRange=True\nOverrideStructurePlatformPrevention=False\nEnableExtraStructurePreventionVolumes=True` },
      { heading:'ORP Considerations', content:'Offline raid protection timing is critical. 900 seconds (15 min) is standard. Some servers use 300 seconds for more PvP action, while official-style servers use 900-1800.' },
    ], relatedCat:'pvp' },
  { id:'performance-guide', title:'Server Performance Optimization', icon:'🚀', category:'Server Admin', tags:['performance','fps','lag'],
    summary:'How to maximize server performance and reduce lag.',
    sections:[
      { heading:'The Biggest Factors', content:'In order of impact:\n1. MaxTamedDinos — each tame runs AI every tick\n2. DinoCountMultiplier — wild dino count\n3. TheMaxStructuresInRange — structure rendering\n4. NPCNetworkStasisRange — NPC update frequency\n5. Auto-save frequency' },
      { heading:'NPC Stasis Settings', content:'These settings automatically reduce AI update frequency when many players are online:', code:`NPCNetworkStasisRangeScalePlayerCountStart=30\nNPCNetworkStasisRangeScalePlayerCountEnd=70\nNPCNetworkStasisRangeScalePercentEnd=0.30` },
      { heading:'Recommended Limits', content:`Per player count:\n• 10 players: MaxTamedDinos=2000, DinoCount=1.0\n• 30 players: MaxTamedDinos=4000, DinoCount=0.8\n• 70 players: MaxTamedDinos=6000, DinoCount=0.6\n• 100+ players: MaxTamedDinos=8000, DinoCount=0.4` },
      { heading:'Auto-Save Impact', content:'Auto-save causes a brief server freeze. For 30+ player servers, set AutoSavePeriodMinutes=20-30 and enable SaveWorld via RCON for manual saves during low-traffic periods.' },
    ], relatedCat:'performance' },
];

const CATEGORIES_WIKI = [...new Set(WIKI_PAGES.map(p => p.category))];

export default function ArkWiki({ theme, onClose, onNavigate }: Props) {
  const dark = theme === 'dark';
  const [search, setSearch] = useState('');
  const [cat, setCat] = useState('All');
  const [selected, setSelected] = useState<WikiPage>(WIKI_PAGES[0]);
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(WIKI_PAGES[0].sections.map(s => s.heading)));

  const filtered = useMemo(() => WIKI_PAGES.filter(p =>
    (cat === 'All' || p.category === cat) &&
    (!search || p.title.toLowerCase().includes(search.toLowerCase()) || p.summary.toLowerCase().includes(search.toLowerCase()) || p.tags.some(t => t.includes(search.toLowerCase())))
  ), [search, cat]);

  const toggleSection = (h: string) => setExpandedSections(prev => { const s = new Set(prev); s.has(h) ? s.delete(h) : s.add(h); return s; });
  const selectPage = (p: WikiPage) => { setSelected(p); setExpandedSections(new Set(p.sections.map(s => s.heading))); };

  const card = dark ? 'bg-gray-900 border-white/[0.06]' : 'bg-white border-gray-200';
  const lbl = dark ? 'text-gray-600' : 'text-gray-400';
  const btnBase = `text-xs font-semibold px-2.5 py-1.5 rounded-xl border transition-all ${dark?'border-white/10 bg-white/5 hover:bg-white/10 text-gray-300':'border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-600'}`;
  const btnA = `text-xs font-semibold px-2.5 py-1.5 rounded-xl border bg-orange-600 border-orange-400/30 text-white`;

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="cat-banner bg-gradient-to-r from-indigo-700 to-blue-900 rounded-2xl p-5 border border-white/10 shadow-2xl flex items-center gap-4">
        <span className="text-4xl animate-breathe">📚</span>
        <div className="flex-1">
          <h2 className="text-lg font-black text-white">ARK INI Wiki & Guide</h2>
          <p className="text-xs text-white/60 mt-0.5">Comprehensive guides, formulas, and examples for every aspect of ARK server configuration.</p>
        </div>
        <button onClick={onClose} className="text-white/50 hover:text-white text-xl w-9 h-9 flex items-center justify-center rounded-xl">×</button>
      </div>

      <div className="flex gap-2 flex-wrap">
        <div className={`flex items-center gap-2 px-3 py-2 rounded-xl border flex-1 max-w-xs ${dark?'bg-white/[0.04] border-white/[0.08]':'bg-gray-50 border-gray-200'}`}>
          <span>🔍</span>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search wiki…" className="flex-1 bg-transparent text-xs outline-none"/>
          {search && <button onClick={() => setSearch('')} className={lbl}>×</button>}
        </div>
        <button onClick={() => setCat('All')} className={cat==='All'?btnA:btnBase}>All</button>
        {CATEGORIES_WIKI.map(c => <button key={c} onClick={() => setCat(c)} className={cat===c?btnA:btnBase}>{c}</button>)}
      </div>

      <div className="flex gap-4">
        {/* Page list */}
        <div className={`w-64 shrink-0 ${card} border rounded-2xl overflow-hidden`}>
          <div className={`px-3 py-2 border-b text-[10px] font-black uppercase tracking-wider ${dark?'border-white/[0.05] bg-white/[0.02] text-gray-600':'border-gray-100 bg-gray-50 text-gray-400'}`}>
            {filtered.length} articles
          </div>
          <div className="max-h-[55vh] overflow-y-auto divide-y divide-white/[0.03]">
            {filtered.map(p => (
              <button key={p.id} onClick={() => selectPage(p)}
                className={`w-full flex items-start gap-3 px-4 py-3 text-left transition-colors ${selected.id===p.id?(dark?'bg-blue-500/10':'bg-blue-50'):(dark?'hover:bg-white/[0.02]':'hover:bg-gray-50')}`}>
                <span className="text-xl shrink-0 mt-0.5">{p.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className={`text-xs font-bold leading-tight ${dark?'text-gray-200':'text-gray-800'}`}>{p.title}</div>
                  <div className={`text-[9px] ${lbl} mt-0.5`}>{p.category}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Article */}
        <div className={`flex-1 ${card} border rounded-2xl overflow-hidden flex flex-col`}>
          <div className={`flex items-center gap-4 px-5 py-4 border-b ${dark?'border-white/[0.05]':'border-gray-100'}`}>
            <span className="text-4xl">{selected.icon}</span>
            <div className="flex-1">
              <h3 className="font-black text-xl">{selected.title}</h3>
              <p className={`text-xs mt-0.5 ${lbl}`}>{selected.summary}</p>
            </div>
            {selected.relatedCat && (
              <button onClick={() => onNavigate(selected.relatedCat!)}
                className="text-xs px-3 py-1.5 rounded-xl bg-orange-600/15 hover:bg-orange-600/25 text-orange-400 border border-orange-500/20 font-bold transition-all shrink-0">
                ⚙️ Settings →
              </button>
            )}
          </div>

          <div className="flex-1 overflow-y-auto p-5 space-y-3">
            {selected.sections.map(section => (
              <div key={section.heading} className={`border rounded-2xl overflow-hidden ${dark?'border-white/[0.06]':'border-gray-200'}`}>
                <button onClick={() => toggleSection(section.heading)}
                  className={`w-full flex items-center justify-between px-4 py-3 text-left transition-colors ${dark?'bg-white/[0.03] hover:bg-white/[0.05]':'bg-gray-50 hover:bg-gray-100'}`}>
                  <span className={`text-sm font-black ${dark?'text-gray-200':'text-gray-800'}`}>{section.heading}</span>
                  <svg className={`w-4 h-4 transition-transform ${expandedSections.has(section.heading)?'rotate-180':''} ${lbl}`} fill="none" viewBox="0 0 16 16">
                    <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
                {expandedSections.has(section.heading) && (
                  <div className="px-4 py-3 space-y-3">
                    <p className={`text-sm leading-relaxed whitespace-pre-line ${dark?'text-gray-300':'text-gray-700'}`}>{section.content}</p>
                    {section.code && (
                      <pre className={`text-[11px] font-mono p-3 rounded-xl overflow-x-auto leading-relaxed ${dark?'bg-gray-950 text-emerald-400':'bg-gray-50 text-emerald-700'}`}>
                        {section.code}
                      </pre>
                    )}
                  </div>
                )}
              </div>
            ))}

            <div className="flex flex-wrap gap-1.5 pt-2">
              {selected.tags.map(t => (
                <span key={t} className={`text-[10px] px-2 py-0.5 rounded-full border font-medium ${dark?'bg-white/5 border-white/10 text-gray-500':'bg-gray-100 border-gray-200 text-gray-400'}`}>{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
