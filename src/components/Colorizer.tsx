import { useState } from 'react';
import { Theme } from '../App';

interface Props { theme: Theme; onClose: () => void; onCopy: (t: string, l: string) => void; }

const ARK_COLORS = [
  {id:1,name:'Red',hex:'#FF0000'},{id:2,name:'Blue',hex:'#0000FF'},{id:3,name:'Green',hex:'#00FF00'},
  {id:4,name:'Yellow',hex:'#FFFF00'},{id:5,name:'Cyan',hex:'#00FFFF'},{id:6,name:'Magenta',hex:'#FF00FF'},
  {id:7,name:'Light Green',hex:'#90EE90'},{id:8,name:'Light Grey',hex:'#D3D3D3'},{id:9,name:'Dark Grey',hex:'#696969'},
  {id:10,name:'Black',hex:'#000000'},{id:11,name:'Brown',hex:'#8B4513'},{id:12,name:'Dark Green',hex:'#006400'},
  {id:13,name:'Dark Red',hex:'#8B0000'},{id:14,name:'Dark Blue',hex:'#00008B'},{id:15,name:'Navy',hex:'#000080'},
  {id:16,name:'Purple',hex:'#800080'},{id:17,name:'Orange',hex:'#FFA500'},{id:18,name:'Pink',hex:'#FFC0CB'},
  {id:19,name:'Tan',hex:'#D2B48C'},{id:20,name:'White',hex:'#FFFFFF'},{id:21,name:'Red (2)',hex:'#DC143C'},
  {id:22,name:'Amber',hex:'#FFBF00'},{id:23,name:'Amber (2)',hex:'#FF7F00'},{id:24,name:'Brick',hex:'#CB4154'},
  {id:25,name:'Sky Blue',hex:'#87CEEB'},{id:26,name:'Violet',hex:'#EE82EE'},{id:27,name:'Gold',hex:'#FFD700'},
  {id:28,name:'Silver',hex:'#C0C0C0'},{id:29,name:'Forest',hex:'#228B22'},{id:30,name:'Aqua',hex:'#00FFFF'},
  {id:31,name:'Rust',hex:'#B7410E'},{id:32,name:'Sand',hex:'#C2B280'},{id:33,name:'Olive',hex:'#808000'},
  {id:34,name:'Teal',hex:'#008080'},{id:35,name:'Maroon',hex:'#800000'},{id:36,name:'Navy 2',hex:'#1C2951'},
  {id:37,name:'Lilac',hex:'#C8A2C8'},{id:38,name:'Salmon',hex:'#FA8072'},{id:39,name:'Mint',hex:'#98FF98'},
  {id:40,name:'Coral',hex:'#FF7F7F'},{id:41,name:'Peach',hex:'#FFCBA4'},{id:42,name:'Slate',hex:'#708090'},
  {id:43,name:'Indigo',hex:'#4B0082'},{id:44,name:'Chartreuse',hex:'#7FFF00'},{id:45,name:'Lavender',hex:'#E6E6FA'},
  {id:46,name:'Crimson',hex:'#DC143C'},{id:47,name:'Turquoise',hex:'#40E0D0'},{id:48,name:'Steel Blue',hex:'#4682B4'},
  {id:49,name:'Chocolate',hex:'#D2691E'},{id:50,name:'Ivory',hex:'#FFFFF0'},{id:51,name:'Khaki',hex:'#F0E68C'},
  {id:52,name:'Puce',hex:'#CC8899'},{id:53,name:'Periwinkle',hex:'#CCCCFF'},{id:54,name:'Rose',hex:'#FF007F'},
  {id:55,name:'Arctic',hex:'#B0E0E6'},{id:56,name:'Dino Blue',hex:'#1E90FF'},{id:57,name:'Dino Green',hex:'#32CD32'},
  {id:58,name:'Desert',hex:'#EDC9AF'},{id:59,name:'Autumn',hex:'#CC4E00'},{id:60,name:'Dragon Red',hex:'#FF2400'},
];

