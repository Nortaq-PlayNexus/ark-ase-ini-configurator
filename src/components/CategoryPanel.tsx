import { useState, useCallback, memo, useMemo } from 'react';
import { SettingCategory, Setting, ValuesMap } from '../data/settingsData';
import { Theme } from '../App';

interface Props {
  theme: Theme; category: SettingCategory; values: ValuesMap;
  onChange: (key: string, val: string | number | boolean) => void;
  onReset: (key: string, def: string | number | boolean) => void;
  showAdvanced: boolean; searchQuery: string;
}

function hl(text: string, q: string): React.ReactNode {
  if (!q.trim()) return text;
  const i = text.toLowerCase().indexOf(q.toLowerCase());
  if (i === -1) return text;
  return <>{text.slice(0, i)}<mark className="bg-yellow-400/30 text-inherit rounded px-0.5">{text.slice(i, i + q.length)}</mark>{text.slice(i + q.length)}</>;
}

function isChanged(s: Setting, v: ValuesMap) {
  const val = v[s.key];
  return val !== undefined && String(val) !== String(s.default);
}

// ── Toggle Switch ────────────────────────────────────────────────
const Toggle = memo(({ val, onChange, color = '#f97316' }: { val: boolean; onChange: (v: boolean) => void; color?: string }) => (
  <button role="switch" aria-checked={val} onClick={() => onChange(!val)}
    className="relative shrink-0 w-11 h-6 rounded-full transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-orange-500/50"
    style={{ background: val ? color : undefined, backgroundColor: val ? undefined : '#374151' }}>
    <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-md transition-transform duration-200 ${val ? 'translate-x-5' : 'translate-x-0'}`}
      style={{ boxShadow: val ? `0 2px 8px ${color}60` : '0 1px 4px rgba(0,0,0,0.25)' }}/>
  </button>
));

// ── Setting Card ─────────────────────────────────────────────────
const SettingCard = memo(function SettingCard({ s, values, onChange, onReset, dark, sq }: {
  s: Setting; values: ValuesMap;
  onChange: (k: string, v: string|number|boolean) => void;
  onReset: (k: string, d: string|number|boolean) => void;
  dark: boolean; sq: string;
}) {
  const val = values[s.key] !== undefined ? values[s.key] : s.default;
  const changed = isChanged(s, values);
  const [focused, setFocused] = useState(false);

  const borderStyle = s.danger
    ? { borderColor: '#ef444450', boxShadow: '0 0 0 1px #ef444420' }
    : changed
      ? { borderColor: '#f9731640', boxShadow: '0 0 0 1px #f9731615, 0 4px 16px #f9731608' }
      : focused
        ? { borderColor: '#f9731630' }
        : {};

  const bg = s.danger
    ? (dark ? 'bg-red-950/20' : 'bg-red-50/80')
    : changed
      ? (dark ? 'bg-orange-950/[0.08]' : 'bg-orange-50/60')
      : (dark ? 'bg-gray-900/70' : 'bg-white');

  const borderBase = dark ? 'border-white/[0.06]' : 'border-gray-200';
  const inp = `border rounded-xl px-3 py-2 text-xs outline-none transition-all focus:border-orange-500 focus:ring-2 focus:ring-orange-500/10
    ${dark ? 'bg-gray-800/80 border-white/[0.08] text-white placeholder-gray-600' : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400'}`;

  const fileBadge = s.file === 'Game'
    ? (dark ? 'bg-blue-500/[0.12] text-blue-400 border-blue-400/20' : 'bg-blue-50 text-blue-600 border-blue-200')
    : (dark ? 'bg-emerald-500/[0.12] text-emerald-400 border-emerald-400/20' : 'bg-emerald-50 text-emerald-600 border-emerald-200');

  const pct = s.type === 'slider' && s.min !== undefined && s.max !== undefined
    ? ((Number(val) - s.min) / (s.max - s.min)) * 100 : 0;

  return (
    <div className={`setting-card rounded-2xl border p-4 transition-all ${bg} ${borderBase}`}
      style={borderStyle}
      onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}>

      {/* Header */}
      <div className="flex items-start gap-2 mb-2">
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-baseline gap-1.5 mb-0.5">
            <span className={`text-[13px] font-semibold leading-snug ${dark?'text-gray-100':'text-gray-900'}`}>
              {hl(s.label, sq)}
            </span>
            {s.danger && (
              <span className="text-[9px] bg-red-500/15 text-red-400 border border-red-400/25 px-1.5 py-0.5 rounded-full font-black tracking-wide">⚠ DANGER</span>
            )}
            {s.advanced && (
              <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-semibold border ${dark?'bg-violet-500/10 text-violet-400 border-violet-400/20':'bg-violet-50 text-violet-600 border-violet-200'}`}>advanced</span>
            )}
            {changed && (
              <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-black border ${dark?'bg-orange-500/10 text-orange-400 border-orange-400/20':'bg-orange-100 text-orange-600 border-orange-200'}`}>modified</span>
            )}
            <span className={`text-[9px] px-1.5 py-0.5 rounded-md font-black border ${fileBadge}`}>
              {s.file === 'Game' ? 'Game.ini' : 'GUS.ini'}
            </span>
          </div>
          <div className={`text-[10px] font-mono ${dark?'text-gray-700':'text-gray-400'}`}>{hl(s.key, sq)}</div>
        </div>
        {changed && (
          <button onClick={() => onReset(s.key, s.default)} data-tip={`Reset to: ${s.default}`}
            className={`shrink-0 w-7 h-7 rounded-xl flex items-center justify-center text-sm font-bold transition-all
              ${dark?'text-gray-700 hover:text-orange-400 hover:bg-orange-500/10':'text-gray-400 hover:text-orange-600 hover:bg-orange-50'}`}>
            ↺
          </button>
        )}
      </div>

      {/* Description */}
      <p className={`text-[11px] mb-3 leading-relaxed ${dark?'text-gray-500':'text-gray-500'}`}>
        {hl(s.description, sq)}
      </p>

      {/* Controls */}
      {s.type === 'boolean' && (
        <div className="flex items-center gap-3">
          <Toggle val={!!val} onChange={v => onChange(s.key, v)} color="#f97316"/>
          <span className={`text-xs font-semibold select-none ${val ? 'text-orange-400' : (dark?'text-gray-600':'text-gray-400')}`}>
            {val ? 'Enabled' : 'Disabled'}
          </span>
          <div className={`ml-auto text-[10px] ${dark?'text-gray-700':'text-gray-400'}`}>
            Default: <span className="font-mono">{String(s.default)}</span>
          </div>
        </div>
      )}

      {s.type === 'slider' && (
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="relative flex-1">
              <input type="range" min={s.min} max={s.max} step={s.step} value={Number(val)}
                onChange={e => onChange(s.key, parseFloat(e.target.value))}
                className="w-full cursor-pointer"
                style={{
                  background: `linear-gradient(to right, #f97316 ${pct}%, ${dark?'#1e293b':'#e2e8f0'} ${pct}%)`,
                  borderRadius: '99px', height: '4px'
                }}/>
            </div>
            <input type="number" min={s.min} max={s.max} step={s.step} value={Number(val)}
              onChange={e => { const n = parseFloat(e.target.value); if (!isNaN(n)) onChange(s.key, n); }}
              className={`w-20 text-xs text-center ${inp}`}/>
          </div>
          <div className={`flex justify-between text-[10px] ${dark?'text-gray-700':'text-gray-400'}`}>
            <span>{s.min}</span>
            <span>Default: <strong className="font-mono">{s.default}</strong></span>
            <span>{s.max}</span>
          </div>
        </div>
      )}

      {s.type === 'number' && (
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1">
            <button onClick={() => onChange(s.key, Math.max(s.min ?? -Infinity, Number(val) - (s.step ?? 1)))}
              className={`w-7 h-7 rounded-lg border text-sm font-bold flex items-center justify-center transition-all active:scale-95
                ${dark?'border-white/[0.08] bg-white/[0.04] hover:bg-white/[0.08] text-gray-400':'border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-500'}`}>−</button>
            <input type="number" min={s.min} max={s.max} step={s.step} value={Number(val)}
              onChange={e => { const n = parseFloat(e.target.value); if (!isNaN(n)) onChange(s.key, n); }}
              className={`w-28 text-center ${inp}`}/>
            <button onClick={() => onChange(s.key, Math.min(s.max ?? Infinity, Number(val) + (s.step ?? 1)))}
              className={`w-7 h-7 rounded-lg border text-sm font-bold flex items-center justify-center transition-all active:scale-95
                ${dark?'border-white/[0.08] bg-white/[0.04] hover:bg-white/[0.08] text-gray-400':'border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-500'}`}>+</button>
          </div>
          <span className={`text-[10px] ${dark?'text-gray-700':'text-gray-400'}`}>
            Default: <strong className="font-mono">{s.default}</strong>
            {s.min !== undefined && s.max !== undefined && <> · {s.min}–{s.max}</>}
          </span>
        </div>
      )}

      {s.type === 'string' && (
        <input type="text" value={String(val)} onChange={e => onChange(s.key, e.target.value)}
          placeholder={s.default ? String(s.default) : '(empty)'}
          className={`w-full max-w-sm ${inp}`}/>
      )}

      {s.type === 'textarea' && (
        <textarea value={String(val)} onChange={e => onChange(s.key, e.target.value)}
          placeholder={String(s.default) || '(empty)'} rows={3}
          className={`w-full resize-y ${inp}`}/>
      )}

      {s.type === 'select' && s.options && (
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <select value={String(val)} onChange={e => onChange(s.key, e.target.value)}
              className={`appearance-none pr-8 pl-3 py-2 text-xs rounded-xl border outline-none transition-all cursor-pointer focus:border-orange-500 focus:ring-2 focus:ring-orange-500/10
                ${dark?'bg-gray-800/80 border-white/[0.08] text-white':'bg-gray-50 border-gray-200 text-gray-900'}`}>
              {s.options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
            <svg className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none w-3 h-3 opacity-40" fill="currentColor" viewBox="0 0 10 6"><path d="M0 0l5 6 5-6z"/></svg>
          </div>
          <span className={`text-[10px] ${dark?'text-gray-700':'text-gray-400'}`}>
            Default: <span className="font-mono">{s.default || '(none)'}</span>
          </span>
        </div>
      )}
    </div>
  );
});

