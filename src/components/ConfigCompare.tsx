import { useState, useMemo } from 'react';
import { CATEGORIES, ValuesMap, buildDefaults } from '../data/settingsData';
import { PRESETS } from '../data/presets';
import { Theme } from '../App';

interface Props { theme: Theme; currentValues: ValuesMap; onClose: () => void; }

type CompareTarget = 'vanilla' | string; // preset key or 'vanilla'

export default function ConfigCompare({ theme, currentValues, onClose }: Props) {
  const dark = theme === 'dark';
  const [target, setTarget] = useState<CompareTarget>('vanilla');
  const [filterDiffs, setFilterDiffs] = useState(true);

  const targetValues: ValuesMap = useMemo(() => {
    if (target === 'vanilla') return buildDefaults();
    const preset = PRESETS[target];
    if (!preset) return buildDefaults();
    const base = buildDefaults();
    for (const [k, v] of Object.entries(preset.values))
      if (v !== undefined) base[k] = v as string|number|boolean;
    return base;
  }, [target]);

  const allSettings = CATEGORIES.flatMap(cat => cat.settings.map(s => ({ ...s, catLabel: cat.label })));

  const comparisons = useMemo(() => {
    return allSettings.map(s => {
      const current = currentValues[s.key] !== undefined ? currentValues[s.key] : s.default;
      const comp    = targetValues[s.key]  !== undefined ? targetValues[s.key]  : s.default;
      return {
        ...s,
        currentVal: current,
        compVal:    comp,
        different:  String(current) !== String(comp),
        currentChanged: String(current) !== String(s.default),
        compChanged:    String(comp)    !== String(s.default),
      };
    });
  }, [allSettings, currentValues, targetValues]);

  const diffs = comparisons.filter(c => c.different);
  const shown = filterDiffs ? diffs : comparisons;
  const gusDiffs  = diffs.filter(c => c.file === 'GameUserSettings').length;
  const gameDiffs = diffs.filter(c => c.file === 'Game').length;

  const card = dark ? 'bg-gray-900 border-white/[0.06]' : 'bg-white border-gray-200';
  const btnBase = `text-xs font-semibold px-3 py-1.5 rounded-xl border transition-all ${dark?'border-white/10 bg-white/5 hover:bg-white/10 text-gray-300':'border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-600'}`;
  const btnActive = `text-xs font-semibold px-3 py-1.5 rounded-xl border bg-orange-600 border-orange-400/30 text-white transition-all`;
  const label = dark ? 'text-gray-600' : 'text-gray-400';

  const targetName = target === 'vanilla' ? 'Vanilla Defaults' : (PRESETS[target]?.label ?? target);

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="cat-banner bg-gradient-to-r from-blue-700 to-violet-900 rounded-2xl p-5 border border-white/10 shadow-2xl flex items-center gap-4">
        <span className="text-4xl">⚖️</span>
        <div className="flex-1">
          <h2 className="text-lg font-black text-white">Config Comparison</h2>
          <p className="text-xs text-white/60 mt-0.5">Compare your current settings side-by-side with vanilla defaults or any preset configuration.</p>
        </div>
        <button onClick={onClose} className="text-white/50 hover:text-white text-xl w-9 h-9 flex items-center justify-center rounded-xl">×</button>
      </div>

      {/* Target selector + stats */}
      <div className={`${card} border rounded-2xl p-4 space-y-3`}>
        <div className="flex flex-wrap gap-2 items-center">
          <span className={`text-xs font-black uppercase tracking-wider ${label}`}>Compare against:</span>
          <button onClick={()=>setTarget('vanilla')} className={target==='vanilla'?btnActive:btnBase}>📋 Vanilla Defaults</button>
          {Object.entries(PRESETS).map(([k, p]) => (
            <button key={k} onClick={()=>setTarget(k)} className={target===k?btnActive:btnBase}>{p.emoji} {p.label}</button>
          ))}
        </div>
        <div className="flex gap-4 flex-wrap">
          <div className={`flex gap-3 px-3 py-2 rounded-xl ${dark?'bg-white/[0.03]':'bg-gray-50'}`}>
            <span className="text-orange-400 font-black text-sm">{diffs.length}</span>
            <span className={`text-xs ${label}`}>total differences</span>
          </div>
          <div className={`flex gap-2 px-3 py-2 rounded-xl ${dark?'bg-white/[0.03]':'bg-gray-50'}`}>
            <span className="text-emerald-400 font-black text-sm">{gusDiffs}</span>
            <span className={`text-xs ${label}`}>GUS.ini</span>
          </div>
          <div className={`flex gap-2 px-3 py-2 rounded-xl ${dark?'bg-white/[0.03]':'bg-gray-50'}`}>
            <span className="text-blue-400 font-black text-sm">{gameDiffs}</span>
            <span className={`text-xs ${label}`}>Game.ini</span>
          </div>
          <label className={`flex items-center gap-1.5 text-xs cursor-pointer ml-auto ${label}`}>
            <input type="checkbox" checked={filterDiffs} onChange={e=>setFilterDiffs(e.target.checked)} className="accent-orange-500"/>
            Show only differences
          </label>
        </div>
      </div>

      {/* Comparison table */}
      <div className={`${card} border rounded-2xl overflow-hidden`}>
        {/* Header */}
        <div className={`grid grid-cols-12 gap-2 px-4 py-3 border-b text-[10px] font-black uppercase tracking-wider ${dark?'border-white/[0.05] bg-white/[0.02]':'border-gray-100 bg-gray-50'} ${label}`}>
          <div className="col-span-4">Setting</div>
          <div className="col-span-3">Your Config</div>
          <div className="col-span-1 text-center">vs</div>
          <div className="col-span-3">{targetName}</div>
          <div className="col-span-1">File</div>
        </div>

        <div className="max-h-[60vh] overflow-y-auto divide-y divide-white/[0.03]">
          {shown.map(c => (
            <div key={c.key} className={`grid grid-cols-12 gap-2 px-4 py-2.5 items-center transition-colors ${dark?'hover:bg-white/[0.02]':'hover:bg-gray-50'}`}>
              <div className="col-span-4 min-w-0">
                <div className={`text-xs font-semibold truncate ${dark?'text-gray-300':'text-gray-700'}`}>{c.label}</div>
                <div className={`text-[9px] mono truncate ${label}`}>{c.key}</div>
              </div>
              <div className="col-span-3">
                <div className={`text-xs font-black mono px-2 py-1 rounded-lg ${
                  c.currentChanged
                    ? (dark?'bg-orange-500/15 text-orange-400':'bg-orange-100 text-orange-600')
                    : (dark?'bg-white/5 text-gray-400':'bg-gray-100 text-gray-500')
                }`}>{String(c.currentVal)}</div>
              </div>
              <div className="col-span-1 flex justify-center">
                {c.different
                  ? <svg width="16" height="8" viewBox="0 0 16 8" fill="none"><path d="M0 4h12M8 1l4 3-4 3" stroke="#f97316" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  : <span className="text-emerald-500 text-sm">✓</span>
                }
              </div>
              <div className="col-span-3">
                <div className={`text-xs font-black mono px-2 py-1 rounded-lg ${
                  c.compChanged
                    ? (dark?'bg-blue-500/15 text-blue-400':'bg-blue-100 text-blue-600')
                    : (dark?'bg-white/5 text-gray-400':'bg-gray-100 text-gray-500')
                }`}>{String(c.compVal)}</div>
              </div>
              <div className="col-span-1">
                <span className={`text-[9px] px-1.5 py-0.5 rounded font-black mono ${c.file==='Game'?(dark?'bg-blue-500/10 text-blue-400':'bg-blue-50 text-blue-600'):(dark?'bg-emerald-500/10 text-emerald-400':'bg-emerald-50 text-emerald-600')}`}>
                  {c.file==='Game'?'game':'gus'}
                </span>
              </div>
            </div>
          ))}
          {shown.length === 0 && (
            <div className={`text-center py-16 ${dark?'text-gray-700':'text-gray-300'}`}>
              <div className="text-4xl mb-3">✅</div>
              <div className="font-bold">Your config matches {targetName} exactly!</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