const DINO_REGIONS = [
  { id:0, label:'Region 0', desc:'Body/Base' },
  { id:1, label:'Region 1', desc:'Highlights/Stripes' },
  { id:2, label:'Region 2', desc:'Secondary' },
  { id:3, label:'Region 3', desc:'Patches' },
  { id:4, label:'Region 4', desc:'Underbelly' },
  { id:5, label:'Region 5', desc:'Accents/Eyes' },
];

export default function Colorizer({ theme, onClose, onCopy }: Props) {
  const dark = theme === 'dark';
  const [selectedRegions, setSelectedRegions] = useState<Record<number, number>>({0:20,1:1,2:20,3:20,4:20,5:20});
  const [search, setSearch] = useState('');

  const commands = DINO_REGIONS.map(r => `cheat settargetdinocolor ${r.id} ${selectedRegions[r.id]}`).join('\n');
  const adminCmds = commands;

  const filtered = ARK_COLORS.filter(c => !search || c.name.toLowerCase().includes(search.toLowerCase()) || String(c.id).includes(search));

  const card = dark ? 'bg-gray-900 border-white/[0.06]' : 'bg-white border-gray-200';
  const label = dark ? 'text-gray-600' : 'text-gray-400';

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="cat-banner bg-gradient-to-r from-pink-700 to-rose-900 rounded-2xl p-5 border border-white/10 shadow-2xl flex items-center gap-4">
        <span className="text-4xl">🎨</span>
        <div className="flex-1">
          <h2 className="text-lg font-black text-white">Dino Colorizer</h2>
          <p className="text-xs text-white/60 mt-0.5">Select colors for each dino region and generate admin commands to instantly color your tamed creatures.</p>
        </div>
        <button onClick={onClose} className="text-white/50 hover:text-white text-xl w-9 h-9 flex items-center justify-center rounded-xl">×</button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Region picker */}
        <div className={`${card} border rounded-2xl p-4`}>
          <h3 className={`text-xs font-black uppercase tracking-wider mb-3 ${label}`}>🦖 Dino Region Colors</h3>
          <div className="space-y-3">
            {DINO_REGIONS.map(r => {
              const colorId = selectedRegions[r.id] ?? 20;
              const color = ARK_COLORS.find(c => c.id === colorId);
              return (
                <div key={r.id} className={`p-3 rounded-xl border ${dark?'bg-white/[0.03] border-white/[0.06]':'bg-gray-50 border-gray-100'}`}>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-6 h-6 rounded-lg border border-white/20 shadow" style={{background:color?.hex||'#fff'}}/>
                    <div>
                      <div className={`text-xs font-bold ${dark?'text-gray-300':'text-gray-700'}`}>{r.label}</div>
                      <div className={`text-[10px] ${label}`}>{r.desc} — ID {colorId}: {color?.name}</div>
                    </div>
                  </div>
                  <input type="range" min={1} max={60} value={colorId} onChange={e=>setSelectedRegions(prev=>({...prev,[r.id]:Number(e.target.value)}))} className="w-full h-1"/>
                </div>
              );
            })}
          </div>

          {/* Preview strip */}
          <div className="mt-4">
            <div className={`text-[10px] font-black uppercase tracking-wider mb-2 ${label}`}>Color Preview</div>
            <div className="flex gap-1 h-8">
              {DINO_REGIONS.map(r => {
                const c = ARK_COLORS.find(col => col.id === (selectedRegions[r.id]??20));
                return <div key={r.id} className="flex-1 rounded-lg border border-white/20" style={{background:c?.hex||'#fff'}} title={`R${r.id}: ${c?.name}`}/>;
              })}
            </div>
          </div>

          {/* Generated commands */}
          <div className="mt-4 space-y-2">
            <div className={`text-[10px] font-black uppercase tracking-wider ${label}`}>Generated Commands</div>
            <pre className={`text-[10px] font-mono p-3 rounded-xl ${dark?'bg-gray-950 text-emerald-400':'bg-gray-50 text-emerald-700'}`}>{adminCmds}</pre>
            <button onClick={()=>onCopy(adminCmds,'Colorizer Commands')} className="w-full py-2 rounded-xl bg-pink-600 hover:bg-pink-500 text-white text-xs font-bold transition-all">📋 Copy All Commands</button>
            <div className={`text-[10px] ${label}`}>Target a dino then run these commands. Requires admin.</div>
          </div>
        </div>

        {/* Color palette */}
        <div className={`lg:col-span-2 ${card} border rounded-2xl p-4`}>
          <div className="flex items-center gap-3 mb-3">
            <h3 className={`text-xs font-black uppercase tracking-wider flex-1 ${label}`}>🎨 ARK Color Palette ({ARK_COLORS.length} colors)</h3>
            <div className={`flex items-center gap-2 px-2.5 py-1.5 rounded-xl border text-xs ${dark?'bg-white/[0.04] border-white/[0.08]':'bg-gray-50 border-gray-200'}`}>
              <span>🔍</span>
              <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search colors…" className="bg-transparent outline-none w-28 text-xs"/>
            </div>
          </div>
          <div className="grid grid-cols-6 sm:grid-cols-8 lg:grid-cols-10 gap-1.5 max-h-[55vh] overflow-y-auto">
            {filtered.map(c => (
              <button key={c.id} title={`${c.id}: ${c.name}`}
                onClick={() => {
                  // Find first region that differs and set it
                  const firstRegion = DINO_REGIONS[0].id;
                  setSelectedRegions(prev => ({...prev,[firstRegion]:c.id}));
                }}
                className="group relative aspect-square rounded-xl border-2 transition-all hover:scale-110 hover:z-10 border-white/20 hover:border-white/60 shadow-sm"
                style={{background:c.hex}}>
                <div className="absolute inset-0 rounded-xl bg-black/0 group-hover:bg-black/20 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <span className="text-[9px] font-black text-white drop-shadow" style={{textShadow:'0 0 4px rgba(0,0,0,0.8)'}}>{c.id}</span>
                </div>
              </button>
            ))}
          </div>
          <div className={`mt-3 grid grid-cols-2 gap-3 text-[10px] ${label}`}>
            <div>Click any color → sets Region 0</div>
            <div>Use region sliders above to assign each region</div>
          </div>

          {/* Quick presets */}
          <div className="mt-4">
            <div className={`text-[10px] font-black uppercase tracking-wider mb-2 ${label}`}>🎨 Quick Color Presets</div>
            <div className="flex flex-wrap gap-1.5">
              {[
                {name:'Classic Red',regions:{0:1,1:20,2:1,3:20,4:20,5:1}},
                {name:'Ocean Blue',regions:{0:2,1:25,2:5,3:20,4:20,5:5}},
                {name:'Forest',regions:{0:12,1:3,2:29,3:20,4:20,5:3}},
                {name:'Night',regions:{0:10,1:16,2:10,3:16,4:9,5:16}},
                {name:'Sunset',regions:{0:17,1:1,2:22,3:4,4:20,5:1}},
                {name:'Arctic',regions:{0:20,1:55,2:20,3:8,4:20,5:5}},
                {name:'All White',regions:{0:20,1:20,2:20,3:20,4:20,5:20}},
                {name:'All Black',regions:{0:10,1:10,2:10,3:10,4:10,5:10}},
              ].map(p => (
                <button key={p.name} onClick={()=>setSelectedRegions(p.regions)}
                  className={`text-xs px-2.5 py-1.5 rounded-xl border font-medium transition-all ${dark?'border-white/10 bg-white/5 hover:bg-white/10 text-gray-300':'border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-600'}`}>
                  {p.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
