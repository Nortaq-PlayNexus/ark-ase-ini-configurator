import { useState } from 'react';
import { ValuesMap } from '../data/settingsData';
import { Theme } from '../App';

interface Props { theme: Theme; values: ValuesMap; onClose: () => void; }

type CalcMode = 'tame'|'imprint'|'xp'|'weight'|'damage'|'generator';

const XP_SOURCES = [
  {name:'Kill Raptor',base:4},{name:'Kill Rex',base:35},{name:'Kill Carno',base:12},
  {name:'Kill Giga',base:150},{name:'Craft Simple',base:2},{name:'Craft Advanced',base:10},
  {name:'Harvest',base:1},{name:'Explorer Note',base:100},{name:'Custom…',base:0},
];

function fmt(n:number, dp=1){ return n>=1e6?`${(n/1e6).toFixed(dp)}M`:n>=1e3?`${(n/1e3).toFixed(dp)}k`:n.toFixed(dp); }
function fmtTime(min:number){ if(min<1)return`${Math.round(min*60)}s`; if(min<60)return`${min.toFixed(1)}m`; if(min<1440)return`${(min/60).toFixed(1)}h`; return`${(min/1440).toFixed(1)}d`; }

function Result({label,value,unit='',color='#f97316',sub=''}:{label:string;value:string|number;unit?:string;color?:string;sub?:string}){
  return(
    <div style={{background:'rgba(255,255,255,0.03)',border:'1px solid rgba(255,255,255,0.06)',borderRadius:16,padding:16}}>
      <div style={{fontSize:10,fontWeight:800,textTransform:'uppercase',letterSpacing:'0.1em',color:'#6b7280',marginBottom:4}}>{label}</div>
      <div style={{fontSize:22,fontWeight:900,color}} className="tabular-nums">{typeof value==='number'?fmt(value):value}<span style={{fontSize:12,fontWeight:500,color:'#6b7280',marginLeft:4}}>{unit}</span></div>
      {sub&&<div style={{fontSize:10,color:'#4b5563',marginTop:2}}>{sub}</div>}
    </div>
  );
}

