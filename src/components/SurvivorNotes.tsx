import { useState, useEffect } from 'react';
import { ValuesMap } from '../data/settingsData';
import { Theme } from '../App';

interface Props { theme: Theme; values: ValuesMap; onClose: () => void; }

interface Note {
  id: string; title: string; content: string; color: string;
  pinned: boolean; created: string; tags: string[];
}

const NOTE_COLORS = [
  { id:'orange', label:'Orange', bg:'bg-orange-500/10', border:'border-orange-400/20', text:'text-orange-300', dot:'bg-orange-400' },
  { id:'blue',   label:'Blue',   bg:'bg-blue-500/10',   border:'border-blue-400/20',   text:'text-blue-300',   dot:'bg-blue-400' },
  { id:'green',  label:'Green',  bg:'bg-emerald-500/10',border:'border-emerald-400/20',text:'text-emerald-300',dot:'bg-emerald-400' },
  { id:'purple', label:'Purple', bg:'bg-violet-500/10', border:'border-violet-400/20', text:'text-violet-300', dot:'bg-violet-400' },
  { id:'red',    label:'Red',    bg:'bg-red-500/10',    border:'border-red-400/20',    text:'text-red-300',    dot:'bg-red-400' },
  { id:'cyan',   label:'Cyan',   bg:'bg-cyan-500/10',   border:'border-cyan-400/20',   text:'text-cyan-300',   dot:'bg-cyan-400' },
];

const STARTER_NOTES: Note[] = [
  { id:'1', title:'Server Setup Checklist', color:'green', pinned:true, created: new Date().toLocaleDateString(), tags:['setup','important'],
    content:`✅ Set DifficultyOffset=1.0 with OverrideOfficialDifficulty=5.0
✅ Configure TamingSpeedMultiplier for your server type
✅ Set ServerAdminPassword (keep secret!)
✅ Configure MaxTamedDinos based on player count
✅ Enable AllowAnyoneBabyImprintCuddle for QoL
✅ Set up RCON for remote management
✅ Configure AutoSavePeriodMinutes (15-30 recommended)` },
  { id:'2', title:'Performance Tips', color:'blue', pinned:false, created: new Date().toLocaleDateString(), tags:['performance'],
    content:`🚀 Keep DinoCountMultiplier ≤ 1.5 for large servers
🚀 Set MaxTamedDinos relative to player count (~150 per player)
🚀 Enable UseOptimizedHarvestingHealth=True
🚀 NPC stasis ranges reduce AI overhead at high player counts
🚀 Auto-save every 20-30min prevents frequent lag spikes
🚀 Limit dropped items with LimitNonPlayerDroppedItemsCount` },
  { id:'3', title:'Common Mistakes', color:'red', pinned:false, created: new Date().toLocaleDateString(), tags:['tips'],
    content:`❌ DifficultyOffset < 1 overrides OverrideOfficialDifficulty!
❌ Dragon boss SCALES to tame health - never bring Rexes to Alpha
❌ Wyvern kibble NOT needed - steal eggs instead
❌ Electric storm disables ALL electronics including turrets!
❌ Not setting ServerAdminPassword = anyone can admin
❌ Titanosaur can't eat without AllowRaidDinoFeeding=True` },
];

const STORAGE_KEY = 'ark_survivor_notes_v1';

