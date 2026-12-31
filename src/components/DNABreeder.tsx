import { useState, useMemo, useCallback } from 'react';
import { ValuesMap } from '../data/settingsData';
import { Theme } from '../App';

interface Props { theme: Theme; values: ValuesMap; onClose: () => void; }

type Stat = 'hp'|'stam'|'oxy'|'food'|'wt'|'mel'|'spd';
const STAT_LABELS: Record<Stat,string> = { hp:'Health', stam:'Stamina', oxy:'Oxygen', food:'Food', wt:'Weight', mel:'Melee', spd:'Speed' };
const STAT_COLORS: Record<Stat,string> = { hp:'#ef4444', stam:'#eab308', oxy:'#06b6d4', food:'#f97316', wt:'#8b5cf6', mel:'#f97316', spd:'#22c55e' };
const STAT_ICONS: Record<Stat,string> = { hp:'❤️', stam:'⚡', oxy:'💨', food:'🍖', wt:'⚖️', mel:'⚔️', spd:'💨' };
const STATS: Stat[] = ['hp','stam','oxy','food','wt','mel','spd'];

interface Dino { id:string; name:string; gender:'M'|'F'; stats:Record<Stat,number>; mutations:Record<Stat,number>; totalMutations:number; generation:number; color?:string; }

const makeBlank = (id:string, name:string, gender:'M'|'F'): Dino => ({
  id, name, gender, generation:0, totalMutations:0, color:'',
  stats:{ hp:40, stam:40, oxy:40, food:40, wt:40, mel:40, spd:40 },
  mutations:{ hp:0, stam:0, oxy:0, food:0, wt:0, mel:0, spd:0 }
});

function statBarWidth(val:number): number { return Math.min(100, (val/100)*100); }

