import { useState, useMemo } from 'react';
import { ValuesMap } from '../data/settingsData';
import { Theme } from '../App';

interface Props { theme: Theme; values: ValuesMap; onChange: (k: string, v: string|number|boolean) => void; onClose: () => void; }

interface PerfSetting {
  key: string; label: string; desc: string;
  impact: 'high'|'medium'|'low'; type: 'server'|'client';
  safe: string|number|boolean; balanced: string|number|boolean; performance: string|number|boolean;
  isGood?: (v: string|number|boolean) => boolean;
}

const PERF_SETTINGS: PerfSetting[] = [
  { key:'DinoCountMultiplier', label:'Dino Count', desc:'Lower reduces CPU load from AI calculations significantly.', impact:'high', type:'server', safe:1, balanced:0.7, performance:0.5, isGood: v => Number(v) <= 1 },
  { key:'MaxTamedDinos', label:'Max Tamed Dinos', desc:'Each tamed dino requires AI updates every tick.', impact:'high', type:'server', safe:5500, balanced:3000, performance:1500, isGood: v => Number(v) <= 3000 },
  { key:'NPCNetworkStasisRangeScalePlayerCountStart', label:'NPC Stasis Start Players', desc:'When to start reducing NPC network range. Lower = better perf at fewer players.', impact:'medium', type:'server', safe:70, balanced:30, performance:15, isGood: v => Number(v) <= 50 },
  { key:'NPCNetworkStasisRangeScalePlayerCountEnd', label:'NPC Stasis End Players', desc:'Full NPC stasis range reduction threshold.', impact:'medium', type:'server', safe:120, balanced:60, performance:30, isGood: v => Number(v) <= 80 },
  { key:'NPCNetworkStasisRangeScalePercentEnd', label:'NPC Stasis Reduction %', desc:'How much to reduce NPC network range at max players. Higher = more perf.', impact:'medium', type:'server', safe:0.5, balanced:0.4, performance:0.3, isGood: v => Number(v) <= 0.5 },
  { key:'bUseOptimizedHarvestingHealth', label:'Optimized Harvesting', desc:'Enable to use faster harvest calculations.', impact:'low', type:'server', safe:true, balanced:true, performance:true, isGood: v => v === true },
  { key:'UseOptimizedHarvestingHealth', label:'Optimized Harvesting (alt)', desc:'Alternative key for optimized harvesting.', impact:'low', type:'server', safe:true, balanced:true, performance:true, isGood: v => v === true },
  { key:'DestroyUnconnectedWaterPipes', label:'Destroy Unconnected Pipes', desc:'Auto-cleanup reduces memory from orphaned structures.', impact:'low', type:'server', safe:false, balanced:true, performance:true, isGood: v => v === true },
  { key:'AutoSavePeriodMinutes', label:'Auto-Save Interval', desc:'Saving causes brief lag spikes. Less frequent = smoother gameplay.', impact:'medium', type:'server', safe:15, balanced:30, performance:60, isGood: v => Number(v) >= 20 },
  { key:'LimitNonPlayerDroppedItemsCount', label:'Dropped Item Count Limit', desc:'Limits items on ground to reduce rendering overhead.', impact:'medium', type:'server', safe:0, balanced:600, performance:300, isGood: v => Number(v) > 0 && Number(v) <= 1000 },
  { key:'LimitNonPlayerDroppedItemsRange', label:'Dropped Item Range', desc:'Radius for item count limiting.', impact:'low', type:'server', safe:0, balanced:1500, performance:750, isGood: v => Number(v) > 0 },
  { key:'GlobalCorpseDecompositionTimeMultiplier', label:'Corpse Decomp Speed', desc:'Faster corpse removal reduces persistent objects.', impact:'low', type:'server', safe:1, balanced:0.5, performance:0.3, isGood: v => Number(v) <= 0.8 },
  { key:'GlobalItemDecompositionTimeMultiplier', label:'Item Decomp Speed', desc:'Faster item decay reduces ground clutter.', impact:'low', type:'server', safe:1, balanced:0.5, performance:0.3, isGood: v => Number(v) <= 0.8 },
];

type Profile = 'safe'|'balanced'|'performance';