// ── Divider ─────────────────────────────────────────────────────
function Divider({ label, color, dark }: { label: string; color: string; dark: boolean }) {
  return (
    <div className="flex items-center gap-3 py-1">
      <div className={`h-px flex-1 ${dark?'bg-white/[0.05]':'bg-gray-100'}`}/>
      <span className={`text-[10px] font-black uppercase tracking-[.1em] px-2 ${color}`}>{label}</span>
      <div className={`h-px flex-1 ${dark?'bg-white/[0.05]':'bg-gray-100'}`}/>
    </div>
  );
}

// ── Main ────────────────────────────────────────────────────────
export default function CategoryPanel({ theme, category, values, onChange, onReset, showAdvanced, searchQuery }: Props) {
  const dark = theme === 'dark';
  const [showAllAdv, setShowAllAdv] = useState(false);
  const eff = showAdvanced || showAllAdv;

  const gus  = useMemo(() => category.settings.filter(s => s.file === 'GameUserSettings' && (eff || !s.advanced)), [category, eff]);
  const game = useMemo(() => category.settings.filter(s => s.file === 'Game'             && (eff || !s.advanced)), [category, eff]);
  const hiddenCount = category.settings.filter(s => s.advanced).length;
  const changedCount = category.settings.filter(s => isChanged(s, values)).length;

  const handleChange = useCallback((k: string, v: string|number|boolean) => onChange(k, v), [onChange]);
  const handleReset  = useCallback((k: string, d: string|number|boolean) => onReset(k, d),  [onReset]);

  return (
    <div className="space-y-4 pb-8">

      {/* Banner */}
      {category.id !== 'search' && (
        <div className={`cat-banner bg-gradient-to-r ${category.color} rounded-3xl p-5 border border-white/[0.08] shadow-2xl`}
          style={{ boxShadow: '0 8px 40px rgba(0,0,0,0.25)' }}>
          <div className="relative z-10 flex items-center gap-4">
            <span className="text-4xl animate-breathe drop-shadow-lg">{category.icon}</span>
            <div className="flex-1">
              <h1 className="text-xl font-black text-white tracking-tight leading-none">{category.label}</h1>
              <p className="text-xs text-white/55 mt-1 leading-relaxed">{category.description}</p>
            </div>
            <div className="flex gap-2 shrink-0">
              {changedCount > 0 && (
                <div className="flex items-center gap-1.5 bg-black/[0.25] backdrop-blur-sm rounded-xl px-3 py-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse"/>
                  <span className="text-xs font-bold text-orange-300">{changedCount} modified</span>
                </div>
              )}
              <div className="bg-black/[0.2] backdrop-blur-sm rounded-xl px-3 py-1.5">
                <span className="text-xs text-white/50 font-semibold">{category.settings.length} settings</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* File path info on server tab */}
      {category.id === 'server' && (
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-2">
          {[
            { icon:'🎮', name:'MS/Xbox Game Pass', path:'%LocalAppData%\\Packages\\StudioWildcard.4558…\\UWP\\', color:'#3b82f6', bg: 'bg-blue-500/[0.06] border-blue-500/[0.15]' },
            { icon:'🖥️', name:'Steam (ASE)',        path:'…\\ARK\\ShooterGame\\Saved\\Config\\WindowsNoEditor\\', color:'#22c55e', bg: 'bg-emerald-500/[0.06] border-emerald-500/[0.15]' },
            { icon:'🕹️', name:'Epic Games',         path:'C:\\Epic Games\\ARKSurvivalEvolved\\…\\WindowsNoEditor\\', color:'#a78bfa', bg: 'bg-violet-500/[0.06] border-violet-500/[0.15]' },
            { icon:'🖥️', name:'Dedicated Server',   path:'[Server]\\ShooterGame\\Saved\\Config\\WindowsServer\\', color:'#f97316', bg: 'bg-orange-500/[0.06] border-orange-500/[0.15]' },
          ].map(c => (
            <div key={c.name} className={`rounded-2xl p-3.5 border ${c.bg}`}>
              <div className="font-black text-[11px] mb-1.5" style={{color:c.color}}>{c.icon} {c.name}</div>
              <code className="text-[10px] break-all leading-snug block" style={{color:`${c.color}70`}}>{c.path}</code>
            </div>
          ))}
        </div>
      )}

      {/* Hidden notice */}
      {!eff && hiddenCount > 0 && (
        <div className={`flex items-center gap-3 px-4 py-3 rounded-2xl border text-xs
          ${dark?'bg-violet-500/[0.06] border-violet-400/[0.15] text-violet-400':'bg-violet-50 border-violet-200 text-violet-600'}`}>
          <span>🔬</span>
          <span>{hiddenCount} advanced settings hidden</span>
          <button onClick={() => setShowAllAdv(true)}
            className={`ml-auto px-3 py-1 rounded-xl text-[11px] font-bold transition-all
              ${dark?'bg-violet-500/15 hover:bg-violet-500/25 text-violet-300':'bg-violet-100 hover:bg-violet-200 text-violet-700'}`}>
            Reveal
          </button>
        </div>
      )}

      {/* GUS settings */}
      {gus.length > 0 && (
        <div className="space-y-2">
          {category.id !== 'search' && <Divider label="📄 GameUserSettings.ini" color={dark?'text-emerald-500':'text-emerald-600'} dark={dark}/>}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-2">
            {gus.map(s => <SettingCard key={s.key} s={s} values={values} onChange={handleChange} onReset={handleReset} dark={dark} sq={searchQuery}/>)}
          </div>
        </div>
      )}

      {/* Game.ini settings */}
      {game.length > 0 && (
        <div className="space-y-2">
          {category.id !== 'search' && <Divider label="📄 Game.ini" color={dark?'text-blue-500':'text-blue-600'} dark={dark}/>}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-2">
            {game.map(s => <SettingCard key={s.key} s={s} values={values} onChange={handleChange} onReset={handleReset} dark={dark} sq={searchQuery}/>)}
          </div>
        </div>
      )}

      {/* Empty */}
      {gus.length === 0 && game.length === 0 && (
        <div className={`py-20 text-center ${dark?'text-gray-700':'text-gray-300'}`}>
          <div className="text-5xl mb-4 animate-breathe">🔍</div>
          <div className="text-sm font-medium">No settings found</div>
        </div>
      )}
    </div>
  );
}
