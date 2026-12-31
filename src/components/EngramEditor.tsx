import { useState, useMemo, useCallback } from 'react';
import { Theme } from '../App';

interface Props { theme: Theme; points: number[]; onChange: (p: number[]) => void; onClose: () => void; onCopy: (t: string, l: string) => void; }

const QUICK_VALUES = [0,8,10,15,20,30,50,100,200,500,1000];

export default function EngramEditor({ theme, points, onChange, onClose, onCopy }: Props) {
  const dark = theme === 'dark';
  const [bulkVal, setBulkVal] = useState(8);
  const [bulkFrom, setBulkFrom] = useState(1);
  const [bulkTo, setBulkTo] = useState(points.length);
  const [filterMode, setFilterMode] = useState<'all'|'modified'|'zero'>('all');
  const [search, setSearch] = useState('');

  const setAll = useCallback((v: number) => onChange(points.map(() => v)), [points, onChange]);
  const setOne = useCallback((i: number, v: number) => { const n = [...points]; n[i] = v; onChange(n); }, [points, onChange]);
  const applyBulk = useCallback(() => {
    const n = [...points];
    for(let i = Math.max(0, bulkFrom-1); i < Math.min(points.length, bulkTo); i++) n[i] = bulkVal;
    onChange(n);
  }, [points, bulkFrom, bulkTo, bulkVal, onChange]);
  const setLength = useCallback((len: number) => {
    if(len < 1 || len > 500) return;
    if(len > points.length) onChange([...points, ...Array(len-points.length).fill(8)]);
    else onChange(points.slice(0, len));
  }, [points, onChange]);

  const stats = useMemo(() => ({
    total: points.reduce((a,b)=>a+b,0),
    avg: points.length ? (points.reduce((a,b)=>a+b,0)/points.length).toFixed(1) : '0',
    max: Math.max(...points),
    min: Math.min(...points),
    modified: points.filter(p=>p!==8).length,
  }), [points]);

  const lines = useMemo(() => points.map(p=>`OverridePlayerLevelEngramPoints=${p}`).join('\n'), [points]);

  const displayPoints = useMemo(() => points.map((p,i)=>({p,i})).filter(({p,i})=>{
    if(filterMode==='modified' && p===8) return false;
    if(filterMode==='zero' && p!==0) return false;
    if(search && !String(i+1).includes(search) && !String(p).includes(search)) return false;
    return true;
  }), [points, filterMode, search]);

  const card = dark?'bg-gray-900 border-white/[0.06]':'bg-white border-gray-200';
  const inp = `border rounded-xl px-2 py-1.5 text-xs text-center outline-none focus:border-orange-500 transition-colors ${dark?'bg-gray-800/80 border-white/[0.08] text-white':'bg-gray-50 border-gray-200 text-gray-900'}`;
  const lbl = dark?'text-gray-600':'text-gray-400';
  const btnBase = `text-xs font-semibold px-2.5 py-1.5 rounded-xl border transition-all ${dark?'border-white/10 bg-white/5 hover:bg-white/10 text-gray-300':'border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-600'}`;
  const btnA = `text-xs font-semibold px-2.5 py-1.5 rounded-xl border bg-orange-600 border-orange-400/30 text-white`;

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="cat-banner bg-gradient-to-r from-fuchsia-700 to-purple-900 rounded-2xl p-5 border border-white/10 shadow-2xl flex items-center gap-4">
        <span className="text-4xl animate-breathe">📖</span>
        <div className="flex-1">
          <h2 className="text-lg font-black text-white">Engram Points Per Level Editor</h2>
          <p className="text-xs text-white/60 mt-0.5">Customize how many engram points players earn at each level. Goes in Game.ini under [/Script/ShooterGame.ShooterGameMode].</p>
        </div>
        <button onClick={onClose} className="text-white/50 hover:text-white text-xl w-9 h-9 flex items-center justify-center rounded-xl">×</button>
      </div>

      {/* Stats bar */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        {[
          {label:'Total Points',value:stats.total.toLocaleString(),color:'#8b5cf6'},
          {label:'Average/Level',value:stats.avg,color:'#f97316'},
          {label:'Max Points',value:stats.max,color:'#22c55e'},
          {label:'Customized Lvls',value:stats.modified,color:'#ec4899'},
          {label:'Total Levels',value:points.length,color:'#06b6d4'},
        ].map(s=>(
          <div key={s.label} className={`${card} border rounded-2xl p-3 text-center`}>
            <div className="text-xl font-black" style={{color:s.color}}>{s.value}</div>
            <div className={`text-[9px] font-semibold ${lbl}`}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className={`${card} border rounded-2xl p-4 space-y-3`}>
        {/* Quick set all */}
        <div className="flex flex-wrap gap-1.5 items-center">
          <span className={`text-[10px] font-black uppercase tracking-wider shrink-0 ${lbl}`}>Set All Levels:</span>
          {QUICK_VALUES.map(v=>(
            <button key={v} onClick={()=>setAll(v)} className={btnBase}>{v}</button>
          ))}
          <div className={`ml-auto flex items-center gap-1.5 text-[10px] ${lbl}`}>
            Levels: <input type="number" value={points.length} min={1} max={500} onChange={e=>setLength(Number(e.target.value))} className={`w-14 ${inp}`}/>
          </div>
        </div>

        {/* Bulk range */}
        <div className="flex flex-wrap gap-2 items-center">
          <span className={`text-[10px] font-black uppercase tracking-wider shrink-0 ${lbl}`}>Bulk Edit:</span>
          <span className={`text-[10px] ${lbl}`}>Levels</span>
          <input type="number" value={bulkFrom} min={1} max={points.length} onChange={e=>setBulkFrom(Number(e.target.value))} className={`w-14 ${inp}`}/>
          <span className={`text-[10px] ${lbl}`}>to</span>
          <input type="number" value={bulkTo} min={1} max={points.length} onChange={e=>setBulkTo(Number(e.target.value))} className={`w-14 ${inp}`}/>
          <span className={`text-[10px] ${lbl}`}>=</span>
          <input type="number" value={bulkVal} min={0} max={99999} onChange={e=>setBulkVal(Number(e.target.value))} className={`w-20 ${inp}`}/>
          <span className={`text-[10px] ${lbl}`}>pts</span>
          <button onClick={applyBulk} className={btnA}>Apply Range</button>
        </div>

        {/* Filter + search */}
        <div className="flex flex-wrap gap-2 items-center">
          <button onClick={()=>setFilterMode('all')} className={filterMode==='all'?btnA:btnBase}>All ({points.length})</button>
          <button onClick={()=>setFilterMode('modified')} className={filterMode==='modified'?btnA:btnBase}>Modified ({stats.modified})</button>
          <button onClick={()=>setFilterMode('zero')} className={filterMode==='zero'?btnA:btnBase}>Zero pts</button>
          <div className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border ${dark?'bg-white/[0.03] border-white/[0.07]':'bg-gray-50 border-gray-200'}`}>
            <span className={lbl}>🔍</span>
            <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Filter by level or value…" className="bg-transparent text-xs outline-none w-32"/>
          </div>
          <button onClick={()=>onCopy(lines,'Engram Points')} className="ml-auto text-xs font-bold px-4 py-1.5 rounded-xl bg-green-700 hover:bg-green-600 text-white transition-all">📋 Copy Output</button>
        </div>
      </div>

      {/* Grid */}
      <div className={`${card} border rounded-2xl p-4`}>
        <div className={`text-[10px] font-black uppercase tracking-wider mb-3 ${lbl}`}>Level Grid ({displayPoints.length} shown)</div>
        <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 lg:grid-cols-12 xl:grid-cols-15 gap-1.5 max-h-80 overflow-y-auto">
          {displayPoints.map(({p,i})=>(
            <div key={i} className={`flex flex-col items-center rounded-xl p-1.5 border transition-all ${p!==8?(dark?'border-fuchsia-500/40 bg-fuchsia-950/20':'border-fuchsia-300 bg-fuchsia-50'):(dark?'border-gray-800 bg-gray-800/50 hover:border-gray-700':'border-gray-100 bg-gray-50 hover:border-gray-200')}`}>
              <span className={`text-[9px] font-mono font-bold ${dark?'text-gray-700':'text-gray-400'}`}>L{i+1}</span>
              <input type="number" value={p} min={0} max={99999} onChange={e=>setOne(i,Number(e.target.value))}
                className={`w-full text-center text-[11px] py-0.5 font-mono font-bold bg-transparent border-0 outline-none focus:ring-1 focus:ring-fuchsia-500 rounded ${p!==8?'text-fuchsia-400':(dark?'text-gray-400':'text-gray-600')}`}/>
            </div>
          ))}
        </div>
      </div>

      {/* Preview */}
      <div className={`${card} border rounded-2xl p-4`}>
        <div className="flex items-center justify-between mb-2">
          <span className={`text-[10px] font-black uppercase tracking-wider ${lbl}`}>📄 Game.ini Output ({points.length} lines)</span>
          <button onClick={()=>onCopy(lines,'Engram Points')} className="text-xs font-bold px-3 py-1 rounded-xl bg-green-700 hover:bg-green-600 text-white transition-all">📋 Copy</button>
        </div>
        <pre className={`text-[10px] font-mono max-h-28 overflow-y-auto rounded-xl p-3 ${dark?'bg-gray-950 text-fuchsia-400':'bg-gray-50 text-fuchsia-700'}`}>{lines.slice(0,500)}{lines.length>500?'\n…':''}</pre>
      </div>
    </div>
  );
}
