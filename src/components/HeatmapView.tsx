import { useMemo, useState } from 'react';
import { CATEGORIES, ValuesMap } from '../data/settingsData';
import { Theme } from '../App';

interface Props { theme: Theme; values: ValuesMap; onNavigate: (cat: string) => void; onClose: () => void; }

export default function HeatmapView({ theme, values, onNavigate, onClose }: Props) {
  const dark = theme === 'dark';
  const [mode, setMode] = useState<'changed'|'danger'|'advanced'>('changed');

  const data = useMemo(() => CATEGORIES.map(cat => {
    const total = cat.settings.length;
    const changed = cat.settings.filter(s => { const v = values[s.key]; return v !== undefined && String(v) !== String(s.default); }).length;
    const danger = cat.settings.filter(s => s.danger).length;
    const advanced = cat.settings.filter(s => s.advanced).length;
    const pct = mode === 'changed' ? changed/total : mode === 'danger' ? danger/total : advanced/total;
    const count = mode === 'changed' ? changed : mode === 'danger' ? danger : advanced;
    return { cat, total, changed, danger, advanced, pct, count };
  }), [values, mode]);

  const max = Math.max(...data.map(d => d.pct), 0.01);

  const getColor = (pct: number) => {
    const norm = pct / max;
    if (norm === 0) return dark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.04)';
    if (mode === 'changed') return `rgba(249,115,22,${0.1 + norm * 0.85})`;
    if (mode === 'danger')  return `rgba(239,68,68,${0.1 + norm * 0.85})`;
    return `rgba(139,92,246,${0.1 + norm * 0.85})`;
  };

  const accentColor = mode === 'changed' ? '#f97316' : mode === 'danger' ? '#ef4444' : '#8b5cf6';

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="cat-banner bg-gradient-to-r from-violet-700 to-indigo-900 rounded-2xl p-5 border border-white/10 shadow-2xl flex items-center gap-4">
        <span className="text-4xl animate-breathe">🗺️</span>
        <div className="flex-1">
          <h2 className="text-lg font-black text-white">Settings Heatmap</h2>
          <p className="text-xs text-white/60 mt-0.5">Visual overview of which categories have the most changes, dangers, or advanced settings.</p>
        </div>
        <button onClick={onClose} className="text-white/50 hover:text-white text-xl w-9 h-9 flex items-center justify-center rounded-xl">×</button>
      </div>

      <div className="flex gap-2">
        {(['changed','danger','advanced'] as const).map(m => (
          <button key={m} onClick={() => setMode(m)}
            className={`text-xs font-bold px-4 py-2 rounded-xl border transition-all capitalize ${mode===m?'text-white border-transparent':'border-white/10 text-gray-400 hover:text-gray-200'}`}
            style={mode===m?{background:m==='changed'?'#f97316':m==='danger'?'#ef4444':'#8b5cf6'}:{}}>
            {m==='changed'?'✏️ Modified':m==='danger'?'⚠️ Danger':'🔬 Advanced'} Settings
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
        {data.map(({ cat, total, pct, count }) => (
          <button key={cat.id} onClick={() => onNavigate(cat.id)}
            className={`group relative flex flex-col items-center gap-2 p-4 rounded-2xl border transition-all hover:scale-[1.04] hover:shadow-xl text-center`}
            style={{ background: getColor(pct), borderColor: pct > 0 ? `${accentColor}30` : (dark?'rgba(255,255,255,0.05)':'rgba(0,0,0,0.07)') }}>
            <span className="text-3xl group-hover:scale-110 transition-transform">{cat.icon}</span>
            <div className={`text-xs font-bold leading-tight ${dark?'text-gray-200':'text-gray-800'}`}>{cat.label}</div>
            <div className="flex items-center gap-1.5">
              <div className={`text-lg font-black`} style={{color: count>0?accentColor:(dark?'#4b5563':'#9ca3af')}}>{count}</div>
              <div className={`text-[10px] ${dark?'text-gray-600':'text-gray-400'}`}>/ {total}</div>
            </div>
            {/* Bar */}
            <div className={`w-full h-1.5 rounded-full ${dark?'bg-white/10':'bg-black/10'} overflow-hidden`}>
              <div className="h-full rounded-full transition-all" style={{width:`${pct*100}%`, background:accentColor}}/>
            </div>
            {count > 0 && (
              <div className="absolute top-2 right-2 text-[9px] font-black px-1.5 py-0.5 rounded-full" style={{background:`${accentColor}25`,color:accentColor}}>
                {Math.round(pct*100)}%
              </div>
            )}
          </button>
        ))}
      </div>

      <div className={`flex items-center gap-6 px-4 py-3 rounded-2xl border ${dark?'bg-white/[0.02] border-white/[0.05]':'bg-gray-50 border-gray-100'}`}>
        <div className="flex items-center gap-2">
          <div className="w-16 h-2 rounded-full" style={{background:`linear-gradient(to right, transparent, ${accentColor})`}}/>
          <span className={`text-[10px] ${dark?'text-gray-600':'text-gray-400'}`}>Low → High</span>
        </div>
        <div className={`text-[10px] ${dark?'text-gray-600':'text-gray-400'}`}>
          Total {mode}: <strong style={{color:accentColor}}>{data.reduce((a,d)=>a+d.count,0)}</strong> across all categories
        </div>
        <div className={`ml-auto text-[10px] ${dark?'text-gray-700':'text-gray-300'}`}>Click any cell to navigate</div>
      </div>
    </div>
  );
}
