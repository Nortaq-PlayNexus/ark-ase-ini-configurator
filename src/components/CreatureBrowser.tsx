import { useState, useMemo, useCallback } from 'react';
import { ALL_CREATURES, Creature, MAP_LABELS, MAP_KEYS, CREATURE_TYPES, MapKey, CreatureType, Diet } from '../data/creatures';
import { Theme } from '../App';

interface Props { theme: Theme; onClose: () => void; onNavigate: (cat: string) => void; }

const DIET_COLORS: Record<Diet, string> = {
  Carnivore: 'text-red-400 bg-red-500/10 border-red-500/20',
  Herbivore:  'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  Omnivore:   'text-yellow-400 bg-yellow-500/10 border-yellow-500/20',
  Piscivore:  'text-blue-400 bg-blue-500/10 border-blue-500/20',
  Special:    'text-purple-400 bg-purple-500/10 border-purple-500/20',
};
const TYPE_ICONS: Record<CreatureType, string> = {
  Dinosaur:'🦖', Mammal:'🐻', Bird:'🐦', Reptile:'🦎', Fish:'🐟',
  Invertebrate:'🦂', Amphibian:'🐸', Mythical:'🐉', Boss:'💀', Mechanical:'🤖', Aquatic:'🐋'
};
const DIFF_COLORS = ['','text-emerald-400','text-yellow-400','text-orange-400','text-red-400','text-red-600'];
const DIFF_LABELS = ['','Easy','Medium','Hard','Very Hard','Extreme'];

function StatBar({ label, val, color }: { label: string; val: number; color: string }) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="text-[9px] text-gray-600 w-8 text-right font-mono">{label}</span>
      <div className="flex-1 h-1.5 bg-gray-800 rounded-full overflow-hidden">
        <div className={`h-full rounded-full transition-all ${color}`} style={{ width: `${val}%` }} />
      </div>
      <span className="text-[9px] text-gray-600 w-4 font-mono">{val}</span>
    </div>
  );
}