export default function PerformanceTuner({ theme, values, onChange, onClose }: Props) {
  const dark = theme === 'dark';
  const [applied, setApplied] = useState<Profile|null>(null);

  const applyProfile = (profile: Profile) => {
    for (const s of PERF_SETTINGS) {
      onChange(s.key, s[profile]);
    }
    setApplied(profile);
    setTimeout(() => setApplied(null), 2000);
  };

  const score = useMemo(() => {
    let good = 0;
    for (const s of PERF_SETTINGS) {
      const v = values[s.key];
      if (v !== undefined && s.isGood && s.isGood(v)) good++;
    }
    return Math.round((good / PERF_SETTINGS.length) * 100);
  }, [values]);

  const scoreColor = score >= 70 ? '#10b981' : score >= 40 ? '#f59e0b' : '#ef4444';

  const IMPACT_COLOR = { high:'text-red-400', medium:'text-yellow-400', low:'text-emerald-400' };
  const card = dark ? 'bg-gray-900 border-white/[0.06]' : 'bg-white border-gray-200';
  const lbl = dark ? 'text-gray-600' : 'text-gray-400';


  return (
    <div className="space-y-4 animate-fade-in">
      <div className="cat-banner bg-gradient-to-r from-lime-700 to-green-900 rounded-2xl p-5 border border-white/10 shadow-2xl flex items-center gap-4">
        <span className="text-4xl">🚀</span>
        <div className="flex-1">
          <h2 className="text-lg font-black text-white">Server Performance Tuner</h2>
          <p className="text-xs text-white/60 mt-0.5">Optimize your server settings for maximum performance. Apply preset profiles or tune individually.</p>
        </div>
        <div className="text-center shrink-0">
          <div className="text-3xl font-black" style={{color:scoreColor}}>{score}</div>
          <div className="text-[10px] text-white/50">Perf Score</div>
        </div>
        <button onClick={onClose} className="text-white/50 hover:text-white text-xl w-9 h-9 flex items-center justify-center rounded-xl">×</button>
      </div>

      {/* Score bar */}
      <div className={`${card} border rounded-2xl p-4`}>
        <div className="flex items-center justify-between mb-2">
          <span className={`text-xs font-bold ${lbl}`}>Performance Optimization Score</span>
          <span className="text-sm font-black" style={{color:scoreColor}}>{score}/100</span>
        </div>
        <div className={`h-3 rounded-full overflow-hidden ${dark?'bg-gray-800':'bg-gray-100'}`}>
          <div className="h-full rounded-full transition-all duration-1000" style={{width:`${score}%`,background:`linear-gradient(90deg,${scoreColor},${scoreColor}99)`}}/>
        </div>
        <p className={`text-[10px] mt-1.5 ${lbl}`}>{score>=70?'🟢 Well optimized':score>=40?'🟡 Moderate — room to improve':'🔴 High performance overhead detected'}</p>
      </div>

      {/* Profile buttons */}
      <div className="grid grid-cols-3 gap-3">
        {([['safe','🛡️','Safe Mode','Vanilla-like rates, maximum compatibility','from-blue-700 to-blue-900'],
           ['balanced','⚖️','Balanced','Good performance without sacrificing gameplay','from-orange-700 to-amber-900'],
           ['performance','🚀','Max Performance','Aggressive optimization for large servers','from-green-700 to-emerald-900']] as const).map(([p,emoji,label,desc,grad])=>(
          <button key={p} onClick={()=>applyProfile(p)}
            className={`relative p-4 rounded-2xl border text-left transition-all hover:scale-[1.02] overflow-hidden bg-gradient-to-br ${grad} border-white/10 shadow-xl`}>
            {applied===p && <div className="absolute inset-0 bg-emerald-500/30 flex items-center justify-center text-white font-black text-sm">Applied! ✅</div>}
            <div className="text-2xl mb-2">{emoji}</div>
            <div className="font-black text-white text-sm">{label}</div>
            <div className="text-[10px] text-white/60 mt-0.5">{desc}</div>
          </button>
        ))}
      </div>

      {/* Per-setting table */}
      <div className={`${card} border rounded-2xl overflow-hidden`}>
        <div className={`grid grid-cols-12 px-4 py-2.5 border-b text-[10px] font-black uppercase tracking-wider ${dark?'border-white/[0.05] bg-white/[0.02] text-gray-600':'border-gray-100 bg-gray-50 text-gray-400'}`}>
          <div className="col-span-4">Setting</div>
          <div className="col-span-2 text-center">Impact</div>
          <div className="col-span-2 text-center">Current</div>
          <div className="col-span-2 text-center">Balanced</div>
          <div className="col-span-2 text-center">Max Perf</div>
        </div>
        <div className="max-h-[50vh] overflow-y-auto divide-y divide-white/[0.03]">
          {PERF_SETTINGS.map(s=>{
            const cur = values[s.key];
            const curStr = cur !== undefined ? String(cur) : String(s.safe);
            const isOptimized = s.isGood && cur !== undefined && s.isGood(cur);
            return (
              <div key={s.key} className={`grid grid-cols-12 gap-2 items-center px-4 py-3 transition-colors ${dark?'hover:bg-white/[0.02]':'hover:bg-gray-50'}`}>
                <div className="col-span-4">
                  <div className={`text-xs font-semibold ${dark?'text-gray-300':'text-gray-700'}`}>{s.label}</div>
                  <div className={`text-[10px] ${lbl} leading-tight`}>{s.desc}</div>
                </div>
                <div className="col-span-2 text-center">
                  <span className={`text-[9px] font-black uppercase ${IMPACT_COLOR[s.impact]}`}>{s.impact}</span>
                </div>
                <div className="col-span-2 text-center">
                  <span className={`text-xs font-black mono px-2 py-0.5 rounded-lg ${isOptimized?(dark?'bg-emerald-500/15 text-emerald-400':'bg-emerald-50 text-emerald-600'):(dark?'bg-red-500/10 text-red-400':'bg-red-50 text-red-500')}`}>
                    {typeof cur==='boolean'?String(cur):(curStr||String(s.safe))}
                  </span>
                </div>
                <div className="col-span-2 text-center">
                  <button onClick={()=>onChange(s.key,s.balanced)} className={`text-[10px] font-bold px-2 py-0.5 rounded-lg transition-all ${dark?'bg-orange-500/10 hover:bg-orange-500/20 text-orange-400':'bg-orange-50 hover:bg-orange-100 text-orange-600'}`}>
                    {String(s.balanced)}
                  </button>
                </div>
                <div className="col-span-2 text-center">
                  <button onClick={()=>onChange(s.key,s.performance)} className={`text-[10px] font-bold px-2 py-0.5 rounded-lg transition-all ${dark?'bg-green-500/10 hover:bg-green-500/20 text-green-400':'bg-green-50 hover:bg-green-100 text-green-600'}`}>
                    {String(s.performance)}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className={`p-4 rounded-2xl border text-xs ${dark?'bg-blue-500/10 border-blue-500/20 text-blue-400':'bg-blue-50 border-blue-100 text-blue-600'}`}>
        💡 <strong>Pro Tips:</strong> Dino Count and Max Tamed Dinos have the biggest impact on server performance. NPC stasis settings help scale with player count automatically. Auto-save frequency causes brief lag — increase interval for smoother play.
      </div>
    </div>
  );
}
