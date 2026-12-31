import { useState, useMemo } from 'react';
import { ValuesMap } from '../data/settingsData';
import { Theme } from '../App';

interface Props { theme: Theme; values: ValuesMap; onClose: () => void; }

interface TameData {
  name: string; emoji: string; torporBase: number; torpDecayBase: number;
  foodType: string; foodTorpor: number; foodAffinity: number;
  foodQty: number; narcoticNeeded: number; timeMinutes: number; level: number;
}

// Simplified taming data (approximations at level 150)
const TAMES: Record<string, TameData> = {
  rex:         { name:'Rex',          emoji:'🦖', torporBase:12000, torpDecayBase:0.85, foodType:'Raw Prime Meat', foodTorpor:80,   foodAffinity:2.5,  foodQty:18, narcoticNeeded:420, timeMinutes:120, level:150 },
  raptor:      { name:'Raptor',       emoji:'🦕', torporBase:800,   torpDecayBase:0.5,  foodType:'Raw Prime Meat', foodTorpor:80,   foodAffinity:2.5,  foodQty:6,  narcoticNeeded:40,  timeMinutes:15,  level:150 },
  argentavis:  { name:'Argentavis',   emoji:'🦅', torporBase:3000,  torpDecayBase:0.6,  foodType:'Raw Prime Meat', foodTorpor:80,   foodAffinity:2.5,  foodQty:11, narcoticNeeded:150, timeMinutes:45,  level:150 },
  trike:       { name:'Triceratops',  emoji:'🦏', torporBase:1200,  torpDecayBase:0.5,  foodType:'Mejoberry',      foodTorpor:7.5,  foodAffinity:1.2,  foodQty:24, narcoticNeeded:55,  timeMinutes:30,  level:150 },
  ankylo:      { name:'Ankylosaurus', emoji:'🔨', torporBase:1800,  torpDecayBase:0.5,  foodType:'Mejoberry',      foodTorpor:7.5,  foodAffinity:1.2,  foodQty:28, narcoticNeeded:80,  timeMinutes:40,  level:150 },
  spino:       { name:'Spinosaurus',  emoji:'🦕', torporBase:6500,  torpDecayBase:0.7,  foodType:'Raw Prime Fish', foodTorpor:80,   foodAffinity:2.5,  foodQty:15, narcoticNeeded:280, timeMinutes:90,  level:150 },
  giga:        { name:'Giganotosaurus',emoji:'🦕',torporBase:85000, torpDecayBase:0.5,  foodType:'Raw Prime Meat', foodTorpor:80,   foodAffinity:2.5,  foodQty:42, narcoticNeeded:2200,timeMinutes:480, level:150 },
  quetzal:     { name:'Quetzal',      emoji:'🦜', torporBase:35000, torpDecayBase:0.6,  foodType:'Raw Prime Meat', foodTorpor:80,   foodAffinity:2.5,  foodQty:28, narcoticNeeded:900, timeMinutes:300, level:150 },
  mammoth:     { name:'Mammoth',      emoji:'🐘', torporBase:2500,  torpDecayBase:0.55, foodType:'Mejoberry',      foodTorpor:7.5,  foodAffinity:1.2,  foodQty:36, narcoticNeeded:120, timeMinutes:55,  level:150 },
  carno:       { name:'Carnotaurus',  emoji:'🦕', torporBase:2200,  torpDecayBase:0.55, foodType:'Raw Prime Meat', foodTorpor:80,   foodAffinity:2.5,  foodQty:8,  narcoticNeeded:95,  timeMinutes:25,  level:150 },
  bronto:      { name:'Brontosaurus', emoji:'🦕', torporBase:8000,  torpDecayBase:0.7,  foodType:'Vegetables',     foodTorpor:15,   foodAffinity:1.5,  foodQty:30, narcoticNeeded:300, timeMinutes:130, level:150 },
  therizino:   { name:'Therizinosaurus',emoji:'🌿',torporBase:7500, torpDecayBase:0.6,  foodType:'Exceptional Kibble',foodTorpor:0, foodAffinity:0,    foodQty:12, narcoticNeeded:0,   timeMinutes:90,  level:150 },
  doedicurus:  { name:'Doedicurus',   emoji:'🔵', torporBase:1500,  torpDecayBase:0.5,  foodType:'Mejoberry',      foodTorpor:7.5,  foodAffinity:1.2,  foodQty:22, narcoticNeeded:65,  timeMinutes:35,  level:150 },
  direwolf:    { name:'Dire Wolf',    emoji:'🐺', torporBase:1000,  torpDecayBase:0.5,  foodType:'Raw Prime Meat', foodTorpor:80,   foodAffinity:2.5,  foodQty:7,  narcoticNeeded:45,  timeMinutes:20,  level:150 },
  megalodon:   { name:'Megalodon',    emoji:'🦈', torporBase:2200,  torpDecayBase:0.55, foodType:'Raw Prime Fish', foodTorpor:80,   foodAffinity:2.5,  foodQty:9,  narcoticNeeded:100, timeMinutes:28,  level:150 },
  mosasaurus:  { name:'Mosasaurus',   emoji:'🦕', torporBase:18000, torpDecayBase:0.7,  foodType:'Raw Prime Fish', foodTorpor:80,   foodAffinity:2.5,  foodQty:32, narcoticNeeded:550, timeMinutes:200, level:150 },
  allosaurus:  { name:'Allosaurus',   emoji:'🦕', torporBase:3500,  torpDecayBase:0.6,  foodType:'Raw Prime Meat', foodTorpor:80,   foodAffinity:2.5,  foodQty:12, narcoticNeeded:165, timeMinutes:50,  level:150 },
  baryonyx:    { name:'Baryonyx',     emoji:'🦕', torporBase:2800,  torpDecayBase:0.55, foodType:'Raw Prime Fish', foodTorpor:80,   foodAffinity:2.5,  foodQty:10, narcoticNeeded:130, timeMinutes:38,  level:150 },
  yutyrannus:  { name:'Yutyrannus',   emoji:'🦕', torporBase:9000,  torpDecayBase:0.7,  foodType:'Raw Prime Meat', foodTorpor:80,   foodAffinity:2.5,  foodQty:22, narcoticNeeded:350, timeMinutes:150, level:150 },
  thylacoleo:  { name:'Thylacoleo',   emoji:'🐆', torporBase:2000,  torpDecayBase:0.55, foodType:'Raw Prime Meat', foodTorpor:80,   foodAffinity:2.5,  foodQty:8,  narcoticNeeded:88,  timeMinutes:23,  level:150 },
  woollyrhino: { name:'Woolly Rhino', emoji:'🦏', torporBase:4500,  torpDecayBase:0.6,  foodType:'Vegetables',     foodTorpor:15,   foodAffinity:1.5,  foodQty:35, narcoticNeeded:200, timeMinutes:70,  level:150 },
};

