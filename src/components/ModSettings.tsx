import { useState } from 'react';
import { Theme } from '../App';

interface Props { theme: Theme; onClose: () => void; onCopy: (t: string, l: string) => void; }

interface Mod {
  id: string; name: string; emoji: string; workshopId: string; category: string;
  description: string; iniSection: string;
  settings: { key: string; label: string; desc: string; type: 'number'|'boolean'|'string'; default: string|number|boolean }[];
  tips: string[];
}

const MODS: Mod[] = [
  { id:'splus', name:'Structures Plus (S+)', emoji:'🏗️', workshopId:'731604991', category:'Building',
    description:'The most popular ARK mod. Adds hundreds of quality-of-life structures including pull systems, multi-platform saddles, and auto-crafting.',
    iniSection:'[StructuresPlus]',
    settings:[
      {key:'NoFoundationsRequired',label:'No Foundations Required',desc:'Build without foundation requirement',type:'boolean',default:false},
      {key:'AdditionalSupportDistanceInFoundations',label:'Extra Support Distance',desc:'Extended building range in foundations',type:'number',default:15},
      {key:'ResourcePullRangeInFoundations',label:'Resource Pull Range',desc:'How far the S+ pull system reaches',type:'number',default:75},
      {key:'GrinderResourceReturnPercent',label:'Grinder Return %',desc:'Resource return percentage from grinder',type:'number',default:100},
      {key:'ChemBenchSlotCount',label:'Chem Bench Slots',desc:'Slot count for Chemistry Bench',type:'number',default:1000},
      {key:'FabricatorSlotCount',label:'Fabricator Slots',desc:'Slot count for Fabricator',type:'number',default:1000},
      {key:'FridgeSlotCount',label:'Fridge Slots',desc:'Slot count for S+ Fridge',type:'number',default:1000},
      {key:'NannySlotCount',label:'Nanny Slots',desc:'Slot count for S+ Nanny',type:'number',default:300},
    ],
    tips:['Most servers use S+ for quality building experience','NoFoundationsRequired is great for creative/RP servers','Pull system range of 75 covers most base sizes'] },
  { id:'eco', name:"Eco's Mods", emoji:'🌲', workshopId:'880871931', category:'Decor',
    description:"Beautiful decorative trees, plants and garden decor. Multiple separate mods available.",
    iniSection:'[Eco_Mods]',
    settings:[
      {key:'PlantScaleMultiplier',label:'Plant Scale Multiplier',desc:'Size of placed plants',type:'number',default:1},
    ],
    tips:['Multiple separate workshop IDs — pick which you want','Popular on PvE and RP servers','Very performance friendly'] },
  { id:'redwoodsredone', name:'Awesome Teleporters', emoji:'⚡', workshopId:'889745138', category:'Utility',
    description:'Adds teleporter structures to instantly travel across your base or map.',
    iniSection:'[AwesomeTeleporters]',
    settings:[
      {key:'AllowGPS',label:'Allow GPS Teleport',desc:'Allow teleporting to GPS coordinates',type:'boolean',default:true},
      {key:'TeleportCooldown',label:'Cooldown (sec)',desc:'Cooldown between teleport uses',type:'number',default:0},
      {key:'MaxDistance',label:'Max Distance',desc:'Maximum teleport distance in foundations (0=unlimited)',type:'number',default:0},
    ],
    tips:['Set cooldown to prevent teleport spam in PvP','Unlimited range is common on PvE servers'] },
  { id:'spyglass', name:'Awesome SpyGlass', emoji:'🔭', workshopId:'1404697612', category:'Utility',
    description:'Enhanced spyglass that shows creature stats, wild level, and detailed info overlay.',
    iniSection:'[AwesomeSpyGlass]',
    settings:[
      {key:'AllowGPS',label:'Show GPS Coordinates',desc:'Display GPS coords in spyglass overlay',type:'boolean',default:true},
      {key:'AllowOutline',label:'Show Creature Outline',desc:'Highlight creatures through walls',type:'boolean',default:true},
      {key:'AllowPlayerTargeting',label:'Show Player Info',desc:'Display player info when targeting',type:'boolean',default:true},
      {key:'AllowCrateTargeting',label:'Show Crate Info',desc:'Display supply drop info',type:'boolean',default:true},
    ],
    tips:['Essential quality-of-life mod for seeing wild dino levels','Works for both server-side and client-side configuration'] },
  { id:'death_recovery', name:'Death Recovery Mod', emoji:'💀', workshopId:'566885854', category:'QoL',
    description:'Adds a death recovery item that lets you teleport back to your corpse or retrieve items.',
    iniSection:'[DeathRecovery]',
    settings:[
      {key:'RecoveryItem',label:'Give Recovery Item',desc:'Automatically give recovery item on death',type:'boolean',default:true},
      {key:'MaxRecoveries',label:'Max Recoveries',desc:'Times per life you can use recovery',type:'number',default:1},
    ],
    tips:['Great for PvE servers to reduce frustration','Combine with bUseCorpseLocator for full corpse system'] },
  { id:'ultrastacks', name:'Ultra Stacks', emoji:'📦', workshopId:'761535755', category:'QoL',
    description:'Dramatically increases default stack sizes for all resources and consumables.',
    iniSection:'[UltraStacks]',
    settings:[
      {key:'ResourceStackMultiplier',label:'Resource Stack ×',desc:'Multiplier on resource stack sizes',type:'number',default:100},
      {key:'AmmoStackMultiplier',label:'Ammo Stack ×',desc:'Multiplier on ammo stack sizes',type:'number',default:100},
      {key:'ConsumeableStackMultiplier',label:'Consumable Stack ×',desc:'Multiplier on food/medicine stacks',type:'number',default:100},
    ],
    tips:['100× is common for resource servers','Pairs well with ItemStackSizeMultiplier in GameUserSettings','Be careful with narcoberries and narcotics stacks in caves'] },
  { id:'kits', name:'ARK Kits', emoji:'🎁', workshopId:'761535755', category:'Economy',
    description:'Add custom item kits that players can redeem via command. Great for starter packages.',
    iniSection:'[ARKKits]',
    settings:[
      {key:'AllowKitCommands',label:'Enable Kit Commands',desc:'Allow players to use /kit command',type:'boolean',default:true},
      {key:'KitCooldown',label:'Kit Cooldown (sec)',desc:'Global cooldown between kit uses',type:'number',default:86400},
    ],
    tips:['Use starter kits to help new players','Daily kits keep players logging in','Configure multiple kits with different cooldowns'] },
  { id:'hg_stacking', name:'HG Stacking Mod', emoji:'📋', workshopId:'1213768623', category:'QoL',
    description:'Alternative stacking mod with weight adjustments. Very popular alternative to Ultra Stacks.',
    iniSection:'[HG_Stacking]',
    settings:[
      {key:'StackMultiplier',label:'Stack Multiplier',desc:'Global stack size multiplier',type:'number',default:100},
      {key:'WeightReduction',label:'Weight Reduction %',desc:'Weight reduction on stacked items',type:'number',default:50},
    ],
    tips:['Weight reduction makes inventory management easier','50% weight reduction is the most balanced setting'] },
];

