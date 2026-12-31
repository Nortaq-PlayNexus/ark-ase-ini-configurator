import { useState, useMemo } from 'react';
import { ValuesMap } from '../data/settingsData';
import { Theme } from '../App';

interface Props { theme: Theme; values: ValuesMap; onClose: () => void; }

const STATS = [
  { key:'hp',    label:'Health',        icon:'❤️',  color:'#ef4444', base:100,   incPerLvl:10,   suffix:'HP' },
  { key:'stam',  label:'Stamina',       icon:'⚡',  color:'#eab308', base:100,   incPerLvl:10,   suffix:'Stamina' },
  { key:'oxy',   label:'Oxygen',        icon:'💨',  color:'#06b6d4', base:150,   incPerLvl:20,   suffix:'O₂' },
  { key:'food',  label:'Food',          icon:'🍖',  color:'#f97316', base:1900,  incPerLvl:90,   suffix:'Food' },
  { key:'water', label:'Water',         icon:'💧',  color:'#3b82f6', base:1200,  incPerLvl:60,   suffix:'Water' },
  { key:'wt',    label:'Weight',        icon:'⚖️',  color:'#8b5cf6', base:85,    incPerLvl:10,   suffix:'kg' },
  { key:'mel',   label:'Melee',         icon:'⚔️',  color:'#f97316', base:100,   incPerLvl:5,    suffix:'%' },
  { key:'spd',   label:'Move Speed',    icon:'💨',  color:'#10b981', base:100,   incPerLvl:1.5,  suffix:'%' },
  { key:'fort',  label:'Fortitude',     icon:'🛡️',  color:'#6366f1', base:0,     incPerLvl:2,    suffix:'Fortitude' },
  { key:'craft', label:'Crafting',      icon:'🔧',  color:'#84cc16', base:100,   incPerLvl:10,   suffix:'%' },
];