function fmt(min: number): string {
  if (min < 1)    return `${Math.round(min*60)}s`;
  if (min < 60)   return `${Math.round(min)}m`;
  if (min < 1440) return `${Math.floor(min/60)}h ${Math.round(min%60)}m`;
  return `${(min/1440).toFixed(1)}d`;
}

export default function TamingCalculator({ theme, values, onClose }: Props) {
  const dark = theme === 'dark';
  const [selected, setSelected] = useState<string>('rex');
  const [level, setLevel] = useState(150);
  const [useKibble, setUseKibble] = useState(false);
  const [search, setSearch] = useState('');

  const tamingSpeed = Number(values.TamingSpeedMultiplier ?? 1);
  const wildFoodDrain = Number(values.WildDinoCharacterFoodDrainMultiplier ?? 1);
  const torporDrain = Number(values.WildDinoTorporDrainMultiplier ?? 1);

  const tame = TAMES[selected];

  const calc = useMemo(() => {
    if (!tame) return null;
    const levelMult = level / tame.level;
    const effectiveTorpor = tame.torporBase * levelMult;
    const effectiveTorporDecay = tame.torpDecayBase * torporDrain;
    const effectiveFoodInterval = wildFoodDrain;
    const effectiveTamingTime = (tame.timeMinutes / tamingSpeed) * levelMult * effectiveFoodInterval;
    const narcotics = Math.ceil(tame.narcoticNeeded * levelMult * torporDrain);
    const food = Math.ceil(tame.foodQty * levelMult / tamingSpeed * effectiveFoodInterval);
    const kibbleTime = effectiveTamingTime * 0.3; // kibble is roughly 70% faster

    const effectiveness = Math.max(0, Math.min(100, 100 - (effectiveTamingTime * 0.5)));

    return {
      timeMin: effectiveTamingTime,
      timeKibble: kibbleTime,
      narcotics, food,
      torporMax: Math.round(effectiveTorpor),
      torporDecayPerSec: effectiveTorporDecay,
      taming_effectiveness: Math.round(effectiveness),
      narcoberries: Math.ceil(narcotics * 1.5),
    };
  }, [tame, level, tamingSpeed, wildFoodDrain, torporDrain]);

  const filteredTames = Object.entries(TAMES).filter(([, t]) => !search || t.name.toLowerCase().includes(search.toLowerCase()));

  const card = dark ? 'bg-gray-900 border-white/[0.06]' : 'bg-white border-gray-200';
  const btnBase = `text-xs font-semibold px-3 py-1.5 rounded-xl border transition-all ${dark?'border-white/10 bg-white/5 hover:bg-white/10 text-gray-300':'border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-600'}`;
  const btnActive = `text-xs font-semibold px-3 py-1.5 rounded-xl border bg-orange-600 border-orange-400/30 text-white`;
  const label = dark ? 'text-gray-600' : 'text-gray-400';

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="cat-banner bg-gradient-to-r from-emerald-700 to-teal-900 rounded-2xl p-5 border border-white/10 shadow-2xl flex items-center gap-4">
        <span className="text-4xl">🦖</span>
        <div className="flex-1">
          <h2 className="text-lg font-black text-white">Taming Calculator</h2>
          <p className="text-xs text-white/60 mt-0.5">Real-time taming times, food and narcotic requirements based on your current server multipliers.</p>
        </div>
        <button onClick={onClose} className="text-white/50 hover:text-white text-xl w-9 h-9 flex items-center justify-center rounded-xl">×</button>
      </div>

      {/* Active multipliers display */}
      <div className={`${card} border rounded-2xl p-3 flex flex-wrap gap-3`}>
        <div className={`text-[10px] font-black uppercase tracking-wider self-center ${label}`}>Your Server Rates:</div>
        {[
          { key:'Taming Speed', val:tamingSpeed, color:'#10b981' },
          { key:'Wild Food Drain', val:wildFoodDrain, color:'#f59e0b' },
          { key:'Torpor Drain', val:torporDrain, color:'#ef4444' },
        ].map(({key,val,color}) => (
          <div key={key} className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl ${dark?'bg-white/[0.03]':'bg-gray-50'}`}>
            <span className="text-[10px] font-semibold" style={{color}}>{val}×</span>
            <span className={`text-[10px] ${label}`}>{key}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Creature picker */}
        <div className={`${card} border rounded-2xl p-3 space-y-2`}>
          <div className={`flex items-center gap-2 px-2 py-1.5 rounded-xl border ${dark?'bg-white/[0.04] border-white/[0.08]':'bg-gray-50 border-gray-200'}`}>
            <span>🔍</span>
            <input type="text" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Filter…" className="flex-1 bg-transparent text-xs outline-none"/>
          </div>
          <div className="max-h-96 overflow-y-auto space-y-1">
            {filteredTames.map(([key, t]) => (
              <button key={key} onClick={() => setSelected(key)}
                className={`w-full flex items-center gap-2 px-2.5 py-2 rounded-xl text-left transition-all ${
                  selected === key ? `bg-orange-500/10 border border-orange-400/30 text-orange-300` : `${dark?'hover:bg-white/[0.04]':'hover:bg-gray-50'}`
                }`}>
                <span className="text-lg">{t.emoji}</span>
                <div className="flex-1 min-w-0">
                  <div className={`text-xs font-bold truncate ${dark?'text-gray-300':'text-gray-700'}`}>{t.name}</div>
                  <div className={`text-[9px] ${label}`}>{t.foodType}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Controls + Results */}
        <div className="lg:col-span-2 space-y-4">
          {/* Level selector */}
          <div className={`${card} border rounded-2xl p-4`}>
            <div className="flex items-center justify-between mb-3">
              <h3 className={`text-xs font-black uppercase tracking-wider ${label}`}>Dino Level</h3>
              <span className="text-2xl font-black text-orange-400">{level}</span>
            </div>
            <input type="range" min={1} max={300} step={1} value={level} onChange={e=>setLevel(Number(e.target.value))} className="w-full"/>
            <div className="flex gap-2 mt-2 flex-wrap">
              {[1,30,60,90,120,150,180,210,240,300].map(l=>(
                <button key={l} onClick={()=>setLevel(l)} className={level===l?btnActive:btnBase}>{l}</button>
              ))}
            </div>
          </div>

          {/* Results */}
          {tame && calc && (
            <div className={`${card} border rounded-2xl p-4`}>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl">{tame.emoji}</span>
                <div>
                  <h3 className="font-black text-lg">{tame.name} — Level {level}</h3>
                  <p className={`text-xs ${label}`}>{tame.foodType} taming — {useKibble ? 'Kibble mode' : 'Standard food'}</p>
                </div>
                <label className={`ml-auto flex items-center gap-1.5 text-xs cursor-pointer ${label}`}>
                  <input type="checkbox" checked={useKibble} onChange={e=>setUseKibble(e.target.checked)} className="accent-orange-500"/>
                  Use Kibble (faster)
                </label>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[
                  { label:'⏱️ Taming Time',    val: fmt(useKibble?calc.timeKibble:calc.timeMin), color:'#06b6d4', sub:'with your multipliers' },
                  { label:'🥩 Food Needed',    val: calc.food,     color:'#f59e0b', sub: tame.foodType },
                  { label:'💉 Narcotics',      val: calc.narcotics,color:'#8b5cf6', sub:'or '+calc.narcoberries+' narcoberries' },
                  { label:'😵 Max Torpor',     val: calc.torporMax.toLocaleString(), color:'#ef4444', sub:'torpor pool' },
                  { label:'✨ Tame Effect.',   val: calc.taming_effectiveness+'%', color:'#10b981', sub:'bonus levels on tame' },
                  { label:'📉 Torpor/s',       val: calc.torporDecayPerSec.toFixed(2), color:'#f97316', sub:'drain rate' },
                ].map(({label:l,val,color,sub}) => (
                  <div key={l} className={`p-3 rounded-xl border ${dark?'bg-white/[0.03] border-white/[0.06]':'bg-gray-50 border-gray-100'}`}>
                    <div className={`text-[10px] font-bold mb-0.5 ${dark?'text-gray-500':'text-gray-400'}`}>{l}</div>
                    <div className="text-xl font-black" style={{color}}>{val}</div>
                    <div className={`text-[9px] mt-0.5 ${dark?'text-gray-700':'text-gray-400'}`}>{sub}</div>
                  </div>
                ))}
              </div>

              {/* Taming tips */}
              <div className={`mt-3 p-3 rounded-xl ${dark?'bg-blue-500/10 border border-blue-500/20':'bg-blue-50 border border-blue-100'}`}>
                <div className="text-xs font-black text-blue-400 mb-1">💡 Taming Tips</div>
                <div className={`text-[11px] space-y-0.5 ${dark?'text-gray-500':'text-gray-500'}`}>
                  <div>• {tame.name} requires {tame.foodType} — prioritize this food type</div>
                  <div>• With {tamingSpeed}× taming: {fmt(calc.timeMin)} total time</div>
                  {useKibble && <div>• Kibble reduces time to ~{fmt(calc.timeKibble)} — 3× faster than raw food</div>}
                  <div>• Apply narcotics before torpor drops below 50% of max</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
