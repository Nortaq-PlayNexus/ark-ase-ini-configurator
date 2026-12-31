import { useState, useMemo } from 'react';
import { Theme } from '../App';

interface Props { theme: Theme; onClose: () => void; }

function Slider({ label, value, min, max, step, onChange, unit, dark, color = '#f97316' }: {
  label: string; value: number; min: number; max: number; step: number;
  onChange: (v: number) => void; unit?: string; dark: boolean; color?: string;
}) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div className="space-y-1">
      <div className="flex justify-between items-center">
        <span className={`text-xs font-semibold ${dark?'text-gray-300':'text-gray-700'}`}>{label}</span>
        <span className="text-sm font-black" style={{color}}>{value}{unit}</span>
      </div>
      <div className="relative h-2 rounded-full overflow-hidden" style={{background: dark?'#1f2937':'#e5e7eb'}}>
        <div className="absolute inset-y-0 left-0 rounded-full" style={{width:`${pct}%`,background:color}}/>
        <input type="range" min={min} max={max} step={step} value={value} onChange={e=>onChange(Number(e.target.value))}
          className="absolute inset-0 opacity-0 cursor-pointer w-full"/>
      </div>
    </div>
  );
}

function Result({ label, value, unit, sub, color, dark }: { label:string;value:string|number;unit?:string;sub?:string;color:string;dark:boolean }) {
  return (
    <div className={`p-3 rounded-2xl border ${dark?'bg-white/[0.03] border-white/[0.06]':'bg-gray-50 border-gray-100'}`}>
      <div className={`text-[10px] font-bold uppercase tracking-wider mb-1 ${dark?'text-gray-600':'text-gray-400'}`}>{label}</div>
      <div className="text-xl font-black" style={{color}}>{value}<span className={`text-xs ml-1 ${dark?'text-gray-500':'text-gray-400'}`}>{unit}</span></div>
      {sub && <div className={`text-[10px] mt-0.5 ${dark?'text-gray-600':'text-gray-400'}`}>{sub}</div>}
    </div>
  );
}

