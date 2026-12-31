import { useState, useMemo } from 'react';
import { SettingCategory } from '../data/settingsData';
import { Theme } from '../App';

interface ChangedItem { key:string; label:string; value:string|number|boolean; default:string|number|boolean; file:string; category:string; }
interface Props { theme:Theme; changed:ChangedItem[]; onReset:(k:string,d:string|number|boolean)=>void; onClose:()=>void; categories:SettingCategory[]; }

export default function ChangedSummary({ theme, changed, onReset, onClose, categories }: Props) {
  const dark = theme === 'dark';
  const [filter, setFilter] = useState<'all'|'gus'|'game'>('all');
  const [sort, setSort] = useState<'cat'|'file'|'key'>('cat');
  const [search, setSearch] = useState('');

  const getDefault = (key: string) => {
    for (const cat of categories) { const s = cat.settings.find(s=>s.key===key); if(s) return s.default; }
    return '';
  };

  const filtered = useMemo(() => {
    let list = changed.filter(c =>
      (filter==='all' || (filter==='gus'&&c.file==='GameUserSettings') || (filter==='game'&&c.file==='Game')) &&
      (!search || c.key.toLowerCase().includes(search.toLowerCase()) || c.label.toLowerCase().includes(search.toLowerCase()) || c.category.toLowerCase().includes(search.toLowerCase()))
    );
    list = [...list].sort((a,b) => {
      if (sort==='cat')  return a.category.localeCompare(b.category)||a.key.localeCompare(b.key);
      if (sort==='file') return a.file.localeCompare(b.file)||a.key.localeCompare(b.key);
      return a.key.localeCompare(b.key);
    });
    return list;
  }, [changed, filter, sort, search]);

  const gusCt  = changed.filter(c=>c.file==='GameUserSettings').length;
  const gameCt = changed.filter(c=>c.file==='Game').length;

  const card = dark ? 'bg-gray-950 border-white/[0.08]' : 'bg-white border-gray-200';
  const btnBase = `text-xs font-semibold px-3 py-1.5 rounded-xl border transition-all ${dark?'border-white/10 bg-white/5 hover:bg-white/10 text-gray-300':'border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-600'}`;
  const btnActive = `text-xs font-semibold px-3 py-1.5 rounded-xl border transition-all bg-orange-600 border-orange-400/40 text-white`;

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Banner */}
      <div className="cat-banner bg-gradient-to-r from-orange-700 to-amber-900 rounded-2xl p-5 border border-white/10 shadow-2xl">
        <div className="relative z-10 flex items-center gap-4">
          <span className="text-4xl animate-breathe">✏️</span>
          <div className="flex-1">
            <h2 className="text-lg font-black text-white">Modified Settings</h2>
            <p className="text-xs text-white/60 mt-0.5">
              {changed.length} total · GUS.ini: {gusCt} · Game.ini: {gameCt}
            </p>
          </div>
          <button onClick={onClose} className="text-white/50 hover:text-white text-xl w-9 h-9 flex items-center justify-center rounded-xl">×</button>
        </div>
      </div>

      {changed.length === 0 ? (
        <div className={`${card} border rounded-2xl py-20 text-center`}>
          <div className="text-5xl mb-4 animate-breathe">✅</div>
          <div className={`font-black text-lg ${dark?'text-gray-300':'text-gray-700'}`}>All at defaults</div>
          <div className={`text-sm mt-1 ${dark?'text-gray-600':'text-gray-400'}`}>Make some changes and they'll appear here</div>
        </div>
      ) : (
        <>
          {/* Controls */}
          <div className={`${card} border rounded-2xl p-3 flex flex-wrap gap-2 items-center`}>
            <div className="flex gap-1.5">
              {(['all','gus','game'] as const).map(f=>(
                <button key={f} onClick={()=>setFilter(f)} className={filter===f ? btnActive : btnBase}>
                  {f==='all'?`All (${changed.length})`:f==='gus'?`GUS (${gusCt})`:`Game.ini (${gameCt})`}
                </button>
              ))}
            </div>

            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs flex-1 max-w-52
              ${dark?'bg-white/[0.03] border-white/[0.07]':'bg-gray-50 border-gray-200'}`}>
              <span className={dark?'text-gray-600':'text-gray-400'}>🔍</span>
              <input type="text" placeholder="Filter changes…" value={search} onChange={e=>setSearch(e.target.value)}
                className="flex-1 bg-transparent outline-none text-xs"/>
              {search && <button onClick={()=>setSearch('')} className={dark?'text-gray-600':'text-gray-400'}>×</button>}
            </div>

            <div className="flex gap-1.5 ml-auto">
              <span className={`text-xs self-center ${dark?'text-gray-600':'text-gray-400'}`}>Sort:</span>
              {(['cat','file','key'] as const).map(s=>(
                <button key={s} onClick={()=>setSort(s)} className={sort===s?btnActive:btnBase}>
                  {s==='cat'?'Category':s==='file'?'File':'Key'}
                </button>
              ))}
            </div>
          </div>

          {/* Stats bar */}
          <div className={`${card} border rounded-2xl overflow-hidden`}>
            <div className={`px-4 py-3 border-b flex gap-4 text-xs ${dark?'border-white/[0.06] bg-white/[0.02]':'border-gray-100 bg-gray-50'}`}>
              <span className={dark?'text-gray-500':'text-gray-500'}>Showing {filtered.length} of {changed.length}</span>
              <span className="text-emerald-500 font-bold">GUS.ini: {gusCt}</span>
              <span className="text-blue-500 font-bold">Game.ini: {gameCt}</span>
            </div>

            <div className="max-h-[55vh] overflow-y-auto">
              {filtered.map((c, i) => (
                <div key={c.key}
                  className={`flex items-center gap-3 px-4 py-3 group transition-colors border-b last:border-0
                    ${dark?'border-white/[0.04] hover:bg-white/[0.02]':'border-gray-50 hover:bg-gray-50'}`}
                  style={{ animationDelay: `${i*10}ms` }}>

                  {/* Left */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap mb-0.5">
                      <span className={`text-xs font-semibold ${dark?'text-gray-200':'text-gray-800'}`}>{c.label}</span>
                      <span className={`text-[9px] px-1.5 py-0.5 rounded-md font-black mono
                        ${c.file==='Game'?(dark?'bg-blue-500/10 text-blue-400':'bg-blue-50 text-blue-600'):(dark?'bg-emerald-500/10 text-emerald-400':'bg-emerald-50 text-emerald-600')}`}>
                        {c.file==='Game'?'Game.ini':'GUS.ini'}
                      </span>
                      <span className={`text-[9px] px-1.5 py-0.5 rounded-md font-medium ${dark?'bg-white/5 text-gray-600':'bg-gray-100 text-gray-400'}`}>
                        {c.category}
                      </span>
                    </div>
                    <div className={`text-[10px] mono ${dark?'text-gray-600':'text-gray-400'}`}>{c.key}</div>
                  </div>

                  {/* Diff display */}
                  <div className="text-right shrink-0">
                    <div className="flex items-center gap-2 justify-end">
                      <span className={`text-[10px] mono px-2 py-0.5 rounded-lg ${dark?'bg-white/5 text-gray-600':'bg-gray-100 text-gray-500'}`}>
                        {String(c.default)}
                      </span>
                      <svg width="12" height="8" viewBox="0 0 12 8" fill="none" className="text-orange-400">
                        <path d="M0 4h10M7 1l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      <span className={`text-[10px] font-black mono px-2 py-0.5 rounded-lg ${dark?'bg-orange-500/15 text-orange-400':'bg-orange-100 text-orange-600'}`}>
                        {String(c.value)}
                      </span>
                    </div>
                  </div>

                  {/* Reset */}
                  <button onClick={()=>onReset(c.key, getDefault(c.key))}
                    data-tip="Reset to default"
                    className={`text-xs w-8 h-8 rounded-xl flex items-center justify-center font-bold opacity-0 group-hover:opacity-100 transition-all
                      ${dark?'text-gray-600 hover:text-orange-400 hover:bg-orange-500/10':'text-gray-400 hover:text-orange-600 hover:bg-orange-50'}`}>
                    ↺
                  </button>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
