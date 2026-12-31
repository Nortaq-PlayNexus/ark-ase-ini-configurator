import { useState, useMemo } from 'react';
import { ValuesMap } from '../data/settingsData';
import { Theme } from '../App';

interface Props { theme: Theme; values: ValuesMap; onClose: () => void; }

interface StatPoint { stat: string; icon: string; color: string; key: string; }

const STATS: StatPoint[] = [
  {stat:'Health', icon:'❤️', color:'#ef4444', key:'hp'},
  {stat:'Stamina', icon:'⚡', color:'#eab308', key:'stam'},
  {stat:'Oxygen', icon:'💨', color:'#06b6d4', key:'oxy'},
  {stat:'Food', icon:'🍖', color:'#f97316', key:'food'},
  {stat:'Weight', icon:'⚖️', color:'#8b5cf6', key:'wt'},
  {stat:'Melee', icon:'⚔️', color:'#ef4444', key:'mel'},
  {stat:'Speed', icon:'💨', color:'#10b981', key:'spd'},
];

interface Parent {
  name: string;
  stats: Record<string, number>;
  mutations: number;
  gender: 'M' | 'F';
}

function makeParent(name: string, gender: 'M'|'F'): Parent {
  return { name, gender, mutations: 0, stats: Object.fromEntries(STATS.map(s=>[s.key, 20])) };
}

function StatBar({val, max, color}: {val:number; max:number; color:string}) {
  const pct = Math.min(100, (val/max)*100);
  return (
    <div className="h-1.5 w-full rounded-full bg-gray-800 overflow-hidden">
      <div className="h-full rounded-full transition-all" style={{width:`${pct}%`, background:color}}/>
    </div>
  );
}