export default function CreatureBrowser({ theme, onClose, onNavigate }: Props) {
  const dark = theme === 'dark';
  const [search, setSearch] = useState('');
  const [mapFilter, setMapFilter] = useState<MapKey | 'All'>('All');
  const [typeFilter, setTypeFilter] = useState<CreatureType | 'All'>('All');
  const [dietFilter, setDietFilter] = useState<Diet | 'All'>('All');
  const [tameFilter, setTameFilter] = useState<'all' | 'tameable' | 'untameable' | 'rideable' | 'breedable'>('all');
  const [sortBy, setSortBy] = useState<'name' | 'difficulty' | 'type' | 'hp'>('name');
  const [selected, setSelected] = useState<Creature | null>(null);
  const [view, setView] = useState<'grid' | 'list'>('grid');

  const filtered = useMemo(() => {
    let list = [...ALL_CREATURES];
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(c =>
        c.name.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        c.role.toLowerCase().includes(q) ||
        c.highlights.some(h => h.toLowerCase().includes(q)) ||
        c.spawnTag.toLowerCase().includes(q)
      );
    }
    if (mapFilter !== 'All') list = list.filter(c => c.maps.includes(mapFilter as MapKey));
    if (typeFilter !== 'All') list = list.filter(c => c.type === typeFilter);
    if (dietFilter !== 'All') list = list.filter(c => c.diet === dietFilter);
    if (tameFilter === 'tameable')   list = list.filter(c => c.tameable);
    if (tameFilter === 'untameable') list = list.filter(c => !c.tameable);
    if (tameFilter === 'rideable')   list = list.filter(c => c.rideable);
    if (tameFilter === 'breedable')  list = list.filter(c => c.breedable);

    list.sort((a, b) => {
      if (sortBy === 'name')       return a.name.localeCompare(b.name);
      if (sortBy === 'difficulty') return a.tameDifficulty - b.tameDifficulty;
      if (sortBy === 'type')       return a.type.localeCompare(b.type);
      if (sortBy === 'hp')         return b.stats.hp - a.stats.hp;
      return 0;
    });
    return list;
  }, [search, mapFilter, typeFilter, dietFilter, tameFilter, sortBy]);

  const handleSelect = useCallback((c: Creature) => setSelected(prev => prev?.id === c.id ? null : c), []);

  const card = dark ? 'bg-gray-950 border-white/[0.08]' : 'bg-white border-gray-200';
  const cardInner = dark ? 'bg-gray-900/60 border-white/[0.06]' : 'bg-white border-gray-200';
  const btn = `text-xs font-semibold px-3 py-1.5 rounded-xl border transition-all ${dark?'border-white/10 bg-white/5 hover:bg-white/10 text-gray-300':'border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-600'}`;
  const btnActive = `text-xs font-semibold px-3 py-1.5 rounded-xl border transition-all bg-orange-600 border-orange-400/30 text-white`;

  const stats_total = ALL_CREATURES.length;
  const tameable_total = ALL_CREATURES.filter(c => c.tameable).length;
  const rideable_total = ALL_CREATURES.filter(c => c.rideable).length;

  return (
    <div className="space-y-4 animate-fade-in">
      {/* ── Banner ── */}
      <div className="cat-banner bg-gradient-to-r from-green-700 to-teal-900 rounded-2xl p-5 border border-white/10 shadow-2xl">
        <div className="relative z-10 flex items-center gap-4">
          <span className="text-5xl animate-breathe">🦕</span>
          <div className="flex-1">
            <h1 className="text-2xl font-black text-white leading-none">Complete Creature Database</h1>
            <p className="text-sm text-white/60 mt-1">Every single ARK creature across all maps and DLCs — searchable, filterable, with full details</p>
          </div>
          <div className="hidden md:flex gap-3 shrink-0">
            <div className="bg-black/25 backdrop-blur rounded-2xl px-4 py-2 text-center">
              <div className="text-2xl font-black text-white">{stats_total}</div>
              <div className="text-[10px] text-white/50 font-semibold">Total</div>
            </div>
            <div className="bg-black/25 backdrop-blur rounded-2xl px-4 py-2 text-center">
              <div className="text-2xl font-black text-emerald-400">{tameable_total}</div>
              <div className="text-[10px] text-white/50 font-semibold">Tameable</div>
            </div>
            <div className="bg-black/25 backdrop-blur rounded-2xl px-4 py-2 text-center">
              <div className="text-2xl font-black text-blue-400">{rideable_total}</div>
              <div className="text-[10px] text-white/50 font-semibold">Rideable</div>
            </div>
          </div>
          <button onClick={onClose} className="text-white/50 hover:text-white text-xl w-9 h-9 flex items-center justify-center rounded-xl shrink-0">×</button>
        </div>
      </div>

      {/* ── Filter bar ── */}
      <div className={`${card} border rounded-2xl p-4 space-y-3`}>
        {/* Search */}
        <div className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl border ${dark?'bg-white/[0.03] border-white/[0.08]':'bg-gray-50 border-gray-200'}`}>
          <span className="text-lg">🔍</span>
          <input type="text" value={search} onChange={e=>setSearch(e.target.value)}
            placeholder="Search creatures, roles, highlights…"
            className="flex-1 bg-transparent text-sm outline-none" autoFocus />
          {search && <button onClick={()=>setSearch('')} className={dark?'text-gray-600 hover:text-gray-300':'text-gray-400'}>×</button>}
          <span className={`text-xs font-mono ${dark?'text-gray-700':'text-gray-400'}`}>{filtered.length} / {stats_total}</span>
        </div>

        {/* Filters row 1 — Map */}
        <div className="flex flex-wrap gap-1.5 items-center">
          <span className={`text-[10px] font-black uppercase tracking-wider shrink-0 ${dark?'text-gray-600':'text-gray-400'}`}>🗺️ Map:</span>
          <button onClick={()=>setMapFilter('All')} className={mapFilter==='All'?btnActive:btn}>All</button>
          {MAP_KEYS.map(m => (
            <button key={m} onClick={()=>setMapFilter(m)} className={mapFilter===m?btnActive:btn}>
              {MAP_LABELS[m].split(' ').slice(1).join(' ')}
            </button>
          ))}
        </div>

        {/* Filters row 2 — Type + Diet */}
        <div className="flex flex-wrap gap-1.5 items-center">
          <span className={`text-[10px] font-black uppercase tracking-wider shrink-0 ${dark?'text-gray-600':'text-gray-400'}`}>🦖 Type:</span>
          <button onClick={()=>setTypeFilter('All')} className={typeFilter==='All'?btnActive:btn}>All</button>
          {CREATURE_TYPES.map(t => (
            <button key={t} onClick={()=>setTypeFilter(t)} className={typeFilter===t?btnActive:btn}>
              {TYPE_ICONS[t]} {t}
            </button>
          ))}
        </div>

        {/* Filters row 3 — Diet + Tame + Sort + View */}
        <div className="flex flex-wrap gap-1.5 items-center">
          <span className={`text-[10px] font-black uppercase tracking-wider shrink-0 ${dark?'text-gray-600':'text-gray-400'}`}>🍖 Diet:</span>
          {(['All','Carnivore','Herbivore','Omnivore','Piscivore','Special'] as const).map(d => (
            <button key={d} onClick={()=>setDietFilter(d as any)} className={dietFilter===d?btnActive:btn}>{d}</button>
          ))}
          <div className={`w-px h-4 ${dark?'bg-gray-800':'bg-gray-200'}`}/>
          {(['all','tameable','untameable','rideable','breedable'] as const).map(f => (
            <button key={f} onClick={()=>setTameFilter(f)} className={tameFilter===f?btnActive:btn}>{f}</button>
          ))}
          <div className="flex-1"/>
          <span className={`text-[10px] font-black uppercase tracking-wider ${dark?'text-gray-600':'text-gray-400'}`}>Sort:</span>
          {(['name','type','difficulty','hp'] as const).map(s => (
            <button key={s} onClick={()=>setSortBy(s)} className={sortBy===s?btnActive:btn}>{s}</button>
          ))}
          <div className={`w-px h-4 ${dark?'bg-gray-800':'bg-gray-200'}`}/>
          <button onClick={()=>setView('grid')} className={view==='grid'?btnActive:btn}>▦ Grid</button>
          <button onClick={()=>setView('list')} className={view==='list'?btnActive:btn}>☰ List</button>
        </div>
      </div>

      <div className="flex gap-4">
        {/* ── Creature List ── */}
        <div className="flex-1 min-w-0">
          {filtered.length === 0 ? (
            <div className={`${card} border rounded-2xl py-20 text-center`}>
              <div className="text-5xl mb-4">🦤</div>
              <div className={`font-bold ${dark?'text-gray-400':'text-gray-600'}`}>No creatures match your filters</div>
              <button onClick={()=>{setSearch('');setMapFilter('All');setTypeFilter('All');setDietFilter('All');setTameFilter('all');}}
                className="mt-3 text-sm text-orange-400 hover:underline">Clear all filters</button>
            </div>
          ) : view === 'grid' ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2">
              {filtered.map(c => (
                <button key={c.id} onClick={()=>handleSelect(c)}
                  className={`text-left rounded-2xl border p-3 transition-all hover:scale-[1.02] ${
                    selected?.id === c.id
                      ? 'bg-orange-500/10 border-orange-400/40 shadow-lg shadow-orange-900/20'
                      : `${cardInner} hover:border-white/[0.15]`
                  }`}>
                  <div className="text-3xl mb-2 text-center">{c.emoji}</div>
                  <div className={`text-xs font-bold truncate text-center mb-1 ${dark?'text-gray-200':'text-gray-800'}`}>{c.name}</div>
                  <div className={`text-[9px] text-center mb-1.5 ${dark?'text-gray-600':'text-gray-400'}`}>{c.type}</div>
                  <div className="flex justify-center gap-1 flex-wrap">
                    <span className={`text-[8px] px-1.5 py-0.5 rounded-full border font-semibold ${DIET_COLORS[c.diet]}`}>{c.diet.slice(0,4)}</span>
                    {c.tameable && <span className="text-[8px] px-1.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 font-semibold">Tame</span>}
                    {c.rideable && <span className="text-[8px] px-1.5 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 font-semibold">Ride</span>}
                  </div>
                  <div className={`text-center text-[9px] mt-1.5 font-bold ${DIFF_COLORS[c.tameDifficulty]}`}>
                    {'●'.repeat(c.tameDifficulty)}{'○'.repeat(5-c.tameDifficulty)}
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="space-y-1">
              {filtered.map(c => (
                <button key={c.id} onClick={()=>handleSelect(c)}
                  className={`w-full text-left flex items-center gap-3 px-4 py-3 rounded-2xl border transition-all ${
                    selected?.id === c.id
                      ? 'bg-orange-500/10 border-orange-400/40'
                      : `${cardInner} hover:border-white/[0.12]`
                  }`}>
                  <span className="text-2xl shrink-0">{c.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`text-sm font-bold ${dark?'text-gray-200':'text-gray-800'}`}>{c.name}</span>
                      <span className={`text-[9px] px-1.5 py-0.5 rounded-full border font-bold ${DIET_COLORS[c.diet]}`}>{c.diet}</span>
                      <span className={`text-[9px] ${dark?'text-gray-600':'text-gray-400'}`}>{c.type} · {c.category}</span>
                    </div>
                    <div className={`text-[11px] mt-0.5 truncate ${dark?'text-gray-600':'text-gray-400'}`}>{c.role}</div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {c.tameable && <span className="text-[9px] bg-emerald-500/10 text-emerald-500 px-2 py-0.5 rounded-full font-bold border border-emerald-500/20">Tameable</span>}
                    {c.rideable && <span className="text-[9px] bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded-full font-bold border border-blue-500/20">Rideable</span>}
                    {c.platform && <span className="text-[9px] bg-violet-500/10 text-violet-400 px-2 py-0.5 rounded-full font-bold border border-violet-500/20">Platform</span>}
                    <span className={`text-[10px] font-bold ${DIFF_COLORS[c.tameDifficulty]} w-14 text-right`}>
                      {DIFF_LABELS[c.tameDifficulty]}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* ── Detail Panel ── */}
        {selected && (
          <div className={`w-72 shrink-0 ${card} border rounded-2xl overflow-hidden sticky top-0`} style={{maxHeight:'70vh',overflowY:'auto'}}>
            {/* Header */}
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-4 border-b border-white/[0.06]">
              <div className="flex items-start gap-3">
                <span className="text-5xl">{selected.emoji}</span>
                <div className="flex-1 min-w-0">
                  <div className="font-black text-lg text-white leading-tight">{selected.name}</div>
                  <div className={`text-xs mt-0.5 ${dark?'text-gray-400':'text-gray-400'}`}>{selected.type} · {selected.category}</div>
                  <div className={`text-xs font-semibold ${DIFF_COLORS[selected.tameDifficulty]}`}>
                    {'●'.repeat(selected.tameDifficulty)} {DIFF_LABELS[selected.tameDifficulty]}
                  </div>
                </div>
                <button onClick={()=>setSelected(null)} className="text-gray-600 hover:text-gray-300 text-lg">×</button>
              </div>
            </div>

            <div className="p-4 space-y-4">
              {/* Badges */}
              <div className="flex flex-wrap gap-1.5">
                <span className={`text-[9px] px-2 py-0.5 rounded-full border font-bold ${DIET_COLORS[selected.diet]}`}>{selected.diet}</span>
                {selected.tameable  && <span className="text-[9px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold">Tameable</span>}
                {selected.rideable  && <span className="text-[9px] px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 font-bold">Rideable</span>}
                {selected.breedable && <span className="text-[9px] px-2 py-0.5 rounded-full bg-pink-500/10 text-pink-400 border border-pink-500/20 font-bold">Breedable</span>}
                {selected.platform  && <span className="text-[9px] px-2 py-0.5 rounded-full bg-violet-500/10 text-violet-400 border border-violet-500/20 font-bold">Platform</span>}
                {selected.shoulder  && <span className="text-[9px] px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 font-bold">Shoulder</span>}
                {selected.pack      && <span className="text-[9px] px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-bold">Pack Bonus</span>}
                {selected.tek       && <span className="text-[9px] px-2 py-0.5 rounded-full bg-teal-500/10 text-teal-400 border border-teal-500/20 font-bold">Tek</span>}
                {selected.alpha     && <span className="text-[9px] px-2 py-0.5 rounded-full bg-red-500/10 text-red-400 border border-red-500/20 font-bold">Alpha</span>}
                {selected.aberrant  && <span className="text-[9px] px-2 py-0.5 rounded-full bg-orange-500/10 text-orange-400 border border-orange-500/20 font-bold">Aberrant</span>}
              </div>

              {/* Description */}
              <p className={`text-xs leading-relaxed ${dark?'text-gray-400':'text-gray-600'}`}>{selected.description}</p>

              {/* Role */}
              <div className={`text-xs px-3 py-2 rounded-xl border ${dark?'bg-white/[0.03] border-white/[0.06]':'bg-gray-50 border-gray-100'}`}>
                <span className={`font-black ${dark?'text-gray-500':'text-gray-400'}`}>Role: </span>
                <span className={dark?'text-gray-300':'text-gray-700'}>{selected.role}</span>
              </div>

              {/* Stats */}
              <div className="space-y-1">
                <div className={`text-[10px] font-black uppercase tracking-wider mb-1.5 ${dark?'text-gray-600':'text-gray-400'}`}>Base Stats</div>
                <StatBar label="HP" val={selected.stats.hp} color="bg-red-500"/>
                <StatBar label="Stam" val={selected.stats.stam} color="bg-yellow-500"/>
                <StatBar label="Wt" val={selected.stats.wt} color="bg-blue-500"/>
                <StatBar label="Mel" val={selected.stats.mel} color="bg-orange-500"/>
                <StatBar label="Spd" val={selected.stats.spd} color="bg-green-500"/>
              </div>

              {/* Taming */}
              {selected.tameable && (
                <div className={`space-y-2 p-3 rounded-xl border ${dark?'bg-white/[0.02] border-white/[0.05]':'bg-gray-50 border-gray-100'}`}>
                  <div className={`text-[10px] font-black uppercase tracking-wider ${dark?'text-gray-600':'text-gray-400'}`}>Taming Info</div>
                  <div className={`text-xs ${dark?'text-gray-300':'text-gray-700'}`}>
                    <div><span className={`font-bold ${dark?'text-gray-500':'text-gray-400'}`}>Method:</span> {selected.tameMethod}</div>
                    <div className="mt-1"><span className={`font-bold ${dark?'text-gray-500':'text-gray-400'}`}>Food:</span> {selected.tameFood}</div>
                    {selected.saddle && <div className="mt-1"><span className={`font-bold ${dark?'text-gray-500':'text-gray-400'}`}>Saddle Lvl:</span> {selected.saddle}</div>}
                  </div>
                </div>
              )}

              {/* Highlights */}
              <div className="space-y-1">
                <div className={`text-[10px] font-black uppercase tracking-wider ${dark?'text-gray-600':'text-gray-400'}`}>Key Features</div>
                {selected.highlights.map(h => (
                  <div key={h} className={`flex items-center gap-2 text-xs ${dark?'text-gray-400':'text-gray-600'}`}>
                    <span className="text-orange-500 shrink-0">→</span>{h}
                  </div>
                ))}
              </div>

              {/* Maps */}
              <div className="space-y-1">
                <div className={`text-[10px] font-black uppercase tracking-wider ${dark?'text-gray-600':'text-gray-400'}`}>Found On</div>
                <div className="flex flex-wrap gap-1">
                  {selected.maps.slice(0,8).map(m => (
                    <span key={m} className={`text-[9px] px-1.5 py-0.5 rounded-lg font-semibold border ${dark?'bg-white/5 border-white/10 text-gray-500':'bg-gray-100 border-gray-200 text-gray-500'}`}>
                      {MAP_LABELS[m]?.split(' ').slice(1).join(' ') || m}
                    </span>
                  ))}
                  {selected.maps.length > 8 && <span className={`text-[9px] ${dark?'text-gray-600':'text-gray-400'}`}>+{selected.maps.length-8} more</span>}
                </div>
              </div>

              {/* Related setting */}
              {selected.relatedCategory && (
                <button onClick={()=>onNavigate(selected.relatedCategory!)}
                  className="w-full py-2.5 rounded-xl bg-orange-600/15 hover:bg-orange-600/25 border border-orange-500/20 text-xs font-bold text-orange-400 transition-all">
                  ⚙️ Related Setting: {selected.relatedSetting} →
                </button>
              )}

              {/* Spawn tag */}
              <div className={`text-[9px] font-mono text-center ${dark?'text-gray-800':'text-gray-300'}`}>
                Spawn Tag: {selected.spawnTag}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