export default function SurvivorNotes({ theme, onClose }: Props) {
  const dark = theme === 'dark';
  const [notes, setNotes] = useState<Note[]>(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null') || STARTER_NOTES; } catch { return STARTER_NOTES; }
  });
  const [selected, setSelected] = useState<Note | null>(notes[0] || null);
  const [editing, setEditing] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [search, setSearch] = useState('');
  const [filterTag, setFilterTag] = useState('');

  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(notes)); }, [notes]);

  const save = (id: string, changes: Partial<Note>) => {
    setNotes(prev => prev.map(n => n.id === id ? { ...n, ...changes } : n));
    if (selected?.id === id) setSelected(prev => prev ? { ...prev, ...changes } : null);
  };

  const addNote = () => {
    const n: Note = { id: Date.now().toString(), title: newTitle || 'New Note', content: '', color: 'orange', pinned: false, created: new Date().toLocaleDateString(), tags: [] };
    setNotes(prev => [n, ...prev]);
    setSelected(n);
    setEditing(true);
    setNewTitle('');
  };

  const deleteNote = (id: string) => {
    setNotes(prev => prev.filter(n => n.id !== id));
    if (selected?.id === id) setSelected(notes.find(n => n.id !== id) || null);
  };

  const allTags = [...new Set(notes.flatMap(n => n.tags))];
  const filtered = notes.filter(n =>
    (!search || n.title.toLowerCase().includes(search.toLowerCase()) || n.content.toLowerCase().includes(search.toLowerCase())) &&
    (!filterTag || n.tags.includes(filterTag))
  ).sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));

  const getColor = (id: string) => NOTE_COLORS.find(c => c.id === id) || NOTE_COLORS[0];

  const card = dark ? 'bg-gray-900 border-white/[0.06]' : 'bg-white border-gray-200';
  const inp = `border rounded-xl px-3 py-2 text-sm outline-none focus:border-orange-500 transition-colors ${dark?'bg-gray-800/80 border-white/10 text-white placeholder-gray-600':'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400'}`;
  const lbl = dark ? 'text-gray-600' : 'text-gray-400';

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="cat-banner bg-gradient-to-r from-amber-700 to-yellow-900 rounded-2xl p-5 border border-white/10 shadow-2xl flex items-center gap-4">
        <span className="text-4xl animate-breathe">📝</span>
        <div className="flex-1">
          <h2 className="text-lg font-black text-white">Survivor's Notes</h2>
          <p className="text-xs text-white/60 mt-0.5">Personal notes, checklists, and reminders tied to your server config. Saved locally.</p>
        </div>
        <button onClick={onClose} className="text-white/50 hover:text-white text-xl w-9 h-9 flex items-center justify-center rounded-xl">×</button>
      </div>

      <div className="flex gap-4" style={{height:'60vh'}}>
        {/* Note list */}
        <div className={`w-56 shrink-0 ${card} border rounded-2xl flex flex-col overflow-hidden`}>
          <div className={`p-3 border-b ${dark?'border-white/[0.05]':'border-gray-100'} space-y-2`}>
            <div className="flex gap-2">
              <input value={newTitle} onChange={e=>setNewTitle(e.target.value)} placeholder="Note title…"
                className={`flex-1 text-xs ${inp} py-1.5`}
                onKeyDown={e=>e.key==='Enter'&&addNote()}/>
              <button onClick={addNote} className="px-2.5 py-1.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold transition-all">+</button>
            </div>
            <div className={`flex items-center gap-2 px-2 py-1.5 rounded-xl border text-xs ${dark?'bg-white/[0.03] border-white/[0.06]':'bg-gray-50 border-gray-100'}`}>
              <span>🔍</span>
              <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search…" className="flex-1 bg-transparent outline-none text-xs"/>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto divide-y divide-white/[0.03]">
            {filtered.map(note => {
              const col = getColor(note.color);
              const isActive = selected?.id === note.id;
              return (
                <button key={note.id} onClick={()=>{setSelected(note);setEditing(false);}}
                  className={`w-full text-left px-3 py-2.5 transition-colors group ${isActive?(dark?'bg-white/[0.05]':'bg-orange-50'):(dark?'hover:bg-white/[0.03]':'hover:bg-gray-50')}`}>
                  <div className="flex items-start gap-2">
                    <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${col.dot}`}/>
                    <div className="flex-1 min-w-0">
                      <div className={`text-xs font-bold truncate ${dark?'text-gray-200':'text-gray-800'}`}>{note.title}</div>
                      <div className={`text-[10px] ${lbl} truncate mt-0.5`}>{note.content.slice(0,60)}</div>
                    </div>
                    {note.pinned && <span className="text-[10px] text-yellow-400 shrink-0">📌</span>}
                  </div>
                </button>
              );
            })}
            {filtered.length === 0 && <div className={`py-8 text-center text-xs ${lbl}`}>No notes found</div>}
          </div>
          {allTags.length > 0 && (
            <div className={`p-2 border-t flex flex-wrap gap-1 ${dark?'border-white/[0.05]':'border-gray-100'}`}>
              <button onClick={()=>setFilterTag('')} className={`text-[9px] px-2 py-0.5 rounded-full border font-bold transition-all ${!filterTag?(dark?'bg-orange-500/20 border-orange-500/30 text-orange-400':'bg-orange-100 border-orange-200 text-orange-600'):(dark?'bg-white/5 border-white/10 text-gray-500':'bg-gray-100 border-gray-200 text-gray-400')}`}>all</button>
              {allTags.map(t=><button key={t} onClick={()=>setFilterTag(t===filterTag?'':t)} className={`text-[9px] px-2 py-0.5 rounded-full border font-bold transition-all ${t===filterTag?(dark?'bg-orange-500/20 border-orange-500/30 text-orange-400':'bg-orange-100 border-orange-200 text-orange-600'):(dark?'bg-white/5 border-white/10 text-gray-500':'bg-gray-100 border-gray-200 text-gray-400')}`}>{t}</button>)}
            </div>
          )}
        </div>

        {/* Note editor */}
        {selected ? (
          <div className={`flex-1 ${card} border rounded-2xl flex flex-col overflow-hidden`}>
            {/* Note header */}
            <div className={`flex items-center gap-3 px-4 py-3 border-b ${dark?'border-white/[0.05]':'border-gray-100'}`}>
              {editing ? (
                <input value={selected.title} onChange={e=>save(selected.id,{title:e.target.value})} className={`flex-1 font-black text-lg bg-transparent border-b outline-none pb-0.5 ${dark?'border-white/20 text-white':'border-gray-300 text-gray-900'}`}/>
              ) : (
                <h3 className={`flex-1 font-black text-lg ${dark?'text-white':'text-gray-900'}`}>{selected.title}</h3>
              )}
              <div className="flex gap-1.5 shrink-0">
                {/* Color picker */}
                {NOTE_COLORS.map(c=>(
                  <button key={c.id} onClick={()=>save(selected.id,{color:c.id})}
                    className={`w-4 h-4 rounded-full ${c.dot} transition-transform ${selected.color===c.id?'scale-125 ring-2 ring-white/40':''}`}/>
                ))}
                <div className={`w-px h-4 mx-0.5 ${dark?'bg-white/10':'bg-gray-200'}`}/>
                <button onClick={()=>save(selected.id,{pinned:!selected.pinned})} className={`text-sm ${selected.pinned?'text-yellow-400':'text-gray-600 hover:text-yellow-400'} transition-colors`}>📌</button>
                <button onClick={()=>setEditing(!editing)} className={`text-xs px-2 py-1 rounded-lg font-bold transition-all ${editing?(dark?'bg-emerald-500/20 text-emerald-400':'bg-emerald-50 text-emerald-600'):(dark?'bg-white/[0.06] text-gray-400 hover:text-gray-200':'bg-gray-100 text-gray-500 hover:text-gray-700')}`}>{editing?'✓ Done':'Edit'}</button>
                <button onClick={()=>deleteNote(selected.id)} className="text-xs px-2 py-1 rounded-lg font-bold text-red-500/60 hover:text-red-400 hover:bg-red-500/10 transition-all">🗑️</button>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 p-4 overflow-hidden flex flex-col">
              {editing ? (
                <textarea value={selected.content} onChange={e=>save(selected.id,{content:e.target.value})}
                  className={`flex-1 resize-none text-sm outline-none bg-transparent leading-relaxed ${dark?'text-gray-300 placeholder-gray-700':'text-gray-700 placeholder-gray-300'}`}
                  placeholder="Write your notes here… Use ✅ ❌ 🚀 💡 for formatting"/>
              ) : (
                <div className={`flex-1 overflow-y-auto text-sm leading-relaxed whitespace-pre-wrap ${dark?'text-gray-300':'text-gray-700'}`}>
                  {selected.content || <span className={lbl + ' italic'}>Empty note — click Edit to add content</span>}
                </div>
              )}
            </div>

            {/* Tags + meta */}
            <div className={`px-4 py-2.5 border-t flex items-center gap-3 ${dark?'border-white/[0.05]':'border-gray-100'}`}>
              <span className={`text-[10px] ${lbl}`}>{selected.created}</span>
              <div className="flex gap-1 flex-wrap">
                {selected.tags.map(t=>(
                  <span key={t} className={`text-[9px] px-2 py-0.5 rounded-full border font-bold ${dark?'bg-white/5 border-white/10 text-gray-500':'bg-gray-100 border-gray-200 text-gray-400'}`}>
                    {t}
                    {editing && <button onClick={()=>save(selected.id,{tags:selected.tags.filter(x=>x!==t)})} className="ml-1 text-red-400">×</button>}
                  </span>
                ))}
                {editing && (
                  <input placeholder="+ tag" className={`text-[9px] w-14 bg-transparent outline-none border-b ${dark?'border-white/20 text-gray-400':'border-gray-300 text-gray-500'}`}
                    onKeyDown={e=>{if(e.key==='Enter'){const v=(e.target as HTMLInputElement).value.trim();if(v){save(selected.id,{tags:[...selected.tags,v]});(e.target as HTMLInputElement).value='';}};}}/>
                )}
              </div>
              <div className={`ml-auto text-[10px] ${lbl}`}>{selected.content.length} chars · {selected.content.split('\n').length} lines</div>
            </div>
          </div>
        ) : (
          <div className={`flex-1 ${card} border rounded-2xl flex items-center justify-center`}>
            <div className={`text-center ${lbl}`}>
              <div className="text-5xl mb-3">📝</div>
              <div className="font-bold">Select a note or create one</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