export default function StatCalculator({ theme, values, onClose }: Props) {
  const dark = theme === 'dark';
  const [target, setTarget] = useState<'player'|'tamed'>('player');
  const [levels, setLevels] = useState<Record<string, number>>(Object.fromEntries(STATS.map(s=>[s.key,0])));
  const [wildLevel, setWildLevel] = useState(150);
  const [imprintPct, setImprintPct] = useState(100);
  const [tameEffect, setTameEffect] = useState(99);

  // Read multipliers from current config
  const statMults: Record<string, number> = {};
  for (const s of STATS) {
    const multKey = target === 'player' ? `PerLevelStatsMultiplier_Player[${STATS.indexOf(STATS.find(x=>x.key===s.key)!)}]` : `PerLevelStatsMultiplier_DinoTamed[${STATS.indexOf(STATS.find(x=>x.key===s.key)!)}]`;
    statMults[s.key] = Number(values[multKey] ?? 1);
  }

  const baseStatMults: Record<string, number> = {};
  for (let i = 0; i < STATS.length; i++) {
    const mk = `PlayerBaseStatMultipliers[${i}]`;
    baseStatMults[STATS[i].key] = Number(values[mk] ?? 1);
  }

  const calc = useMemo(() => {
    return STATS.map(s => {
      const baseMult = baseStatMults[s.key] ?? 1;
      const lvlMult = statMults[s.key] ?? 1;
      const pts = levels[s.key] ?? 0;

      let val: number;
      if (target === 'player') {
        const base = s.base * baseMult;
        val = base + (s.incPerLvl * lvlMult * pts);
      } else {
        // Tamed dino: wild stat + tame bonus + level points
        const wildBase = s.base * (1 + 0.2 * (wildLevel - 1));
        const tameBonus = wildBase * (tameEffect / 100) * 0.5;
        const imprintBonus = target === 'tamed' && imprintPct > 0 ? (wildBase + tameBonus) * (imprintPct / 100) * 0.2 : 0;
        val = wildBase + tameBonus + imprintBonus + (s.incPerLvl * lvlMult * pts * (wildBase / 100));
      }

      return { ...s, value: Math.round(val * 10) / 10, points: pts };
    });
  }, [levels, target, wildLevel, imprintPct, tameEffect, statMults, baseStatMults]);

  const totalPoints = Object.values(levels).reduce((a,b)=>a+b,0);
  const maxPoints = target === 'player' ? 104 : 88; // approx player max

  const card = dark ? 'bg-gray-900 border-white/[0.06]' : 'bg-white border-gray-200';
  const lbl = dark ? 'text-gray-600' : 'text-gray-400';
  const inp = `border rounded-xl px-2 py-1.5 text-xs text-center focus:outline-none focus:border-orange-500 ${dark?'bg-gray-800/80 border-white/10 text-white':'bg-gray-50 border-gray-200 text-gray-900'}`;
  const btnBase = `text-xs font-semibold px-3 py-1.5 rounded-xl border transition-all ${dark?'border-white/10 bg-white/5 hover:bg-white/10 text-gray-300':'border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-600'}`;
  const btnA = `text-xs font-semibold px-3 py-1.5 rounded-xl border bg-orange-600 border-orange-400/30 text-white`;

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="cat-banner bg-gradient-to-r from-blue-700 to-indigo-900 rounded-2xl p-5 border border-white/10 shadow-2xl flex items-center gap-4">
        <span className="text-4xl">📊</span>
        <div className="flex-1">
          <h2 className="text-lg font-black text-white">Stat Calculator</h2>
          <p className="text-xs text-white/60 mt-0.5">Calculate final stats for players and tamed dinos based on your server's multipliers. Shows real in-game values.</p>
        </div>
        <button onClick={onClose} className="text-white/50 hover:text-white text-xl w-9 h-9 flex items-center justify-center rounded-xl">×</button>
      </div>

      {/* Mode + Options */}
      <div className={`${card} border rounded-2xl p-4 space-y-3`}>
        <div className="flex gap-2">
          <button onClick={()=>setTarget('player')} className={target==='player'?btnA:btnBase}>👤 Player Stats</button>
          <button onClick={()=>setTarget('tamed')} className={target==='tamed'?btnA:btnBase}>🦕 Tamed Dino Stats</button>
        </div>
        {target==='tamed' && (
          <div className="flex flex-wrap gap-4">
            <label className={`flex items-center gap-2 text-xs ${lbl}`}>
              Wild Level:
              <input type="number" value={wildLevel} min={1} max={300} onChange={e=>setWildLevel(Number(e.target.value))} className={`w-16 ${inp}`}/>
            </label>
            <label className={`flex items-center gap-2 text-xs ${lbl}`}>
              Tame Effectiveness:
              <input type="number" value={tameEffect} min={0} max={100} onChange={e=>setTameEffect(Number(e.target.value))} className={`w-16 ${inp}`}/>%
            </label>
            <label className={`flex items-center gap-2 text-xs ${lbl}`}>
              Imprint %:
              <input type="number" value={imprintPct} min={0} max={100} onChange={e=>setImprintPct(Number(e.target.value))} className={`w-16 ${inp}`}/>%
            </label>
          </div>
        )}
        <div className={`flex items-center gap-3 text-xs ${lbl}`}>
          <span>Points Used: <strong className={totalPoints>maxPoints?'text-red-400':'text-orange-400'}>{totalPoints}</strong> / ~{maxPoints}</span>
          <button onClick={()=>setLevels(Object.fromEntries(STATS.map(s=>[s.key,0])))} className={btnBase}>Reset All</button>
        </div>
      </div>

      {/* Stat rows */}
      <div className={`${card} border rounded-2xl overflow-hidden`}>
        <div className={`grid grid-cols-12 gap-2 px-4 py-2.5 border-b text-[10px] font-black uppercase tracking-wider ${dark?'border-white/[0.05] bg-white/[0.02] text-gray-600':'border-gray-100 bg-gray-50 text-gray-400'}`}>
          <div className="col-span-3">Stat</div>
          <div className="col-span-2 text-center">Points</div>
          <div className="col-span-4">Distribution</div>
          <div className="col-span-3 text-right">Final Value</div>
        </div>
        {calc.map(s=>{
          const pct = Math.min(100, (s.points / 40) * 100);
          return (
            <div key={s.key} className={`grid grid-cols-12 gap-3 items-center px-4 py-3 border-b last:border-0 ${dark?'border-white/[0.03]':'border-gray-50'}`}>
              <div className="col-span-3 flex items-center gap-2">
                <span className="text-lg">{s.icon}</span>
                <span className={`text-xs font-semibold ${dark?'text-gray-300':'text-gray-700'}`}>{s.label}</span>
              </div>
              <div className="col-span-2 flex items-center justify-center gap-1">
                <button onClick={()=>setLevels(p=>({...p,[s.key]:Math.max(0,(p[s.key]||0)-1)}))} className={`w-5 h-5 rounded text-xs flex items-center justify-center font-bold ${dark?'bg-gray-700 hover:bg-gray-600':'bg-gray-200 hover:bg-gray-300'}`}>−</button>
                <input type="number" value={s.points} min={0} max={100} onChange={e=>setLevels(p=>({...p,[s.key]:Math.max(0,Number(e.target.value))}))} className={`w-10 ${inp}`}/>
                <button onClick={()=>setLevels(p=>({...p,[s.key]:(p[s.key]||0)+1}))} className={`w-5 h-5 rounded text-xs flex items-center justify-center font-bold ${dark?'bg-gray-700 hover:bg-gray-600':'bg-gray-200 hover:bg-gray-300'}`}>+</button>
              </div>
              <div className="col-span-4">
                <div className={`h-2 rounded-full overflow-hidden ${dark?'bg-gray-800':'bg-gray-100'}`}>
                  <div className="h-full rounded-full transition-all" style={{width:`${pct}%`,background:s.color}}/>
                </div>
              </div>
              <div className="col-span-3 text-right">
                <span className="text-sm font-black" style={{color:s.color}}>{s.value.toLocaleString()}</span>
                <span className={`text-[10px] ml-1 ${lbl}`}>{s.suffix}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Summary */}
      <div className={`${card} border rounded-2xl p-4`}>
        <div className={`text-xs font-black uppercase tracking-wider mb-3 ${lbl}`}>Your Server Multipliers Applied</div>
        <div className="flex flex-wrap gap-2">
          {STATS.slice(0,6).map((s,i)=>{
            const mk = target==='player' ? `PerLevelStatsMultiplier_Player[${i}]` : `PerLevelStatsMultiplier_DinoTamed[${i}]`;
            const mult = Number(values[mk] ?? 1);
            return (
              <div key={s.key} className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl ${dark?'bg-white/[0.03]':'bg-gray-50'}`}>
                <span className="text-sm">{s.icon}</span>
                <span className={`text-[10px] ${lbl}`}>{s.label}:</span>
                <span className="text-[10px] font-black" style={{color:mult!==1?s.color:(dark?'#4b5563':'#9ca3af')}}>{mult}×</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