export default function BreedingPlanner({ theme, values, onClose }: Props) {
  const dark = theme === 'dark';
  const [male, setMale] = useState<Parent>(makeParent('Male 1','M'));
  const [female, setFemale] = useState<Parent>(makeParent('Female 1','F'));
  const [tab, setTab] = useState<'parents'|'offspring'|'timers'>('parents');

  const matureMult = Number(values.BabyMatureSpeedMultiplier ?? 1);
  const hatchMult = Number(values.EggHatchSpeedMultiplier ?? 1);
  const cuddleInterval = Number(values.BabyCuddleIntervalMultiplier ?? 1);
  const imprintAmount = Number(values.BabyImprintAmountMultiplier ?? 1);

  const offspring = useMemo(() => {
    const result: Record<string, {val:number;from:'M'|'F'|'mut';prob:number}> = {};
    for (const s of STATS) {
      const mv = male.stats[s.key], fv = female.stats[s.key];
      const best = Math.max(mv, fv);
      const fromDad = mv >= fv;
      const mutChance = 0.025; // ~2.5% per stat
      result[s.key] = { val: best, from: fromDad?'M':'F', prob: 55 };
      if (Math.random() < mutChance) result[s.key].from = 'mut';
    }
    return result;
  }, [male, female]);

  const maxStat = useMemo(() => Math.max(...Object.values(offspring).map(o=>o.val), 1), [offspring]);

  // Breeding timers (Rex example scaled)
  const timers = useMemo(() => {
    const baseHatch = 5 * 60; // Rex: 5hr hatch in minutes
    const baseMature = 26 * 24 * 60; // Rex: 26 day mature in minutes
    const baseCuddle = 8 * 60; // Rex: 8hr cuddle


    const fmt = (min: number) => {
      if (min < 1) return `${Math.round(min*60)}s`;
      if (min < 60) return `${Math.round(min)}m`;
      if (min < 1440) return `${(min/60).toFixed(1)}h`;
      return `${(min/1440).toFixed(1)}d`;
    };

    return {
      hatch: fmt(baseHatch / hatchMult),
      matureTotal: fmt(baseMature / matureMult),
      matureBaby: fmt(baseMature * 0.1 / matureMult),
      matureJuvenile: fmt(baseMature * 0.5 / matureMult),
      matureAdolescent: fmt(baseMature * 0.4 / matureMult),
      cuddleWindow: fmt(baseCuddle * cuddleInterval),
      cuddlesFor100: Math.max(1, Math.ceil(100 / Math.max(1, imprintAmount * 100))),
    };
  }, [matureMult, hatchMult, cuddleInterval, imprintAmount]);

  const updateStat = (who: 'M'|'F', key: string, val: number) => {
    if (who==='M') setMale(p=>({...p, stats:{...p.stats,[key]:val}}));
    else setFemale(p=>({...p, stats:{...p.stats,[key]:val}}));
  };

  const card = dark ? 'bg-gray-900 border-white/[0.06]' : 'bg-white border-gray-200';
  const inp = `border rounded-xl px-2 py-1.5 text-xs text-center focus:outline-none focus:border-orange-500 mono ${dark?'bg-gray-800/80 border-white/10 text-white':'bg-gray-50 border-gray-200 text-gray-900'}`;
  const label = dark ? 'text-gray-600' : 'text-gray-400';
  const btnBase = `text-xs font-semibold px-3 py-1.5 rounded-xl border transition-all ${dark?'border-white/10 bg-white/5 hover:bg-white/10 text-gray-300':'border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-600'}`;
  const btnActive = `text-xs font-semibold px-3 py-1.5 rounded-xl border bg-orange-600 border-orange-400/30 text-white`;

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="cat-banner bg-gradient-to-r from-pink-700 to-rose-900 rounded-2xl p-5 border border-white/10 shadow-2xl flex items-center gap-4">
        <span className="text-4xl">🧬</span>
        <div className="flex-1">
          <h2 className="text-lg font-black text-white">Breeding Planner</h2>
          <p className="text-xs text-white/60 mt-0.5">Plan breeding pairs, preview offspring stats and calculate baby timers based on your server multipliers.</p>
        </div>
        <button onClick={onClose} className="text-white/50 hover:text-white text-xl w-9 h-9 flex items-center justify-center rounded-xl">×</button>
      </div>

      {/* Rates display */}
      <div className={`${card} border rounded-2xl p-3 flex flex-wrap gap-3`}>
        <div className={`text-[10px] font-black uppercase tracking-wider self-center ${label}`}>Your Breeding Rates:</div>
        {[
          {k:'Mature Speed',v:matureMult,color:'#ec4899'},{k:'Hatch Speed',v:hatchMult,color:'#f97316'},
          {k:'Cuddle Interval',v:cuddleInterval,color:'#8b5cf6'},{k:'Imprint Amount',v:imprintAmount,color:'#10b981'}
        ].map(({k,v,color})=>(
          <div key={k} className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl ${dark?'bg-white/[0.03]':'bg-gray-50'}`}>
            <span className="text-[10px] font-black" style={{color}}>{v}×</span>
            <span className={`text-[10px] ${label}`}>{k}</span>
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        {(['parents','offspring','timers'] as const).map(t=>(
          <button key={t} onClick={()=>setTab(t)} className={tab===t?btnActive:btnBase}>
            {t==='parents'?'👫 Parents':t==='offspring'?'🥚 Offspring':'⏱️ Timers'}
          </button>
        ))}
      </div>

      {tab==='parents' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {([{parent:male,set:setMale,who:'M' as 'M',color:'#3b82f6'},{parent:female,set:setFemale,who:'F' as 'F',color:'#ec4899'}]).map(({parent,set,who,color})=>(
            <div key={who} className={`${card} border rounded-2xl p-4`}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center text-white font-black text-sm" style={{background:color}}>{who}</div>
                <input value={parent.name} onChange={e=>set(p=>({...p,name:e.target.value}))}
                  className={`flex-1 text-sm font-bold px-3 py-1.5 rounded-xl border focus:outline-none focus:border-orange-500 ${dark?'bg-transparent border-white/[0.06] text-gray-200':'bg-transparent border-gray-200 text-gray-800'}`}/>
                <div className="flex items-center gap-1">
                  <span className={`text-[10px] ${label}`}>Muts:</span>
                  <input type="number" value={parent.mutations} min={0} max={20} onChange={e=>set(p=>({...p,mutations:Number(e.target.value)}))} className={`w-12 ${inp}`}/>
                </div>
              </div>
              <div className="space-y-2.5">
                {STATS.map(s=>(
                  <div key={s.key} className="flex items-center gap-3">
                    <span className="text-sm w-5 text-center shrink-0">{s.icon}</span>
                    <span className={`text-[11px] w-14 shrink-0 font-medium ${dark?'text-gray-400':'text-gray-600'}`}>{s.stat}</span>
                    <StatBar val={parent.stats[s.key]} max={100} color={s.color}/>
                    <input type="number" value={parent.stats[s.key]} min={0} max={100} step={1}
                      onChange={e=>updateStat(who,s.key,Number(e.target.value))}
                      className={`w-14 ${inp}`}/>
                    <span className={`text-[10px] ${label} w-16 shrink-0`}>Lvl {parent.stats[s.key]}</span>
                  </div>
                ))}
              </div>
              <div className={`mt-3 flex items-center justify-between text-[10px] ${label}`}>
                <span>Total Stat Points: <strong className={dark?'text-gray-300':'text-gray-700'}>{Object.values(parent.stats).reduce((a,b)=>a+b,0)}</strong></span>
                <span>Mutations: <strong className="text-violet-400">{parent.mutations}</strong></span>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab==='offspring' && (
        <div className={`${card} border rounded-2xl p-4`}>
          <h3 className={`text-xs font-black uppercase tracking-wider mb-4 ${label}`}>🥚 Best Possible Offspring</h3>
          <div className={`text-[11px] mb-4 px-3 py-2 rounded-xl ${dark?'bg-blue-500/10 border border-blue-500/20 text-blue-400':'bg-blue-50 border border-blue-100 text-blue-600'}`}>
            💡 Each stat has ~55% chance from the better parent. Mutation chance ~2.5% per stat per breed.
          </div>
          <div className="space-y-3">
            {STATS.map(s=>{
              const mv = male.stats[s.key], fv = female.stats[s.key];
              const best = Math.max(mv, fv);
              const fromLabel = mv > fv ? `From ${male.name} ♂` : fv > mv ? `From ${female.name} ♀` : 'Equal chance';
              return (
                <div key={s.key} className={`p-3 rounded-xl border ${dark?'bg-white/[0.02] border-white/[0.05]':'bg-gray-50 border-gray-100'}`}>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-lg shrink-0">{s.icon}</span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className={`text-xs font-bold ${dark?'text-gray-300':'text-gray-700'}`}>{s.stat}</span>
                        <div className="flex items-center gap-2">
                          <span className={`text-[10px] ${dark?'text-gray-600':'text-gray-400'}`}>{fromLabel}</span>
                          <span className="text-sm font-black" style={{color:s.color}}>{best}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-2 rounded-full bg-gray-800 overflow-hidden">
                          <div className="h-full rounded-full" style={{width:`${(best/maxStat)*100}%`, background:s.color}}/>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2 justify-end">
                    <span className={`text-[9px] px-2 py-0.5 rounded-full ${dark?'bg-blue-500/10 text-blue-400':'bg-blue-50 text-blue-600'}`}>♂ {mv}</span>
                    <span className={`text-[9px] px-2 py-0.5 rounded-full ${dark?'bg-pink-500/10 text-pink-400':'bg-pink-50 text-pink-600'}`}>♀ {fv}</span>
                    <span className={`text-[9px] px-2 py-0.5 rounded-full ${dark?'bg-green-500/10 text-green-400':'bg-green-50 text-green-600'}`}>Best: {best}</span>
                  </div>
                </div>
              );
            })}
          </div>
          <div className={`mt-4 p-3 rounded-xl border ${dark?'bg-violet-500/10 border-violet-500/20':'bg-violet-50 border-violet-100'}`}>
            <div className="text-xs font-black text-violet-400 mb-1">🧬 Mutation Chance</div>
            <div className={`text-[11px] ${dark?'text-gray-400':'text-gray-600'}`}>
              ~2.5% chance per stat per breed. Current mutations: ♂{male.mutations} ♀{female.mutations}. Max beneficial: 20 per side.
            </div>
          </div>
        </div>
      )}

      {tab==='timers' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className={`${card} border rounded-2xl p-4`}>
            <h3 className={`text-xs font-black uppercase tracking-wider mb-4 ${label}`}>⏱️ Baby Timers (Rex example)</h3>
            <div className="space-y-2.5">
              {[
                {l:'🥚 Egg Hatch Time',v:timers.hatch,color:'#f97316'},
                {l:'👶 Baby Phase (0-10%)',v:timers.matureBaby,color:'#ec4899'},
                {l:'🧒 Juvenile Phase (10-50%)',v:timers.matureJuvenile,color:'#8b5cf6'},
                {l:'🧑 Adolescent Phase (50-100%)',v:timers.matureAdolescent,color:'#3b82f6'},
                {l:'⏰ Total Mature Time',v:timers.matureTotal,color:'#10b981',bold:true},
              ].map(({l,v,color,bold})=>(
                <div key={l} className={`flex items-center justify-between px-3 py-2.5 rounded-xl ${dark?'bg-white/[0.03]':'bg-gray-50'} ${bold?`border ${dark?'border-orange-500/30':'border-orange-200'}`:''}`}>
                  <span className={`text-xs ${bold?'font-bold':'font-medium'} ${dark?'text-gray-300':'text-gray-700'}`}>{l}</span>
                  <span className={`text-sm font-black`} style={{color}}>{v}</span>
                </div>
              ))}
            </div>
          </div>
          <div className={`${card} border rounded-2xl p-4`}>
            <h3 className={`text-xs font-black uppercase tracking-wider mb-4 ${label}`}>💞 Imprint Info</h3>
            <div className="space-y-2.5">
              {[
                {l:'💬 Cuddle Window',v:timers.cuddleWindow,color:'#ec4899'},
                {l:'🎯 Cuddles for 100% Imprint',v:`${timers.cuddlesFor100}×`,color:'#10b981'},
                {l:'📈 % per Cuddle',v:`${Math.min(100,imprintAmount*100).toFixed(1)}%`,color:'#8b5cf6'},
              ].map(({l,v,color})=>(
                <div key={l} className={`flex items-center justify-between px-3 py-2.5 rounded-xl ${dark?'bg-white/[0.03]':'bg-gray-50'}`}>
                  <span className={`text-xs font-medium ${dark?'text-gray-300':'text-gray-700'}`}>{l}</span>
                  <span className="text-sm font-black" style={{color}}>{v}</span>
                </div>
              ))}
            </div>
            <div className={`mt-4 p-3 rounded-xl text-xs ${dark?'bg-yellow-500/10 border border-yellow-500/20 text-yellow-400':'bg-yellow-50 border border-yellow-200 text-yellow-700'}`}>
              💡 With {matureMult}× mature speed + {cuddleInterval}× cuddle interval, babies need {timers.cuddlesFor100} cuddles in {timers.matureTotal}.
            </div>
            <div className={`mt-2 p-3 rounded-xl text-xs ${dark?'bg-blue-500/10 border border-blue-500/20 text-blue-400':'bg-blue-50 border border-blue-200 text-blue-600'}`}>
              💡 Set BabyImprintAmountMultiplier to ensure 1-2 cuddles = 100% imprint for fast breeding servers.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
