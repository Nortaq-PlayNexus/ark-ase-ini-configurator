import { useState } from 'react';
import { ValuesMap } from '../data/settingsData';
import { Theme } from '../App';

interface Props { theme: Theme; values: ValuesMap; onChange: (k: string, v: string|number|boolean) => void; onClose: () => void; }

interface TribeConfig {
  name: string; size: number; pvp: boolean; orp: boolean; orpDelay: number;
  alliances: boolean; maxAlliances: number; maxTribesPerAlliance: number;
  tribeLog: boolean; tameLimit: number; personalTameLimit: number;
  tribeLogs: number; nameChangeCooldown: number; friendlyFire: boolean;
  war: boolean; warCancel: boolean;
}

const PRESETS_TRIBE: Record<string, { label: string; emoji: string; desc: string; config: Partial<TribeConfig> }> = {
  solo:  { label:'Solo/Duo', emoji:'👤', desc:'Small groups, forgiving settings', config:{ size:2, orp:true, orpDelay:600, alliances:false, tameLimit:3000, personalTameLimit:500 } },
  small: { label:'Small Tribe', emoji:'👥', desc:'6-man cap, popular competitive format', config:{ size:6, orp:true, orpDelay:900, alliances:false, tameLimit:3000, personalTameLimit:150 } },
  mega:  { label:'Mega Tribe', emoji:'🏰', desc:'Unrestricted large servers', config:{ size:0, orp:false, orpDelay:900, alliances:true, tameLimit:10000, personalTameLimit:0 } },
  pve:   { label:'PvE Community', emoji:'🌱', desc:'PvE with tribe wars optional', config:{ size:0, pvp:false, orp:false, alliances:true, friendlyFire:false, war:true, warCancel:true } },
  rp:    { label:'Roleplay', emoji:'🧙', desc:'RP settings with tribe size limits', config:{ size:10, pvp:false, orp:false, alliances:true, tameLimit:500 } },
};