export default function DNABreeder({ theme, values, onClose }: Props) {
  const dark = theme === 'dark';
  const [male, setMale] = useState<Dino>(makeBlank('m1','Male Parent','M'));
  const [female, setFemale] = useState<Dino>(makeBlank('f1','Female Parent','F'));
  const [generation, setGeneration] = useState<Dino[]>([]);
  const [selectedOffspring, setSelectedOffspring] = useState<Dino|null>(null);
  const [mutChance, setMutChance] = useState(2.5);
  const [genCount, setGenCount] = useState(0);
  const [tab, setTab] = useState<'parents'|'breed'|'lineage'>('parents');

  const matureMult = Number(values.BabyMatureSpeedMultiplier ?? 1);
  const hatchMult = Number(values.EggHatchSpeedMultiplier ?? 1);

  const breed = useCallback(() => {
    const offspring: Dino[] = [];
    for(let i=0;i<6;i++){
      const stats = {} as Record<Stat,number>;
      const mutations = {} as Record<Stat,number>;
      let totalMut = male.totalMutations;
      
      for(const s of STATS){
        // Inherit best stat from either parent (55% from better, 45% from other)
        const better = male.stats[s] >= female.stats[s] ? male : female;
        const worse  = better === male ? female : male;
        const inherited = Math.random() < 0.55 ? better.stats[s] : worse.stats[s];
        const mut = male.mutations[s] + female.mutations[s];
        
        // Mutation chance per stat
        const hasMut = Math.random()*100 < mutChance && male.totalMutations < 20;
        const mutVal = hasMut ? Math.floor(Math.random()*3)+1 : 0;
        
        stats[s] = inherited + mutVal;
        mutations[s] = mut + mutVal;
        if(hasMut) totalMut++;
      }
      
      offspring.push({
        id: `g${genCount+1}_${i}`,
        name: `Gen ${genCount+1} Offspring ${i+1}`,
        gender: Math.random()<0.5?'M':'F',
        stats, mutations, totalMutations: totalMut,
        generation: genCount+1,
      });
    }
    setGeneration(offspring);
    setSelectedOffspring(null);
    setGenCount(g=>g+1);
  }, [male, female, mutChance, genCount]);

  const promoteToParent = (dino: Dino) => {
    if(dino.gender==='M') setMale({...dino,name:dino.name+'★'});
    else setFemale({...dino,name:dino.name+'★'});
    setSelectedOffspring(null);
  };

  const totalInherited = useMemo(()=>{
    if(!selectedOffspring) return 0;
    return STATS.reduce((a,s)=>a+selectedOffspring.stats[s],0);
  },[selectedOffspring]);

  const updateStat = (who:'M'|'F', stat:Stat, val:number) => {
    if(who==='M') setMale(p=>({...p,stats:{...p.stats,[stat]:val}}));
    else setFemale(p=>({...p,stats:{...p.stats,[stat]:val}}));
  };

  const card = dark?'bg-gray-900 border-white/[0.06]':'bg-white border-gray-200';
  const inp = `border rounded-xl px-2 py-1.5 text-xs text-center outline-none focus:border-orange-500 ${dark?'bg-gray-800/80 border-white/[0.08] text-white':'bg-gray-50 border-gray-200 text-gray-900'}`;
  const lbl = dark?'text-gray-600':'text-gray-400';
  const btnBase = `text-xs font-semibold px-3 py-1.5 rounded-xl border transition-all ${dark?'border-white/10 bg-white/5 hover:bg-white/10 text-gray-300':'border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-600'}`;
  const btnA = `text-xs font-semibold px-3 py-1.5 rounded-xl border bg-orange-600 border-orange-400/30 text-white`;

  function DinoCard({ dino, editable, who }: { dino:Dino; editable?:boolean; who?:'M'|'F' }) {
    return (
      <div className={`${card} border rounded-2xl p-4`}>
        <div className="flex items-center gap-2 mb-3">
          <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-black text-sm text-white ${dino.gender==='M'?'bg-blue-600':'bg-pink-600'}`}>{dino.gender}</div>
          {editable ? (
            <input value={dino.name} onChange={e=>who==='M'?setMale(p=>({...p,name:e.target.value})):setFemale(p=>({...p,name:e.target.value}))}
              className={`flex-1 font-bold text-sm bg-transparent border-b outline-none pb-0.5 ${dark?'border-white/20 text-white':'border-gray-300 text-gray-900'}`}/>
          ) : (
            <div className="flex-1 font-bold text-sm truncate">{dino.name}</div>
          )}
          <span className={`text-[9px] px-1.5 py-0.5 rounded-full border font-bold ${dark?'bg-white/5 border-white/10 text-gray-500':'bg-gray-100 border-gray-200 text-gray-400'}`}>
            Gen {dino.generation} · 🧬{dino.totalMutations}
          </span>
        </div>
        <div className="space-y-2">
          {STATS.map(s=>(
            <div key={s} className="flex items-center gap-2">
              <span className="text-sm w-5 text-center">{STAT_ICONS[s]}</span>
              <span className={`text-[10px] w-10 font-medium ${lbl}`}>{STAT_LABELS[s]}</span>
              <div className={`flex-1 h-1.5 rounded-full overflow-hidden ${dark?'bg-gray-800':'bg-gray-100'}`}>
                <div className="h-full rounded-full transition-all bar-fill" style={{width:statBarWidth(dino.stats[s])+'%',background:STAT_COLORS[s]}}/>
              </div>
              {editable && who ? (
                <input type="number" value={dino.stats[s]} min={0} max={100} onChange={e=>updateStat(who,s,Number(e.target.value))} className={`w-12 ${inp}`}/>
              ) : (
                <span className="text-xs font-black w-8 text-right" style={{color:STAT_COLORS[s]}}>{dino.stats[s]}</span>
              )}
              {dino.mutations[s]>0 && <span className="text-[9px] text-violet-400 font-bold w-8">+{dino.mutations[s]}🧬</span>}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="cat-banner bg-gradient-to-r from-pink-700 to-violet-900 rounded-2xl p-5 border border-white/10 shadow-2xl flex items-center gap-4">
        <span className="text-4xl animate-breathe">🧬</span>
        <div className="flex-1">
          <h2 className="text-lg font-black text-white">DNA Breeding Simulator</h2>
          <p className="text-xs text-white/60 mt-0.5">Simulate ARK breeding genetics. Set parent stats, breed, select best offspring, and repeat to stack mutations.</p>
          <div className="flex gap-3 mt-1.5 text-[10px] text-white/40">
            <span>Mature: {matureMult}×</span><span>Hatch: {hatchMult}×</span>
            <span>Mut Chance: {mutChance}%</span>
            <span>Generation: {genCount}</span>
          </div>
        </div>
        <button onClick={onClose} className="text-white/50 hover:text-white text-xl w-9 h-9 flex items-center justify-center rounded-xl">×</button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 items-center">
        {(['parents','breed','lineage'] as const).map(t=>(
          <button key={t} onClick={()=>setTab(t)} className={tab===t?btnA:btnBase}>
            {t==='parents'?'👫 Set Parents':t==='breed'?'🥚 Breed & Select':'📊 Analysis'}
          </button>
        ))}
        <div className="flex-1"/>
        <label className={`flex items-center gap-2 text-xs ${lbl}`}>
          Mutation chance: 
          <input type="range" min={0} max={10} step={0.1} value={mutChance} onChange={e=>setMutChance(Number(e.target.value))}
            className="w-20" style={{background:`linear-gradient(to right,#8b5cf6 ${mutChance*10}%,#1e293b ${mutChance*10}%)`}}/>
          <span className="font-bold text-violet-400 w-8">{mutChance}%</span>
        </label>
      </div>

      {tab==='parents' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <DinoCard dino={male} editable who="M"/>
          <DinoCard dino={female} editable who="F"/>
        </div>
      )}

      {tab==='breed' && (
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <button onClick={breed}
              className="flex-1 py-3 rounded-2xl bg-gradient-to-r from-pink-600 to-violet-600 hover:from-pink-500 hover:to-violet-500 text-white font-black text-sm shadow-xl shadow-pink-900/30 transition-all active:scale-[.98]">
              🥚 Breed Next Generation (Gen {genCount+1})
            </button>
          </div>

          {generation.length > 0 && (
            <>
              <div className={`text-[10px] font-black uppercase tracking-wider ${lbl}`}>Generation {genCount} Offspring — Click to select, then promote to parent</div>
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                {generation.map(dino=>(
                  <div key={dino.id}
                    onClick={()=>setSelectedOffspring(d=>d?.id===dino.id?null:dino)}
                    className={`cursor-pointer rounded-2xl border p-3 transition-all hover:scale-[1.02] ${selectedOffspring?.id===dino.id?(dark?'border-orange-500/50 bg-orange-500/10':'border-orange-300 bg-orange-50'):`${card} hover:border-white/10`}`}>
                    <div className="flex items-center gap-2 mb-2">
                      <div className={`w-6 h-6 rounded-lg text-white text-xs font-black flex items-center justify-center ${dino.gender==='M'?'bg-blue-600':'bg-pink-600'}`}>{dino.gender}</div>
                      <span className={`text-xs font-bold ${dark?'text-gray-300':'text-gray-700'}`}>{dino.name}</span>
                      {dino.totalMutations > male.totalMutations && <span className="text-[9px] text-violet-400 font-bold ml-auto">🧬NEW</span>}
                    </div>
                    <div className="flex gap-1">
                      {STATS.map(s=>(
                        <div key={s} className="flex-1 flex flex-col items-center gap-0.5">
                          <div className={`w-full h-6 rounded-lg overflow-hidden ${dark?'bg-gray-800':'bg-gray-100'} flex items-end`}>
                            <div className="w-full rounded-b-lg" style={{height:statBarWidth(dino.stats[s])+'%',background:STAT_COLORS[s],minHeight:'10%'}}/>
                          </div>
                          <span className="text-[9px] font-mono" style={{color:STAT_COLORS[s]}}>{dino.stats[s]}</span>
                        </div>
                      ))}
                    </div>
                    {dino.totalMutations > 0 && (
                      <div className="text-[9px] text-violet-400 mt-1.5 font-bold text-center">🧬 {dino.totalMutations} total mutations</div>
                    )}
                  </div>
                ))}
              </div>

              {selectedOffspring && (
                <div className={`${card} border rounded-2xl p-4 flex items-start gap-4`}>
                  <div className="flex-1"><DinoCard dino={selectedOffspring}/></div>
                  <div className="flex flex-col gap-2 shrink-0">
                    <button onClick={()=>promoteToParent(selectedOffspring)}
                      className="text-xs font-bold px-4 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white transition-all">
                      ⬆️ Promote to {selectedOffspring.gender==='M'?'Male':'Female'} Parent
                    </button>
                    <div className={`text-[10px] ${lbl} text-center`}>Total stat pts: <strong className={dark?'text-gray-300':'text-gray-700'}>{totalInherited}</strong></div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {tab==='lineage' && (
        <div className={`${card} border rounded-2xl p-4`}>
          <div className={`text-[10px] font-black uppercase tracking-wider mb-4 ${lbl}`}>📊 Breeding Statistics</div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className={`text-[10px] font-bold mb-2 ${lbl}`}>Current Parents</div>
              {[male,female].map(p=>(
                <div key={p.id} className={`mb-2 p-3 rounded-xl ${dark?'bg-white/[0.03]':'bg-gray-50'}`}>
                  <div className={`font-bold text-xs mb-1 ${dark?'text-gray-300':'text-gray-700'}`}>{p.name} ({p.gender})</div>
                  <div className={`text-[10px] ${lbl}`}>Total stats: {STATS.reduce((a,s)=>a+p.stats[s],0)} · Mutations: {p.totalMutations}</div>
                </div>
              ))}
            </div>
            <div>
              <div className={`text-[10px] font-bold mb-2 ${lbl}`}>Generation Progress</div>
              <div className={`p-3 rounded-xl ${dark?'bg-white/[0.03]':'bg-gray-50'}`}>
                <div className="text-2xl font-black text-pink-400">{genCount}</div>
                <div className={`text-[10px] ${lbl}`}>Generations bred</div>
                <div className="text-sm font-black text-violet-400 mt-1">{Math.max(male.totalMutations,female.totalMutations)}</div>
                <div className={`text-[10px] ${lbl}`}>Max mutations on parents</div>
                <div className={`text-[11px] mt-2 ${lbl}`}>Recommended: stack mutations on male side until 20, keeping clean females (0 mutations) for breeding.</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