export default function ARKCalc({ theme, values, onClose }: Props) {
  const dark = theme === 'dark';
  const [mode, setMode] = useState<CalcMode>('tame');

  // Tame inputs
  const [tameTorpor, setTameTorpor] = useState(5000);
  const [tameFood, setTameFood] = useState(50);
  const [tameQtyFood, setTameQtyFood] = useState(15);
  // Imprint
  const [matureTime, setMatureTime] = useState(60);
  // XP
  const [xpSource, setXpSource] = useState(0);
  const [customXp, setCustomXp] = useState(10);
  const [currentLevel, setCurrentLevel] = useState(50);
  const [targetLevel, setTargetLevel] = useState(105);
  // Weight
  const [itemWeight, setItemWeight] = useState(1);
  const [itemCount, setItemCount] = useState(100);
  const [weightStat, setWeightStat] = useState(85);
  // Damage
  const [baseDmg, setBaseDmg] = useState(100);
  const [meleePct, setMeleePct] = useState(300);
  const [saddle, setSaddle] = useState(80);
  const [imprintBuff, setImprintBuff] = useState(true);
  // Generator
  const [genRadius, setGenRadius] = useState(10);
  const [deviceCount, setDeviceCount] = useState(5);
  const [elementPerHour, setElementPerHour] = useState(1);

  const xpMult = Number(values.XPMultiplier ?? 1);
  const tamingMult = Number(values.TamingSpeedMultiplier ?? 1);
  const imprAmt = Number(values.BabyImprintAmountMultiplier ?? 1);
  const cuddleInterval = Number(values.BabyCuddleIntervalMultiplier ?? 1);
  const weightMult = Number(values['PerLevelStatsMultiplier_Player[7]'] ?? 1);

  // All calculations inline — no complex union return type
  const tameResults = { feedingsNeeded: Math.ceil(tameTorpor/tameFood), narcotics: Math.ceil((tameTorpor/tameFood)*2.5), totalFood: Math.ceil(tameQtyFood*(tameTorpor/tameFood)), timeMin: fmtTime(tameTorpor/(tameTorpor*0.015*tamingMult)*60) };
  const impResults = { cuddlesNeeded: Math.ceil(100/(imprAmt*10)), cuddleMin: fmtTime(480*cuddleInterval), canFull: (Math.ceil(100/(imprAmt*10))*480*cuddleInterval) <= (matureTime*60), totalImpMin: Math.ceil(100/(imprAmt*10))*480*cuddleInterval, matureActualMin: matureTime*60 };
  const xpPerAction = (XP_SOURCES[xpSource].base||customXp)*xpMult; const xpNeeded = (targetLevel-currentLevel)*currentLevel*100*1.3; const xpResults = { perAction: xpPerAction, totalNeeded: xpNeeded, actions: Math.ceil(xpNeeded/xpPerAction) };
  const baseWeight=85; const wPerLvl=10*weightMult; const curMax=baseWeight+weightStat*wPerLvl; const totalW=itemWeight*itemCount; const wResults = { totalW, curMax, pct:(totalW/curMax)*100, levelsNeeded: totalW>curMax?Math.ceil((totalW-curMax)/wPerLvl):0, fits:totalW<=curMax };
  const finalDmg=baseDmg*(meleePct/100)*(saddle>0?(1-saddle/100):1)*(imprintBuff?1.3:1); const dmgResults = { finalDmg: Math.round(finalDmg), dps: Math.round(finalDmg*2) };
  const genArea=Math.round(Math.PI*genRadius*genRadius); const genResults = { area:genArea, diameter:genRadius*2, perDay:elementPerHour*24, consumption:deviceCount*elementPerHour };

  const card = dark?'bg-gray-900 border-white/[0.06]':'bg-white border-gray-200';
  const inp = `border rounded-xl px-3 py-2 text-sm outline-none focus:border-orange-500 ${dark?'bg-gray-800/80 border-white/[0.08] text-white':'bg-gray-50 border-gray-200 text-gray-900'}`;
  const lbl = dark?'text-gray-500':'text-gray-400';

  const MODES: {id:CalcMode;icon:string;label:string}[] = [
    {id:'tame',icon:'🦖',label:'Tame'},{id:'imprint',icon:'💞',label:'Imprint'},
    {id:'xp',icon:'⭐',label:'XP'},{id:'weight',icon:'⚖️',label:'Weight'},
    {id:'damage',icon:'⚔️',label:'Damage'},{id:'generator',icon:'⚡',label:'Generator'},
  ];

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="cat-banner bg-gradient-to-r from-cyan-700 to-blue-900 rounded-2xl p-5 border border-white/10 shadow-2xl flex items-center gap-4">
        <span className="text-4xl animate-breathe">🧮</span>
        <div className="flex-1">
          <h2 className="text-lg font-black text-white">ARK Multi-Calculator</h2>
          <p className="text-xs text-white/60 mt-0.5">Taming, imprinting, XP, weight, damage & generator — all using your server multipliers.</p>
        </div>
        <button onClick={onClose} className="text-white/50 hover:text-white text-xl w-9 h-9 flex items-center justify-center rounded-xl">×</button>
      </div>

      {/* Multipliers bar */}
      <div className={`${card} border rounded-2xl p-3 flex flex-wrap gap-2`}>
        <span className={`text-[10px] font-black uppercase tracking-wider self-center ${lbl}`}>Server rates:</span>
        {[{k:'Taming',v:tamingMult,c:'#10b981'},{k:'XP',v:xpMult,c:'#f97316'},{k:'Imprint Amt',v:imprAmt,c:'#ec4899'},{k:'Cuddle',v:cuddleInterval,c:'#8b5cf6'},{k:'Weight/lvl',v:weightMult,c:'#3b82f6'}].map(({k,v,c})=>(
          <div key={k} className={`flex items-center gap-1 px-2 py-1 rounded-xl ${dark?'bg-white/[0.03]':'bg-gray-50'}`}>
            <span className="text-[10px] font-black" style={{color:c}}>{v}×</span>
            <span className={`text-[10px] ${lbl}`}>{k}</span>
          </div>
        ))}
      </div>

      {/* Mode selector */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
        {MODES.map(m=>(
          <button key={m.id} onClick={()=>setMode(m.id)}
            className={`flex flex-col items-center gap-1.5 py-3 rounded-2xl border transition-all hover:scale-[1.03] ${mode===m.id?'bg-orange-600/15 border-orange-500/30 text-orange-400':`${card} hover:border-white/10 ${dark?'text-gray-500':'text-gray-500'}`}`}>
            <span className="text-2xl">{m.icon}</span>
            <span className={`text-[10px] font-bold ${mode===m.id?'text-orange-400':(dark?'text-gray-500':'text-gray-500')}`}>{m.label}</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Inputs */}
        <div className={`${card} border rounded-2xl p-4 space-y-3`}>
          <div className={`text-[10px] font-black uppercase tracking-wider ${lbl}`}>⚙️ Input Values</div>

          {mode==='tame' && <>
            <label className={`flex flex-col gap-1 text-xs font-bold ${lbl}`}>Creature Torpor Pool<input type="number" value={tameTorpor} onChange={e=>setTameTorpor(Number(e.target.value))} className={`${inp} mt-1`}/></label>
            <label className={`flex flex-col gap-1 text-xs font-bold ${lbl}`}>Torpor per Food Item (Narcoberry=7.5, Narcotic=40)<input type="number" value={tameFood} onChange={e=>setTameFood(Number(e.target.value))} className={`${inp} mt-1`}/></label>
            <label className={`flex flex-col gap-1 text-xs font-bold ${lbl}`}>Food Items per Stack<input type="number" value={tameQtyFood} onChange={e=>setTameQtyFood(Number(e.target.value))} className={`${inp} mt-1`}/></label>
          </>}

          {mode==='imprint' && <>
            <label className={`flex flex-col gap-1 text-xs font-bold ${lbl}`}>Baby Mature Time (minutes real-time with {Number(values.BabyMatureSpeedMultiplier??1)}× speed)
              <input type="number" value={matureTime} onChange={e=>setMatureTime(Number(e.target.value))} className={`${inp} mt-1`}/>
            </label>
            <div className={`text-[11px] p-3 rounded-xl ${dark?'bg-blue-500/10 border border-blue-500/20 text-blue-300':'bg-blue-50 border border-blue-100 text-blue-700'}`}>
              BabyImprintAmountMultiplier = {imprAmt}× · BabyCuddleIntervalMultiplier = {cuddleInterval}×
            </div>
          </>}

          {mode==='xp' && <>
            <label className={`flex flex-col gap-1 text-xs font-bold ${lbl}`}>XP Source
              <select value={xpSource} onChange={e=>setXpSource(Number(e.target.value))} className={`${inp} mt-1`}>
                {XP_SOURCES.map((s,i)=><option key={i} value={i}>{s.name}{s.base?' ('+s.base+' base)':''}</option>)}
              </select>
            </label>
            {XP_SOURCES[xpSource].base===0 && <label className={`flex flex-col gap-1 text-xs font-bold ${lbl}`}>Custom base XP<input type="number" value={customXp} onChange={e=>setCustomXp(Number(e.target.value))} className={`${inp} mt-1`}/></label>}
            <div className="grid grid-cols-2 gap-2">
              <label className={`flex flex-col gap-1 text-xs font-bold ${lbl}`}>Current Level<input type="number" value={currentLevel} min={1} max={105} onChange={e=>setCurrentLevel(Number(e.target.value))} className={`${inp} mt-1`}/></label>
              <label className={`flex flex-col gap-1 text-xs font-bold ${lbl}`}>Target Level<input type="number" value={targetLevel} min={1} max={105} onChange={e=>setTargetLevel(Number(e.target.value))} className={`${inp} mt-1`}/></label>
            </div>
          </>}

          {mode==='weight' && <>
            <div className="grid grid-cols-2 gap-2">
              <label className={`flex flex-col gap-1 text-xs font-bold ${lbl}`}>Item Weight/unit<input type="number" value={itemWeight} step={0.1} onChange={e=>setItemWeight(Number(e.target.value))} className={`${inp} mt-1`}/></label>
              <label className={`flex flex-col gap-1 text-xs font-bold ${lbl}`}>Item Count<input type="number" value={itemCount} onChange={e=>setItemCount(Number(e.target.value))} className={`${inp} mt-1`}/></label>
            </div>
            <label className={`flex flex-col gap-1 text-xs font-bold ${lbl}`}>Weight Stat Points Spent<input type="number" value={weightStat} onChange={e=>setWeightStat(Number(e.target.value))} className={`${inp} mt-1`}/></label>
          </>}

          {mode==='damage' && <>
            <div className="grid grid-cols-2 gap-2">
              <label className={`flex flex-col gap-1 text-xs font-bold ${lbl}`}>Weapon Base Damage<input type="number" value={baseDmg} onChange={e=>setBaseDmg(Number(e.target.value))} className={`${inp} mt-1`}/></label>
              <label className={`flex flex-col gap-1 text-xs font-bold ${lbl}`}>Melee % (300=3×bonus)<input type="number" value={meleePct} onChange={e=>setMeleePct(Number(e.target.value))} className={`${inp} mt-1`}/></label>
            </div>
            <div>
              <div className={`text-xs font-bold mb-1 ${lbl}`}>Saddle Armor: {saddle}</div>
              <input type="range" min={0} max={124} value={saddle} onChange={e=>setSaddle(Number(e.target.value))} className="w-full" style={{background:`linear-gradient(to right,#3b82f6 ${(saddle/124)*100}%,${dark?'#1e293b':'#e2e8f0'} ${(saddle/124)*100}%)`}}/>
            </div>
            <label className={`flex items-center gap-2 text-xs cursor-pointer ${lbl}`}><input type="checkbox" checked={imprintBuff} onChange={e=>setImprintBuff(e.target.checked)} className="accent-orange-500"/> 100% Imprint buff (+30%)</label>
          </>}

          {mode==='generator' && <>
            <div className="grid grid-cols-2 gap-2">
              <label className={`flex flex-col gap-1 text-xs font-bold ${lbl}`}>Generator Radius (foundations)<input type="number" value={genRadius} onChange={e=>setGenRadius(Number(e.target.value))} className={`${inp} mt-1`}/></label>
              <label className={`flex flex-col gap-1 text-xs font-bold ${lbl}`}>Connected Devices<input type="number" value={deviceCount} onChange={e=>setDeviceCount(Number(e.target.value))} className={`${inp} mt-1`}/></label>
            </div>
            <label className={`flex flex-col gap-1 text-xs font-bold ${lbl}`}>Element consumed per hour<input type="number" value={elementPerHour} step={0.1} onChange={e=>setElementPerHour(Number(e.target.value))} className={`${inp} mt-1`}/></label>
          </>}
        </div>

        {/* Results */}
        <div className="space-y-3">
          <div className={`${card} border rounded-2xl p-4`}>
            <div className={`text-[10px] font-black uppercase tracking-wider mb-3 ${lbl}`}>📊 Results</div>

            {mode==='tame' && (
              <div className="grid grid-cols-2 gap-2">
                <Result label="Feedings Needed" value={tameResults.feedingsNeeded} color="#f97316"/>
                <Result label="Narcotics Required" value={tameResults.narcotics} color="#8b5cf6"/>
                <Result label="Total Food Items" value={tameResults.totalFood} color="#22c55e"/>
                <Result label="Approximate Time" value={tameResults.timeMin} color="#06b6d4" sub={`with ${tamingMult}× speed`}/>
              </div>
            )}

            {mode==='imprint' && (
              <div className="grid grid-cols-2 gap-2">
                <Result label="Cuddles for 100%" value={impResults.cuddlesNeeded} color="#ec4899"/>
                <Result label="Cuddle Every" value={impResults.cuddleMin} color="#8b5cf6"/>
                <div className={`col-span-2 p-4 rounded-2xl border ${impResults.canFull?(dark?'bg-emerald-500/10 border-emerald-500/20':'bg-emerald-50 border-emerald-200'):(dark?'bg-red-500/10 border-red-500/20':'bg-red-50 border-red-200')}`}>
                  <div className={`font-black ${impResults.canFull?'text-emerald-400':'text-red-400'}`}>{impResults.canFull?'✅ 100% Imprint Achievable':'❌ Cannot 100% Imprint'}</div>
                  <div className={`text-[11px] mt-1 ${lbl}`}>{impResults.canFull?`${fmtTime(impResults.matureActualMin-impResults.totalImpMin)} margin`:`Need ${fmtTime(impResults.totalImpMin-impResults.matureActualMin)} more`}</div>
                </div>
              </div>
            )}

            {mode==='xp' && (
              <div className="grid grid-cols-2 gap-2">
                <Result label="XP per Action" value={xpResults.perAction} color="#f97316" sub={`${xpMult}× multiplier`}/>
                <Result label="Total XP Needed" value={xpResults.totalNeeded} color="#8b5cf6"/>
                <Result label="Actions Required" value={xpResults.actions} color="#22c55e" sub={`${currentLevel}→${targetLevel}`}/>
              </div>
            )}

            {mode==='weight' && (
              <div className="grid grid-cols-2 gap-2">
                <Result label="Items Total" value={wResults.totalW} unit="kg" color={wResults.fits?'#22c55e':'#ef4444'}/>
                <Result label="Your Max Carry" value={wResults.curMax} unit="kg" color="#3b82f6"/>
                {!wResults.fits && <Result label="Extra Levels Needed" value={wResults.levelsNeeded} color="#f97316" sub="invest in weight"/>}
                <div className={`${wResults.fits?'':'col-span-2'} p-3 rounded-2xl ${dark?'bg-white/[0.03]':'bg-gray-50'}`}>
                  <div className={`h-3 rounded-full ${dark?'bg-gray-800':'bg-gray-200'} overflow-hidden`}>
                    <div className="h-full rounded-full" style={{width:Math.min(100,wResults.pct)+'%',background:wResults.fits?'#22c55e':'#ef4444'}}/>
                  </div>
                  <div className={`text-[10px] mt-1 ${lbl}`}>{wResults.pct.toFixed(0)}% weight capacity</div>
                </div>
              </div>
            )}

            {mode==='damage' && (
              <div className="grid grid-cols-2 gap-2">
                <Result label="Final Damage/Hit" value={dmgResults.finalDmg} color="#ef4444"/>
                <Result label="DPS (est. 2 hits/s)" value={dmgResults.dps} color="#f97316"/>
              </div>
            )}

            {mode==='generator' && (
              <div className="grid grid-cols-2 gap-2">
                <Result label="Coverage Area" value={genArea} unit="tiles" color="#06b6d4"/>
                <Result label="Diameter" value={genResults.diameter} unit="foundations" color="#3b82f6"/>
                <Result label="Element per Day" value={genResults.perDay} color="#f97316"/>
                <Result label="Device Consumption" value={genResults.consumption} unit="el/hr" color="#8b5cf6" sub={`${deviceCount} devices`}/>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