const CATEGORIES_MOD = [...new Set(MODS.map(m => m.category))];

export default function ModSettings({ theme, onClose, onCopy }: Props) {
  const dark = theme === 'dark';
  const [selected, setSelected] = useState(MODS[0]);
  const [cat, setCat] = useState('All');
  const [localSettings, setLocalSettings] = useState<Record<string, string|number|boolean>>({});

  const filtered = MODS.filter(m => cat==='All' || m.category===cat);

  const generate = () => {
    const lines = [selected.iniSection];
    for (const s of selected.settings) {
      const val = localSettings[s.key] !== undefined ? localSettings[s.key] : s.default;
      lines.push(`${s.key}=${val}`);
    }
    return lines.join('\n');
  };

  const card = dark ? 'bg-gray-900 border-white/[0.06]' : 'bg-white border-gray-200';
  const lbl = dark ? 'text-gray-600' : 'text-gray-400';
  const inp = `border rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-orange-500 ${dark?'bg-gray-800/80 border-white/10 text-white':'bg-gray-50 border-gray-200 text-gray-900'}`;
  const btnBase = `text-xs font-semibold px-3 py-1.5 rounded-xl border transition-all ${dark?'border-white/10 bg-white/5 hover:bg-white/10 text-gray-300':'border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-600'}`;
  const btnA = `text-xs font-semibold px-3 py-1.5 rounded-xl border bg-orange-600 border-orange-400/30 text-white`;

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="cat-banner bg-gradient-to-r from-violet-700 to-purple-900 rounded-2xl p-5 border border-white/10 shadow-2xl flex items-center gap-4">
        <span className="text-4xl">🔌</span>
        <div className="flex-1">
          <h2 className="text-lg font-black text-white">Popular Mod Configuration</h2>
          <p className="text-xs text-white/60 mt-0.5">Configure popular Steam Workshop mods. Generates ready-to-paste INI sections for your Game.ini.</p>
        </div>
        <button onClick={onClose} className="text-white/50 hover:text-white text-xl w-9 h-9 flex items-center justify-center rounded-xl">×</button>
      </div>

      <div className="flex gap-2 flex-wrap">
        <button onClick={()=>setCat('All')} className={cat==='All'?btnA:btnBase}>All</button>
        {CATEGORIES_MOD.map(c=><button key={c} onClick={()=>setCat(c)} className={cat===c?btnA:btnBase}>{c}</button>)}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Mod list */}
        <div className={`${card} border rounded-2xl overflow-hidden`}>
          <div className="max-h-[60vh] overflow-y-auto divide-y divide-white/[0.03]">
            {filtered.map(m=>(
              <button key={m.id} onClick={()=>{setSelected(m);setLocalSettings({});}}
                className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors ${selected.id===m.id?(dark?'bg-orange-500/10':'bg-orange-50'):(dark?'hover:bg-white/[0.02]':'hover:bg-gray-50')}`}>
                <span className="text-2xl shrink-0">{m.emoji}</span>
                <div className="flex-1 min-w-0">
                  <div className={`text-xs font-bold truncate ${dark?'text-gray-200':'text-gray-800'}`}>{m.name}</div>
                  <div className={`text-[9px] ${lbl}`}>{m.category} · {m.workshopId}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Settings + output */}
        <div className="lg:col-span-2 space-y-3">
          <div className={`${card} border rounded-2xl p-4`}>
            <div className="flex items-start gap-3 mb-4">
              <span className="text-3xl">{selected.emoji}</span>
              <div className="flex-1">
                <h3 className="font-black text-lg">{selected.name}</h3>
                <div className={`text-[10px] mono mb-1 ${lbl}`}>Workshop ID: {selected.workshopId}</div>
                <p className={`text-xs ${lbl} leading-relaxed`}>{selected.description}</p>
              </div>
            </div>

            <div className={`text-[10px] font-black uppercase tracking-wider mb-3 ${lbl}`}>⚙️ Configuration Settings</div>
            <div className="space-y-2.5">
              {selected.settings.map(s=>{
                const val = localSettings[s.key] !== undefined ? localSettings[s.key] : s.default;
                return (
                  <div key={s.key} className={`flex items-center gap-3 p-3 rounded-xl ${dark?'bg-white/[0.02]':'bg-gray-50'}`}>
                    <div className="flex-1 min-w-0">
                      <div className={`text-xs font-semibold ${dark?'text-gray-200':'text-gray-800'}`}>{s.label}</div>
                      <div className={`text-[10px] ${lbl}`}>{s.desc}</div>
                    </div>
                    {s.type === 'boolean' ? (
                      <button onClick={()=>setLocalSettings(p=>({...p,[s.key]:!val}))}
                        className={`relative w-10 h-5 rounded-full transition-colors ${val?'bg-orange-500':'bg-gray-700'}`}>
                        <span className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${val?'translate-x-5':''}`}/>
                      </button>
                    ) : (
                      <input type={s.type} value={String(val)} onChange={e=>setLocalSettings(p=>({...p,[s.key]:s.type==='number'?Number(e.target.value):e.target.value}))} className={`w-20 text-center text-xs ${inp}`}/>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-4 space-y-2">
              <div className={`text-[10px] font-black uppercase tracking-wider ${lbl}`}>💡 Tips</div>
              {selected.tips.map((t,i)=>(
                <div key={i} className={`text-[11px] flex items-start gap-1.5 ${dark?'text-gray-400':'text-gray-600'}`}>
                  <span className="text-yellow-400 shrink-0">•</span>{t}
                </div>
              ))}
            </div>
          </div>

          {/* Generated output */}
          <div className={`${card} border rounded-2xl p-4`}>
            <div className="flex items-center justify-between mb-2">
              <div className={`text-[10px] font-black uppercase tracking-wider ${lbl}`}>📄 Generated INI for {selected.name}</div>
              <button onClick={()=>onCopy(generate(),`${selected.name} Config`)} className="text-xs font-bold px-3 py-1.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white transition-all">📋 Copy</button>
            </div>
            <pre className={`text-[11px] font-mono p-3 rounded-xl ${dark?'bg-gray-950 text-emerald-400':'bg-gray-50 text-emerald-700'}`}>{generate()}</pre>
            <div className={`text-[10px] mt-2 ${lbl}`}>Paste into your Game.ini file. Add mod Workshop ID ({selected.workshopId}) to GameUserSettings.ini under ActiveMods=</div>
          </div>
        </div>
      </div>
    </div>
  );
}
