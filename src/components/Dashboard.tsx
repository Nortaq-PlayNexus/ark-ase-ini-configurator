import { useMemo, useState, useEffect, useRef } from 'react';
import { CATEGORIES, ValuesMap } from '../data/settingsData';
import { ALL_CREATURES } from '../data/creatures';
import { PRESETS } from '../data/presets';
import { Theme } from '../App';

interface Props {
  theme: Theme; values: ValuesMap; changedCount: number;
  engramPoints: number[]; stacks: { item: string; qty: number; ignore: boolean }[];
  playerRamp: { xp: number }[]; dinoRamp: { xp: number }[];
  onNavigate: (cat: string) => void; onSpecial: (v: string) => void;
  onApplyPreset: (k: string) => void;
}

// Animated number
function AnimNum({ val, color }: { val: number; color?: string }) {
  const [cur, setCur] = useState(0);
  const ref = useRef<ReturnType<typeof setInterval> | null>(null);
  useEffect(() => {
    if (ref.current) clearInterval(ref.current);
    let n = 0; const step = Math.max(1, Math.ceil(val / 25));
    ref.current = setInterval(() => {
      n = Math.min(val, n + step);
      setCur(n);
      if (n >= val && ref.current) clearInterval(ref.current);
    }, 18);
    return () => { if (ref.current) clearInterval(ref.current); };
  }, [val]);
  return <span style={color ? { color } : undefined}>{cur.toLocaleString()}</span>;
}

