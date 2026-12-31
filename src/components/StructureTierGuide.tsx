import { useState } from 'react';
import { Theme } from '../App';

interface Props { theme: Theme; onClose: () => void; }

interface Tier { name: string; emoji: string; color: string; gradient: string; hp: number; resistance: number; unlockLevel: number; resources: string[]; pros: string[]; cons: string[]; dmgFrom: Record<string,string>; }

const TIERS: Tier[] = [
  { name:'Thatch', emoji:'🌾', color:'#d97706', gradient:'from-yellow-700 to-amber-800',
    hp:1000, resistance:0, unlockLevel:2,
    resources:['Thatch','Wood','Fiber'],
    pros:['Very cheap','Fast to build','Good starter shelter'],
    cons:['Extremely weak','Burns easily','No protection from weather'],
    dmgFrom:{Player:'100%',Dino:'100%',Explosive:'100%',Fire:'200%'} },
  { name:'Wood', emoji:'🪵', color:'#92400e', gradient:'from-amber-800 to-stone-800',
    hp:10000, resistance:0, unlockLevel:5,
    resources:['Wood','Thatch','Fiber'],
    pros:['Cheap and fast','Good early defense','Easy to repair'],
    cons:['Burns from fire','Weak to Rexes/Gigas','Weak vs explosives'],
    dmgFrom:{Player:'50%',Raptor:'100%',Rex:'100%',Fire:'300%',Explosive:'100%'} },
  { name:'Adobe', emoji:'🧱', color:'#b45309', gradient:'from-orange-800 to-amber-900',
    hp:12000, resistance:0, unlockLevel:5,
    resources:['Clay','Wood','Thatch'],
    pros:['Temperature regulation','Scorched Earth native','Resists heat'],
    cons:['Scorched Earth DLC only','Not much stronger than wood','Limited availability'],
    dmgFrom:{Player:'50%',Fire:'100%',Explosive:'100%'} },
  { name:'Stone', emoji:'🪨', color:'#64748b', gradient:'from-slate-600 to-slate-800',
    hp:50000, resistance:0, unlockLevel:15,
    resources:['Stone','Wood','Thatch'],
    pros:['Dino-resistant (most dinos)','Good mid-game base','Fire resistant'],
    cons:['Weak to explosives','Vulnerable to Gigas','Heavy weight'],
    dmgFrom:{Player:'25%',Raptor:'0%',Rex:'0%',Giga:'100%',C4:'100%',Rocket:'100%'} },
  { name:'Greenhouse', emoji:'🌿', color:'#065f46', gradient:'from-emerald-700 to-teal-800',
    hp:3000, resistance:0, unlockLevel:40,
    resources:['Crystal','Metal Ingot','Wood','Cementing Paste'],
    pros:['200% crop growth buff','Unique mechanic','Beautiful aesthetic'],
    cons:['Weak structure','Crystal-expensive','Only useful for farming'],
    dmgFrom:{Player:'100%',Dino:'100%',Explosive:'100%'} },
  { name:'Metal', emoji:'⚙️', color:'#64748b', gradient:'from-gray-600 to-gray-800',
    hp:200000, resistance:0, unlockLevel:35,
    resources:['Metal Ingot','Cementing Paste','Polymer','Wood'],
    pros:['Excellent durability','Rocket resistant (mostly)','Industry standard'],
    cons:['C4/Rockets still work','Expensive to build','Heavy weight'],
    dmgFrom:{Player:'10%',Raptor:'0%',Rex:'0%',Giga:'0%',C4:'100%',Rocket:'100%',Tek:'100%'} },
  { name:'Tek', emoji:'🔵', color:'#06b6d4', gradient:'from-cyan-600 to-blue-800',
    hp:600000, resistance:0, unlockLevel:0,
    resources:['Metal Ingot','Crystal','Element','Polymer','Black Pearl'],
    pros:['Highest HP','Most resilient','Tek aesthetic','Bullet resistant'],
    cons:['Extremely expensive','Requires boss completion','Still weak to Tek weapons'],
    dmgFrom:{Player:'5%',Dino:'0%',C4:'50%',Rocket:'50%',TekRifle:'200%'} },
];