export default function TribeManager({ theme, values, onChange, onClose }: Props) {
  const dark = theme === 'dark';
  const [appliedPreset, setAppliedPreset] = useState<string | null>(null);

  const apply = (key: string) => {
    const p = PRESETS_TRIBE[key];
    if (!p) return;
    const { config } = p;
    if (config.size !== undefined) onChange('MaxNumberOfPlayersInTribe', config.size);
    if (config.pvp !== undefined) onChange('ServerPVE', !config.pvp);
    if (config.orp !== undefined) onChange('PreventOfflinePvP', config.orp);
    if (config.orpDelay !== undefined) onChange('PreventOfflinePvPInterval', config.orpDelay);
    if (config.alliances !== undefined) onChange('PreventTribeAlliances', !config.alliances);
    if (config.tameLimit !== undefined) onChange('MaxTamedDinos', config.tameLimit);
    if (config.personalTameLimit !== undefined) onChange('MaxPersonalTamedDinos', config.personalTameLimit);
    if (config.friendlyFire !== undefined) onChange('bDisableFriendlyFire', !config.friendlyFire);
    if (config.war !== undefined) onChange('bPvEAllowTribeWar', config.war);
    if (config.warCancel !== undefined) onChange('bPvEAllowTribeWarCancel', config.warCancel);
    setAppliedPreset(key);
    setTimeout(() => setAppliedPreset(null), 2000);
  };

  const cur = (k: string, def: number | boolean) => values[k] !== undefined ? values[k] : def;
  const card = dark ? 'bg-gray-900 border-white/[0.06]' : 'bg-white border-gray-200';
  const lbl = dark ? 'text-gray-600' : 'text-gray-400';
  const inp = `border rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-orange-500 ${dark?'bg-gray-800/80 border-white/10 text-white':'bg-gray-50 border-gray-200 text-gray-900'}`;
  const toggle = (k: string) => (
    <button onClick={() => onChange(k, !cur(k, false))}
      className={`relative w-10 h-5 rounded-full transition-colors ${cur(k,false)?'bg-orange-500':'bg-gray-700'}`}>
      <span className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${cur(k,false)?'translate-x-5':''}`}/>
    </button>
  );

  const SETTINGS: {group:string; items:{key:string; label:string; desc:string; type:'toggle'|'number'; default:number|boolean; min?:number; max?:number}[]}[] = [
    { group:'👥 Tribe Size & Structure', items:[
      {key:'MaxNumberOfPlayersInTribe', label:'Max Tribe Size', desc:'Maximum players in one tribe. 0 = unlimited.', type:'number', default:0, min:0, max:500},
      {key:'TribeNameChangeCooldown', label:'Name Change Cooldown (min)', desc:'Minutes before a tribe can rename.', type:'number', default:15, min:0, max:10080},
      {key:'MaxTribeLogs', label:'Max Tribe Log Entries', desc:'How many events stored in tribe log.', type:'number', default:100, min:10, max:10000},
      {key:'PreventTribeAlliances', label:'Prevent Alliances', desc:'Disable the alliance system entirely.', type:'toggle', default:false},
    ]},
    { group:'🤝 Alliances', items:[
      {key:'MaxAlliancesPerTribe', label:'Max Alliances per Tribe', desc:'How many alliances a tribe can join. 0 = unlimited.', type:'number', default:0, min:0, max:20},
      {key:'MaxTribesPerAlliance', label:'Max Tribes per Alliance', desc:'Maximum tribes in one alliance.', type:'number', default:0, min:0, max:50},
    ]},
    { group:'🛡️ PvP & Protection', items:[
      {key:'ServerPVE', label:'PvE Mode', desc:'Enable PvE — players cannot harm each other.', type:'toggle', default:false},
      {key:'PreventOfflinePvP', label:'Offline Raid Protection', desc:'Protect tribes when all members offline.', type:'toggle', default:false},
      {key:'PreventOfflinePvPInterval', label:'ORP Delay (sec)', desc:'Seconds after logout before ORP activates.', type:'number', default:900, min:0, max:7200},
      {key:'bIncreasePvPRespawnInterval', label:'PvP Respawn Penalty', desc:'Respawn delay increases with deaths.', type:'toggle', default:false},
    ]},
    { group:'⚔️ Combat Rules', items:[
      {key:'bDisableFriendlyFire', label:'Disable Friendly Fire (PvP)', desc:'Tribe members cannot damage each other.', type:'toggle', default:false},
      {key:'bPvEDisableFriendlyFire', label:'Disable Friendly Fire (PvE)', desc:'Prevent friendly fire in PvE mode.', type:'toggle', default:false},
      {key:'bPvEAllowTribeWar', label:'Allow Tribe Wars (PvE)', desc:'Tribes can declare war in PvE.', type:'toggle', default:true},
      {key:'bPvEAllowTribeWarCancel', label:'Allow War Cancellation', desc:'Tribes can cancel declared wars.', type:'toggle', default:false},
    ]},
    { group:'🦕 Tame Limits', items:[
      {key:'MaxTamedDinos', label:'Global Tame Limit', desc:'Total tamed dinos allowed on the map.', type:'number', default:5500, min:100, max:20000},
      {key:'MaxPersonalTamedDinos', label:'Personal Tame Limit', desc:'Tamed dinos per tribe/player. 0 = use global only.', type:'number', default:0, min:0, max:1000},
    ]},
  ];

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="cat-banner bg-gradient-to-r from-blue-700 to-indigo-900 rounded-2xl p-5 border border-white/10 shadow-2xl flex items-center gap-4">
        <span className="text-4xl">🏛️</span>
        <div className="flex-1">
          <h2 className="text-lg font-black text-white">Tribe & PvP Manager</h2>
          <p className="text-xs text-white/60 mt-0.5">Configure all tribe rules, PvP protection, alliances, and tame limits from one place.</p>
        </div>
        <button onClick={onClose} className="text-white/50 hover:text-white text-xl w-9 h-9 flex items-center justify-center rounded-xl">×</button>
      </div>

      {/* Presets */}
      <div className={`${card} border rounded-2xl p-4`}>
        <div className={`text-xs font-black uppercase tracking-wider mb-3 ${lbl}`}>⚡ Quick Setup Presets</div>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {Object.entries(PRESETS_TRIBE).map(([k,p])=>(
            <button key={k} onClick={()=>apply(k)}
              className={`flex flex-col items-center gap-1.5 p-3 rounded-2xl border transition-all hover:scale-[1.03] ${appliedPreset===k?'bg-emerald-500/10 border-emerald-500/30':'border-white/[0.06] bg-white/[0.02] hover:border-orange-400/30 hover:bg-orange-500/5'}`}>
              <span className="text-2xl">{p.emoji}</span>
              <span className={`text-[10px] font-bold text-center leading-tight ${dark?'text-gray-400':'text-gray-600'}`}>{p.label}</span>
              <span className={`text-[9px] text-center ${lbl}`}>{p.desc}</span>
              {appliedPreset===k && <span className="text-[9px] text-emerald-400 font-bold">Applied!</span>}
            </button>
          ))}
        </div>
      </div>

      {/* Settings groups */}
      {SETTINGS.map(group=>(
        <div key={group.group} className={`${card} border rounded-2xl p-4`}>
          <div className={`text-xs font-black uppercase tracking-wider mb-4 ${lbl}`}>{group.group}</div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            {group.items.map(item=>(
              <div key={item.key} className={`flex items-center gap-3 p-3 rounded-xl ${dark?'bg-white/[0.02]':'bg-gray-50'}`}>
                <div className="flex-1 min-w-0">
                  <div className={`text-xs font-semibold ${dark?'text-gray-200':'text-gray-800'}`}>{item.label}</div>
                  <div className={`text-[10px] ${lbl}`}>{item.desc}</div>
                </div>
                {item.type === 'toggle' ? (
                  toggle(item.key)
                ) : (
                  <input type="number" value={Number(cur(item.key, item.default))}
                    min={item.min} max={item.max}
                    onChange={e=>onChange(item.key, Number(e.target.value))}
                    className={`w-20 text-center text-xs ${inp}`}/>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