export default function ServerCalculator({ theme, onClose }: Props) {
  const dark = theme === 'dark';
  const [players, setPlayers] = useState(10);
  const [tamingMult, setTamingMult] = useState(5);
  const [harvestMult, setHarvestMult] = useState(3);
  const [xpMult, setXpMult] = useState(2);
  const [matureMult, setMatureMult] = useState(20);
  const [hatchMult, setHatchMult] = useState(10);
  const [matingInterval, setMatingInterval] = useState(0.1);

  const calc = useMemo(() => {
    // Taming times (based on official 5 trank doses avg per 100 lvl rex)
    const rexTameBaseMin = 120; // minutes vanilla
    const rexTameMin = rexTameBaseMin / tamingMult;
    const raptorTameMin = 15 / tamingMult;
    const argTameMin = 45 / tamingMult;

    // Harvest time to build base
    const baseHarvestHours = 8; // vanilla hours of gathering
    const actualHarvestHours = baseHarvestHours / harvestMult;

    // Baby mature times (rex = ~26 days vanilla)
    const rexMatureBase = 26 * 24 * 60;
    const rexMatureMin = rexMatureBase / matureMult;
    const wyvMatureBase = 4 * 24 * 60;
    const wyvMatureMin = wyvMatureBase / matureMult;

    // Egg hatch
    const rexHatchBase = 5 * 60;
    const rexHatchMin = rexHatchBase / hatchMult;
    const wyvHatchBase = 4 * 60 + 5;
    const wyvHatchMin = wyvHatchBase / hatchMult;

    // Mating cooldown
    const matingBaseMin = 18 * 60;
    const matingActualMin = matingBaseMin * matingInterval;

    // XP to max level calc
    const vanillaMaxXP = 351952;
    const hoursToMax = (vanillaMaxXP / (xpMult * 100)) / 60; // rough estimate

    // Server load estimate
    const loadScore = Math.min(100, players * 3 + harvestMult * 5 + (tamingMult > 10 ? 10 : 0));

    const fmt = (min: number) => {
      if (min < 1) return `${Math.round(min * 60)}s`;
      if (min < 60) return `${Math.round(min)}m`;
      if (min < 1440) return `${(min/60).toFixed(1)}h`;
      return `${(min/1440).toFixed(1)}d`;
    };

    return {
      rexTame: fmt(rexTameMin), raptorTame: fmt(raptorTameMin), argTame: fmt(argTameMin),
      harvestHours: actualHarvestHours.toFixed(1),
      rexMature: fmt(rexMatureMin), wyvMature: fmt(wyvMatureMin),
      rexHatch: fmt(rexHatchMin), wyvHatch: fmt(wyvHatchMin),
      mating: fmt(matingActualMin),
      hoursToMax: hoursToMax.toFixed(1),
      loadScore: Math.round(loadScore),
      recommended: {
        maxTamed: Math.max(1000, players * 150),
        kickIdle: players > 30 ? 1800 : 3600,
        autoSave: players > 50 ? 10 : 15,
      }
    };
  }, [players, tamingMult, harvestMult, xpMult, matureMult, hatchMult, matingInterval]);

  const card = dark ? 'bg-gray-900 border-white/[0.06]' : 'bg-white border-gray-200';
  const label = dark ? 'text-gray-600' : 'text-gray-400';

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="cat-banner bg-gradient-to-r from-cyan-700 to-teal-900 rounded-2xl p-5 border border-white/10 shadow-2xl flex items-center gap-4">
        <span className="text-4xl">🧮</span>
        <div className="flex-1">
          <h2 className="text-lg font-black text-white">Server Rate Calculator</h2>
          <p className="text-xs text-white/60 mt-0.5">Real-time calculation of taming times, breeding durations, harvest estimates and server load based on your multipliers.</p>
        </div>
        <button onClick={onClose} className="text-white/50 hover:text-white text-xl w-9 h-9 flex items-center justify-center rounded-xl">×</button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Sliders */}
        <div className={`${card} border rounded-2xl p-5 space-y-4`}>
          <h3 className={`text-xs font-black uppercase tracking-wider ${label}`}>⚙️ Rate Settings</h3>
          <Slider label="Expected Players" value={players} min={1} max={100} step={1} onChange={setPlayers} unit=" players" dark={dark} color="#06b6d4"/>
          <Slider label="Taming Speed ×" value={tamingMult} min={1} max={100} step={0.5} onChange={setTamingMult} dark={dark} color="#10b981"/>
          <Slider label="Harvest Amount ×" value={harvestMult} min={1} max={50} step={0.5} onChange={setHarvestMult} dark={dark} color="#f59e0b"/>
          <Slider label="XP Multiplier ×" value={xpMult} min={1} max={50} step={0.5} onChange={setXpMult} dark={dark} color="#f97316"/>
          <Slider label="Baby Mature Speed ×" value={matureMult} min={1} max={500} step={1} onChange={setMatureMult} dark={dark} color="#ec4899"/>
          <Slider label="Egg Hatch Speed ×" value={hatchMult} min={1} max={200} step={1} onChange={setHatchMult} dark={dark} color="#8b5cf6"/>
          <Slider label="Mating Interval ×" value={matingInterval} min={0.001} max={2} step={0.001} onChange={setMatingInterval} dark={dark} color="#ef4444"/>
        </div>

        {/* Results */}
        <div className="space-y-3">
          <div className={`${card} border rounded-2xl p-4`}>
            <h3 className={`text-xs font-black uppercase tracking-wider mb-3 ${label}`}>🦖 Taming Durations</h3>
            <div className="grid grid-cols-3 gap-2">
              <Result label="Rex (120lvl)" value={calc.rexTame} color="#ef4444" dark={dark} sub="approx"/>
              <Result label="Raptor (100lvl)" value={calc.raptorTame} color="#3b82f6" dark={dark} sub="approx"/>
              <Result label="Argent (100lvl)" value={calc.argTame} color="#8b5cf6" dark={dark} sub="approx"/>
            </div>
          </div>

          <div className={`${card} border rounded-2xl p-4`}>
            <h3 className={`text-xs font-black uppercase tracking-wider mb-3 ${label}`}>🥚 Breeding Timers</h3>
            <div className="grid grid-cols-2 gap-2">
              <Result label="Rex Hatch" value={calc.rexHatch} color="#f59e0b" dark={dark}/>
              <Result label="Wyvern Hatch" value={calc.wyvHatch} color="#f97316" dark={dark}/>
              <Result label="Rex Mature" value={calc.rexMature} color="#ec4899" dark={dark}/>
              <Result label="Wyvern Mature" value={calc.wyvMature} color="#8b5cf6" dark={dark}/>
              <Result label="Mating Cooldown" value={calc.mating} color="#06b6d4" dark={dark}/>
            </div>
          </div>

          <div className={`${card} border rounded-2xl p-4`}>
            <h3 className={`text-xs font-black uppercase tracking-wider mb-3 ${label}`}>📊 Server Estimates</h3>
            <div className="grid grid-cols-2 gap-2">
              <Result label="Hours to Gather Base" value={calc.harvestHours} unit="hrs" color="#10b981" dark={dark} sub="rough estimate"/>
              <Result label="Hours to Max Level" value={calc.hoursToMax} unit="hrs" color="#f97316" dark={dark} sub="rough estimate"/>
            </div>

            {/* Server load indicator */}
            <div className="mt-3">
              <div className="flex justify-between mb-1">
                <span className={`text-[10px] font-bold ${label}`}>Estimated Server Load</span>
                <span className="text-[10px] font-black" style={{color: calc.loadScore > 70 ? '#ef4444' : calc.loadScore > 40 ? '#f59e0b' : '#10b981'}}>
                  {calc.loadScore}%
                </span>
              </div>
              <div className={`h-2 rounded-full ${dark?'bg-gray-800':'bg-gray-100'}`}>
                <div className="h-full rounded-full transition-all" style={{
                  width:`${calc.loadScore}%`,
                  background: calc.loadScore > 70 ? '#ef4444' : calc.loadScore > 40 ? '#f59e0b' : '#10b981'
                }}/>
              </div>
            </div>
          </div>

          {/* Recommendations */}
          <div className={`${card} border rounded-2xl p-4`}>
            <h3 className={`text-xs font-black uppercase tracking-wider mb-3 ${label}`}>💡 Recommendations for {players} Players</h3>
            <div className="space-y-2">
              {[
                { key:'MaxTamedDinos', label:'Max Tamed Dinos', val:calc.recommended.maxTamed },
                { key:'KickIdlePlayersPeriod', label:'Kick Idle (sec)', val:calc.recommended.kickIdle },
                { key:'AutoSavePeriodMinutes', label:'Auto-Save (min)', val:calc.recommended.autoSave },
              ].map(r => (
                <div key={r.key} className={`flex items-center justify-between px-3 py-2 rounded-xl ${dark?'bg-white/[0.03]':'bg-gray-50'}`}>
                  <span className={`text-xs ${dark?'text-gray-400':'text-gray-600'}`}>{r.label}</span>
                  <span className="text-xs font-black text-cyan-400">{r.val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