// Mini sparkline SVG
function Sparkline({ data, color, h = 32 }: { data: number[]; color: string; h?: number }) {
  if (!data.length) return null;
  const max = Math.max(...data, 1); const w = 80;
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * w},${h - (v / max) * h}`).join(' ');
  return (
    <svg width={w} height={h} className="overflow-visible">
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round"/>
      <polyline points={`0,${h} ${pts} ${w},${h}`} fill={`${color}20`} stroke="none"/>
    </svg>
  );
}

// Radar chart
function RadarChart({ axes, dark }: { axes: { label: string; pct: number; color: string }[]; dark: boolean }) {
  const cx = 90, cy = 90, r = 70; const n = axes.length;
  const pt = (i: number, p: number) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    return { x: cx + Math.cos(a) * r * p, y: cy + Math.sin(a) * r * p };
  };
  const dataPath = axes.map((ax, i) => { const p = pt(i, ax.pct); return `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`; }).join(' ') + 'Z';
  return (
    <svg width={180} height={180} className="overflow-visible">
      {[0.25, 0.5, 0.75, 1].map(g => (
        <polygon key={g} points={axes.map((_, i) => { const p = pt(i, g); return `${p.x},${p.y}`; }).join(' ')}
          fill="none" stroke={dark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'} strokeWidth="1"/>
      ))}
      {axes.map((_, i) => { const p = pt(i, 1); return <line key={i} x1={cx} y1={cy} x2={p.x} y2={p.y} stroke={dark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'} strokeWidth="1"/>; })}
      <path d={dataPath} fill="rgba(249,115,22,0.15)" stroke="#f97316" strokeWidth="2"/>
      {axes.map((ax, i) => { const p = pt(i, ax.pct); return <circle key={i} cx={p.x} cy={p.y} r="3" fill={ax.color}/>; })}
      {axes.map((ax, i) => {
        const lp = pt(i, 1.22);
        return <text key={i} x={lp.x} y={lp.y} textAnchor="middle" dominantBaseline="middle" fontSize="9" fill={dark ? '#6b7280' : '#9ca3af'}>{ax.label}</text>;
      })}
    </svg>
  );
}

// Stat gauge
function Gauge({ value, max, label, color, dark }: { value: number; max: number; label: string; color: string; dark: boolean }) {
  const pct = Math.min(1, value / max);
  const r = 26, cx = 34, cy = 34;
  const circ = 2 * Math.PI * r;
  const arc = circ * 0.75;
  const filled = arc * pct;
  return (
    <div className="flex flex-col items-center gap-0.5">
      <svg width={68} height={52} style={{ transform: 'rotate(-135deg)' }}>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke={dark ? '#1f2937' : '#f3f4f6'} strokeWidth={5}
          strokeDasharray={`${arc} ${circ * 0.25}`} strokeLinecap="round"/>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke={color} strokeWidth={5}
          strokeDasharray={`${filled} ${circ}`} strokeLinecap="round"
          style={{ transition: 'stroke-dasharray .7s cubic-bezier(.4,0,.2,1)', filter: `drop-shadow(0 0 4px ${color}80)` }}/>
      </svg>
      <div className="text-[11px] font-black mt-[-10px]" style={{ color }}>{value.toFixed(1)}×</div>
      <div className={`text-[9px] font-semibold ${dark ? 'text-gray-600' : 'text-gray-400'}`}>{label}</div>
    </div>
  );
}

export default function Dashboard({ theme, values, changedCount, engramPoints, stacks, playerRamp, dinoRamp, onNavigate, onSpecial, onApplyPreset }: Props) {
  const dark = theme === 'dark';

  const totalSettings = useMemo(() => CATEGORIES.reduce((a, c) => a + c.settings.length, 0), []);
  const gusCt  = useMemo(() => CATEGORIES.flatMap(c => c.settings).filter(s => s.file === 'GameUserSettings').length, []);
  const gameCt = useMemo(() => CATEGORIES.flatMap(c => c.settings).filter(s => s.file === 'Game').length, []);
  const customEngramLevels = engramPoints.filter(p => p !== 8).length;
  const totalEngramPts = engramPoints.reduce((a, b) => a + b, 0);

  const topChanged = useMemo(() => {
    const arr: { key: string; label: string; value: string|number|boolean; default: string|number|boolean; cat: string }[] = [];
    for (const cat of CATEGORIES)
      for (const s of cat.settings) {
        const v = values[s.key];
        if (v !== undefined && String(v) !== String(s.default))
          arr.push({ key: s.key, label: s.label, value: v, default: s.default, cat: cat.label });
      }
    return arr.slice(0, 10);
  }, [values]);

  // Radar axes
  const radarAxes = [
    { label: 'Taming',   pct: Math.min(1, Number(values.TamingSpeedMultiplier ?? 1) / 15),   color: '#10b981' },
    { label: 'XP',       pct: Math.min(1, Number(values.XPMultiplier ?? 1) / 15),             color: '#f97316' },
    { label: 'Harvest',  pct: Math.min(1, Number(values.HarvestAmountMultiplier ?? 1) / 15),  color: '#f59e0b' },
    { label: 'Breeding', pct: Math.min(1, Number(values.BabyMatureSpeedMultiplier ?? 1) / 50),color: '#ec4899' },
    { label: 'Dinos',    pct: Math.min(1, Number(values.DinoCountMultiplier ?? 1) / 3),       color: '#3b82f6' },
    { label: 'Danger',   pct: Math.min(1, Number(values.DinoDamageMultiplier ?? 1) / 5),      color: '#ef4444' },
  ];

  // Quick stats
  const qstats = [
    { icon: '✏️', val: changedCount,    label: 'Modified',     sub: 'settings changed',   color: '#f97316', onClick: () => onSpecial('changed'),   pulse: changedCount > 0 },
    { icon: '⚙️', val: totalSettings,   label: 'Total Settings', sub: `${gusCt}+${gameCt} keys`, color: '#3b82f6' },
    { icon: '🦕', val: ALL_CREATURES.length, label: 'Creatures', sub: 'all maps + DLCs',  color: '#10b981', onClick: () => onSpecial('creatures') },
    { icon: '⚡', val: Object.keys(PRESETS).length, label: 'Presets', sub: 'quick configs', color: '#8b5cf6', onClick: () => onSpecial('_presets') },
    { icon: '📖', val: engramPoints.length, label: 'Engram Levels', sub: `${totalEngramPts.toLocaleString()} pts total`, color: '#a78bfa', onClick: () => onSpecial('engrams') },
    { icon: '📦', val: stacks.length,   label: 'Stack Overrides', sub: 'custom items',   color: '#f59e0b', onClick: () => onSpecial('stacks') },
    { icon: '📈', val: playerRamp.length, label: 'XP Ramp Levels', sub: 'player curve',  color: '#06b6d4', onClick: () => onSpecial('levelramp') },
    { icon: '🗺️', val: 12,              label: 'Maps Covered',  sub: 'full guide',        color: '#14b8a6', onClick: () => onSpecial('mapguide') },
  ];



  const card = `border rounded-2xl ${dark ? 'bg-gray-900/60 border-white/[0.06] backdrop-blur-sm' : 'bg-white border-gray-200 shadow-sm'}`;
  const lbl = dark ? 'text-gray-600' : 'text-gray-400';
  const h3 = `text-[10px] font-black uppercase tracking-widest mb-3 ${lbl}`;

  return (
    <div className="space-y-4 animate-fade-in pb-6">

      {/* ── Hero ── */}
      <div className="relative overflow-hidden rounded-3xl border border-white/[0.08]"
        style={{ background: dark ? 'linear-gradient(135deg, #0a0f1a 0%, #111827 40%, #0d1a2e 100%)' : 'linear-gradient(135deg, #1e293b 0%, #334155 100%)', minHeight: 200 }}>

        {/* Background effects */}
        <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full opacity-[0.07] orb-drift" style={{ background: 'radial-gradient(circle, #f97316, transparent 70%)' }}/>
        <div className="absolute -bottom-12 right-20 w-60 h-60 rounded-full opacity-[0.05] orb-drift-2" style={{ background: 'radial-gradient(circle, #8b5cf6, transparent 70%)' }}/>
        <div className="absolute inset-0 dot-grid opacity-[0.04]"/>
        <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-orange-500/40 to-transparent animate-pulse"/>

        <div className="relative z-10 p-6 flex flex-col lg:flex-row gap-6">
          {/* Left: title + quick actions */}
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative">
                <div className="absolute inset-0 rounded-2xl blur-xl opacity-40 bg-orange-500 animate-pulse"/>
                <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-500 to-red-700 flex items-center justify-center text-2xl shadow-xl">🦕</div>
              </div>
              <div>
                <h1 className="text-2xl font-black text-white leading-none tracking-tight">ARK: Survival Evolved</h1>
                <p className="text-xs text-orange-400/80 font-semibold mt-0.5">Ultimate INI Configurator · MS/Xbox/Steam/Epic/Server</p>
              </div>
            </div>

            <p className="text-sm text-white/40 leading-relaxed mb-4 max-w-md">
              {totalSettings} settings · {ALL_CREATURES.length}+ creatures · {Object.keys(PRESETS).length} presets · 36 tools · complete ARK reference
            </p>

            {/* Quick nav pills */}
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.slice(0, 8).map(cat => (
                <button key={cat.id} onClick={() => onNavigate(cat.id)}
                  className="flex items-center gap-1 text-[11px] font-semibold px-3 py-1.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] text-white/70 border border-white/[0.08] transition-all hover:border-white/[0.2]">
                  <span>{cat.icon}</span><span>{cat.label.split(' ')[0]}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Right: radar chart */}
          <div className="flex items-center gap-6 shrink-0">
            <div className="text-center">
              <RadarChart axes={radarAxes} dark={true}/>
              <p className={`text-[9px] font-bold mt-0.5 ${lbl}`}>Config Balance</p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Quick stats ── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {qstats.map((s, i) => (
          <button key={i} onClick={s.onClick} disabled={!s.onClick}
            className={`relative group overflow-hidden text-left ${card} p-4 transition-all ${s.onClick ? 'hover:scale-[1.03] cursor-pointer hover:shadow-xl' : 'cursor-default'}`}
            style={s.onClick ? { boxShadow: s.pulse ? `0 0 0 1px ${s.color}40, 0 0 20px ${s.color}20` : undefined } : undefined}>
            <div className="absolute inset-0 dot-grid opacity-[0.06] pointer-events-none"/>
            <div className="relative z-10">
              <div className="flex items-start justify-between mb-2">
                <span className="text-xl">{s.icon}</span>
                {s.pulse && <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: s.color }}/>}
                {s.onClick && <svg className="w-3 h-3 opacity-0 group-hover:opacity-60 transition-opacity mt-0.5" style={{ color: s.color }} viewBox="0 0 12 12" fill="currentColor"><path d="M0 6h10M7 3l3 3-3 3"/></svg>}
              </div>
              <div className="text-2xl font-black tabular-nums leading-none" style={{ color: s.color }}>
                <AnimNum val={s.val} color={s.color}/>
              </div>
              <div className={`text-xs font-bold mt-1 ${dark ? 'text-gray-300' : 'text-gray-700'}`}>{s.label}</div>
              <div className={`text-[10px] mt-0.5 ${lbl}`}>{s.sub}</div>
            </div>
          </button>
        ))}
      </div>

      {/* ── Row 2: Gauges + Changes + Engram chart ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Rate gauges */}
        <div className={`${card} p-4`}>
          <div className={h3}>⚡ Rate Gauges</div>
          <div className="grid grid-cols-3 gap-3">
            {[
              { v: Number(values.TamingSpeedMultiplier ?? 1), max: 15, label: 'Taming',   color: '#10b981' },
              { v: Number(values.XPMultiplier ?? 1),          max: 15, label: 'XP',       color: '#f97316' },
              { v: Number(values.HarvestAmountMultiplier ?? 1),max:15, label: 'Harvest',  color: '#f59e0b' },
              { v: Number(values.BabyMatureSpeedMultiplier ?? 1), max: 50, label: 'Mature', color: '#ec4899' },
              { v: Number(values.EggHatchSpeedMultiplier ?? 1), max: 50,  label: 'Hatch',  color: '#8b5cf6' },
              { v: Number(values.TamedDinoDamageMultiplier ?? 1), max: 5, label: 'DinoAtk', color: '#ef4444' },
            ].map(g => <Gauge key={g.label} value={g.v} max={g.max} label={g.label} color={g.color} dark={dark}/>)}
          </div>
        </div>

        {/* Recent changes */}
        <div className={`${card} p-4 flex flex-col`}>
          <div className="flex items-center justify-between mb-3">
            <div className={h3.replace('mb-3','')} >✏️ Modified Settings</div>
            <button onClick={() => onSpecial('changed')} className="text-[10px] text-orange-400 hover:underline">{topChanged.length} total →</button>
          </div>
          {topChanged.length === 0 ? (
            <div className={`flex-1 flex flex-col items-center justify-center ${lbl} text-xs`}>
              <div className="text-3xl mb-2 animate-breathe">✅</div>All at defaults
            </div>
          ) : (
            <div className="space-y-1 flex-1 overflow-hidden">
              {topChanged.slice(0, 7).map(c => (
                <div key={c.key} className={`flex items-center gap-2 px-2.5 py-1.5 rounded-xl text-[11px] ${dark?'bg-white/[0.03]':'bg-gray-50'}`}>
                  <div className="flex-1 min-w-0">
                    <div className={`truncate font-semibold ${dark?'text-gray-300':'text-gray-700'}`}>{c.label}</div>
                    <div className={`text-[9px] truncate ${lbl}`}>{c.cat}</div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <span className={`text-[9px] mono px-1 py-0.5 rounded ${dark?'bg-white/5 text-gray-600':'bg-gray-100 text-gray-400'}`}>{String(c.default)}</span>
                    <span className="text-orange-500 text-[9px]">→</span>
                    <span className="text-[9px] mono font-bold text-orange-400">{String(c.value)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Engram + stack + ramp summary */}
        <div className={`${card} p-4 space-y-4`}>
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className={h3.replace('mb-3','')}>📖 Engram Distribution</div>
              <button onClick={() => onSpecial('engrams')} className="text-[10px] text-violet-400 hover:underline">Edit →</button>
            </div>
            <Sparkline data={engramPoints.slice(0, 60)} color="#8b5cf6" h={36}/>
            <div className={`flex gap-3 mt-1 text-[10px] ${lbl}`}>
              <span>Levels: <strong className={dark?'text-gray-400':'text-gray-600'}>{engramPoints.length}</strong></span>
              <span>Modified: <strong className="text-violet-400">{customEngramLevels}</strong></span>
              <span>Total: <strong className="text-violet-400">{totalEngramPts.toLocaleString()}</strong></span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button onClick={() => onSpecial('stacks')} className={`flex flex-col p-3 rounded-xl border transition-all hover:scale-[1.02] ${dark?'bg-white/[0.03] border-white/[0.06] hover:border-amber-500/30':'bg-gray-50 border-gray-100 hover:border-amber-300'}`}>
              <div className="text-2xl font-black text-amber-400">{stacks.length}</div>
              <div className={`text-[10px] font-bold ${dark?'text-gray-400':'text-gray-600'}`}>Stack Overrides</div>
              <div className={`text-[9px] ${lbl}`}>click to edit →</div>
            </button>
            <button onClick={() => onSpecial('levelramp')} className={`flex flex-col p-3 rounded-xl border transition-all hover:scale-[1.02] ${dark?'bg-white/[0.03] border-white/[0.06] hover:border-cyan-500/30':'bg-gray-50 border-gray-100 hover:border-cyan-300'}`}>
              <div className="text-2xl font-black text-cyan-400">{playerRamp.length + dinoRamp.length}</div>
              <div className={`text-[10px] font-bold ${dark?'text-gray-400':'text-gray-600'}`}>XP Ramp Levels</div>
              <div className={`text-[9px] ${lbl}`}>click to edit →</div>
            </button>
          </div>
        </div>
      </div>

      {/* ── Category grid ── */}
      <div className={card + ' p-4'}>
        <div className={h3}>🗂️ Quick Access — All Setting Categories</div>
        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-7 gap-2">
          {CATEGORIES.map(cat => {
            const changed = cat.settings.filter(s => {
              const v = values[s.key];
              return v !== undefined && String(v) !== String(s.default);
            }).length;
            return (
              <button key={cat.id} onClick={() => onNavigate(cat.id)}
                className={`relative flex flex-col items-center gap-1.5 p-3 rounded-2xl border transition-all hover:scale-[1.04] group
                  ${dark ? 'border-white/[0.05] bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/[0.12]' : 'border-gray-100 bg-gray-50 hover:bg-white hover:border-gray-200 hover:shadow-sm'}`}>
                {changed > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-orange-500 text-white text-[8px] flex items-center justify-center font-black">{changed > 9 ? '9+' : changed}</span>
                )}
                <span className="text-2xl group-hover:scale-110 transition-transform">{cat.icon}</span>
                <span className={`text-[9px] font-bold text-center leading-tight ${dark?'text-gray-500 group-hover:text-gray-300':'text-gray-500 group-hover:text-gray-700'}`}>{cat.label.split('/')[0].trim()}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Presets + Platform paths ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Presets */}
        <div className={card + ' p-4'}>
          <div className="flex items-center justify-between mb-3">
            <div className={h3.replace('mb-3','')}>⚡ Quick Presets</div>
            <button onClick={() => onSpecial('_presets')} className="text-[10px] text-violet-400 hover:underline">all presets →</button>
          </div>
          <div className="grid grid-cols-5 gap-2">
            {Object.entries(PRESETS).slice(0, 10).map(([key, p]) => (
              <button key={key} onClick={() => onApplyPreset(key)}
                className={`flex flex-col items-center gap-1 p-2.5 rounded-2xl border transition-all hover:scale-[1.05] group
                  ${dark ? 'border-white/[0.05] bg-white/[0.02] hover:border-orange-400/30 hover:bg-orange-500/5' : 'border-gray-100 bg-gray-50 hover:border-orange-200 hover:bg-orange-50'}`}>
                <span className="text-xl group-hover:scale-110 transition-transform">{p.emoji}</span>
                <span className={`text-[9px] font-bold text-center leading-tight ${dark?'text-gray-600 group-hover:text-orange-400':'text-gray-500 group-hover:text-orange-600'}`}>{p.label.split(' ')[0]}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Platform paths */}
        <div className={card + ' p-4'}>
          <div className={h3}>📂 Config File Locations</div>
          <div className="space-y-2">
            {[
              { icon:'🎮', name:'MS/Xbox Game Pass', path:'%LocalAppData%\\Packages\\StudioWildcard.4558480580BB9_1w2mm55455e38\\LocalState\\Saved\\UWPConfig\\UWP\\', color:'#3b82f6' },
              { icon:'🖥️', name:'Steam (ASE)', path:'[Steam]\\steamapps\\common\\ARK\\ShooterGame\\Saved\\Config\\WindowsNoEditor\\', color:'#22c55e' },
              { icon:'🕹️', name:'Epic Games', path:'C:\\Epic Games\\ARKSurvivalEvolved\\ShooterGame\\Saved\\Config\\WindowsNoEditor\\', color:'#a78bfa' },
              { icon:'🖥️', name:'Dedicated Server', path:'[Server]\\ShooterGame\\Saved\\Config\\WindowsServer\\', color:'#f97316' },
            ].map(p => (
              <div key={p.name} className={`rounded-xl px-3 py-2 border ${dark?'bg-white/[0.02] border-white/[0.05]':'bg-gray-50 border-gray-100'}`}>
                <div className="font-black text-[10px] mb-0.5" style={{ color: p.color }}>{p.icon} {p.name}</div>
                <code className={`text-[9px] break-all ${dark?'text-gray-700':'text-gray-400'}`}>{p.path}</code>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