const STRUCTURE_TYPES = [
  { name:'Foundation', emoji:'🏗️', desc:'Base anchor. Prevents other structures from decaying.' },
  { name:'Wall', emoji:'🧱', desc:'Standard wall panel. Connects to foundations and ceilings.' },
  { name:'Ceiling', emoji:'🪟', desc:'Floor/roof panel. Needed for multi-story builds.' },
  { name:'Door/Doorframe', emoji:'🚪', desc:'Entry point. Doorframes hold the door.' },
  { name:'Ramp', emoji:'📐', desc:'Inclined surface for elevation changes.' },
  { name:'Pillar', emoji:'🏛️', desc:'Vertical support. Extends foundation privilege.' },
  { name:'Hatchframe', emoji:'🕳️', desc:'Vertical access point. Used with ladders.' },
  { name:'Trapdoor', emoji:'🚿', desc:'Closeable hatch. Opens/closes like a door.' },
  { name:'Window', emoji:'🪟', desc:'Transparent wall variant. For visibility.' },
  { name:'Fence Foundation', emoji:'🔒', desc:'Linear foundation for walls/fences.' },
];

export default function StructureTierGuide({ theme, onClose }: Props) {
  const dark = theme === 'dark';
  const [selected, setSelected] = useState<Tier>(TIERS[2]);


  const card = dark ? 'bg-gray-900 border-white/[0.06]' : 'bg-white border-gray-200';
  const lbl = dark ? 'text-gray-600' : 'text-gray-400';

  return (
    <div className="space-y-4 animate-fade-in">
      <div className={`cat-banner bg-gradient-to-r ${selected.gradient} rounded-2xl p-5 border border-white/10 shadow-2xl transition-all duration-500`}>
        <div className="relative z-10 flex items-center gap-4">
          <span className="text-5xl animate-breathe">{selected.emoji}</span>
          <div className="flex-1">
            <h1 className="text-2xl font-black text-white">{selected.name} Structures</h1>
            <div className="flex items-center gap-3 mt-1">
              <span className="text-xs bg-black/25 text-white/70 px-2.5 py-1 rounded-full font-bold">❤️ {selected.hp.toLocaleString()} HP</span>
              <span className="text-xs bg-black/25 text-white/70 px-2.5 py-1 rounded-full font-bold">📖 Unlock Lvl {selected.unlockLevel}</span>
            </div>
          </div>
          <button onClick={onClose} className="text-white/50 hover:text-white text-xl w-9 h-9 flex items-center justify-center rounded-xl">×</button>
        </div>
      </div>

      {/* Tier selector */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {TIERS.map(t => (
          <button key={t.name} onClick={() => setSelected(t)}
            className={`shrink-0 flex flex-col items-center gap-1.5 px-4 py-3 rounded-2xl border transition-all hover:scale-[1.05] ${selected.name===t.name?`bg-gradient-to-b ${t.gradient} border-white/20 shadow-lg`:`${card} hover:border-white/10`}`}>
            <span className="text-2xl">{t.emoji}</span>
            <span className={`text-[10px] font-bold ${selected.name===t.name?'text-white':(dark?'text-gray-400':'text-gray-600')}`}>{t.name}</span>
            <span className={`text-[9px] ${selected.name===t.name?'text-white/60':lbl}`}>{t.hp>=100000?`${(t.hp/1000).toFixed(0)}k`:`${(t.hp/1000).toFixed(1)}k`} HP</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Info */}
        <div className={`${card} border rounded-2xl p-4 space-y-4`}>
          <div>
            <div className={`text-[10px] font-black uppercase tracking-wider mb-2 ${lbl}`}>📦 Resources Required</div>
            <div className="flex flex-wrap gap-1.5">
              {selected.resources.map(r => <span key={r} className={`text-xs px-2.5 py-1 rounded-xl border font-medium ${dark?'bg-orange-500/10 border-orange-500/20 text-orange-400':'bg-orange-50 border-orange-200 text-orange-700'}`}>{r}</span>)}
            </div>
          </div>
          <div>
            <div className={`text-[10px] font-black uppercase tracking-wider mb-2 ${lbl}`}>✅ Advantages</div>
            {selected.pros.map((p,i) => <div key={i} className={`flex items-start gap-2 text-xs mb-1 ${dark?'text-gray-300':'text-gray-700'}`}><span className="text-emerald-400 shrink-0">+</span>{p}</div>)}
          </div>
          <div>
            <div className={`text-[10px] font-black uppercase tracking-wider mb-2 ${lbl}`}>❌ Disadvantages</div>
            {selected.cons.map((c,i) => <div key={i} className={`flex items-start gap-2 text-xs mb-1 ${dark?'text-gray-300':'text-gray-700'}`}><span className="text-red-400 shrink-0">−</span>{c}</div>)}
          </div>
        </div>

        {/* Damage resistance */}
        <div className={`${card} border rounded-2xl p-4`}>
          <div className={`text-[10px] font-black uppercase tracking-wider mb-3 ${lbl}`}>💥 Damage Received From</div>
          <div className="space-y-2">
            {Object.entries(selected.dmgFrom).map(([src, pct]) => {
              const num = parseInt(pct);
              const color = num === 0 ? '#10b981' : num <= 25 ? '#22c55e' : num <= 100 ? '#f59e0b' : '#ef4444';
              return (
                <div key={src} className="flex items-center gap-3">
                  <span className={`text-[11px] w-20 font-semibold ${dark?'text-gray-400':'text-gray-600'}`}>{src}</span>
                  <div className={`flex-1 h-2 rounded-full overflow-hidden ${dark?'bg-gray-800':'bg-gray-100'}`}>
                    <div className="h-full rounded-full transition-all bar-fill" style={{width:Math.min(100,num)+'%', background:color}}/>
                  </div>
                  <span className="text-xs font-black w-10 text-right" style={{color}}>{pct}</span>
                </div>
              );
            })}
          </div>
          <div className={`mt-3 text-[10px] ${lbl}`}>
            <span className="text-emerald-400">0%</span> = immune · <span className="text-yellow-400">100%</span> = full · <span className="text-red-400">&gt;100%</span> = bonus damage
          </div>
        </div>

        {/* HP comparison chart + structure types */}
        <div className="space-y-3">
          <div className={`${card} border rounded-2xl p-4`}>
            <div className={`text-[10px] font-black uppercase tracking-wider mb-3 ${lbl}`}>📊 HP Comparison (all tiers)</div>
            {TIERS.map(t => {
              const pct = (t.hp / 600000) * 100;
              const isSelected = t.name === selected.name;
              return (
                <div key={t.name} className="flex items-center gap-2 mb-1.5">
                  <span className="text-sm w-5">{t.emoji}</span>
                  <span className={`text-[10px] w-16 font-medium truncate ${isSelected?(dark?'text-white':'text-gray-900'):(dark?'text-gray-500':'text-gray-400')}`}>{t.name}</span>
                  <div className={`flex-1 h-2 rounded-full ${dark?'bg-gray-800':'bg-gray-100'} overflow-hidden`}>
                    <div className="h-full rounded-full" style={{width:pct+'%',background:isSelected?t.color:'rgba(148,163,184,0.3)',transition:'width 0.6s ease'}}/>
                  </div>
                  <span className={`text-[9px] font-mono w-10 text-right ${isSelected?(dark?'text-gray-200':'text-gray-700'):(dark?'text-gray-700':'text-gray-300')}`}>
                    {t.hp>=100000?`${(t.hp/1000).toFixed(0)}k`:`${(t.hp/1000).toFixed(1)}k`}
                  </span>
                </div>
              );
            })}
          </div>
          <div className={`${card} border rounded-2xl p-4`}>
            <div className={`text-[10px] font-black uppercase tracking-wider mb-2 ${lbl}`}>🏗️ Structure Types</div>
            <div className="space-y-1.5 max-h-44 overflow-y-auto">
              {STRUCTURE_TYPES.map(s => (
                <div key={s.name} className={`flex items-start gap-2 text-xs ${dark?'text-gray-400':'text-gray-600'}`}>
                  <span className="shrink-0">{s.emoji}</span>
                  <div><strong className={dark?'text-gray-300':'text-gray-700'}>{s.name}:</strong> {s.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
