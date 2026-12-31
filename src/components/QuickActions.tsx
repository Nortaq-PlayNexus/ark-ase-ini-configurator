import { useState } from 'react';
import { ValuesMap } from '../data/settingsData';
import { Theme, StackEntry, LevelRampEntry } from '../App';

interface Props {
  theme: Theme; values: ValuesMap; engramPoints: number[];
  stacks: StackEntry[]; playerRamp: LevelRampEntry[];
  changedCount: number;
  onNavigate: (cat: string) => void;
  onSpecial: (v: string) => void;
  onCopy: (text: string, label: string) => void;
  onExport: () => void;
  onClose: () => void;
}

interface Action {
  id: string; label: string; icon: string; desc: string;
  shortcut?: string; color: string; group: string;
  action: () => void;
}

export default function QuickActions({ theme, changedCount, onNavigate, onSpecial, onCopy, onExport, onClose }: Props) {
  const dark = theme === 'dark';
  const [search, setSearch] = useState('');

  const actions: Action[] = [
    // Export
    { id:'export-all', label:'Export All Files', icon:'📦', desc:'Download GameUserSettings.ini and Game.ini', shortcut:'⌘E', color:'#f97316', group:'Export', action: onExport },
    { id:'copy-gus', label:'Copy GameUserSettings.ini', icon:'📋', desc:'Copy to clipboard', color:'#22c55e', group:'Export', action: () => onCopy('', 'GameUserSettings.ini') },
    { id:'copy-game', label:'Copy Game.ini', icon:'📋', desc:'Copy to clipboard', color:'#3b82f6', group:'Export', action: () => onCopy('', 'Game.ini') },
    { id:'raw-preview', label:'View Raw INI', icon:'📄', desc:'Full file preview with syntax highlight', color:'#94a3b8', group:'Export', action: () => { onSpecial('rawini'); onClose(); } },
    // Navigation
    { id:'dashboard', label:'Go to Dashboard', icon:'🏠', desc:'Overview, stats and quick access', color:'#f97316', group:'Navigate', action: () => { onSpecial('dashboard'); onClose(); } },
    { id:'go-taming', label:'Taming Settings', icon:'🦖', desc:'Speed, food drain, torpor and more', color:'#10b981', group:'Navigate', action: () => { onNavigate('taming'); onClose(); } },
    { id:'go-breeding', label:'Breeding Settings', icon:'🥚', desc:'Hatch, mature, imprint settings', color:'#ec4899', group:'Navigate', action: () => { onNavigate('breeding'); onClose(); } },
    { id:'go-pvp', label:'PvP Settings', icon:'⚔️', desc:'ORP, tribes, turrets, alliances', color:'#ef4444', group:'Navigate', action: () => { onNavigate('pvp'); onClose(); } },
    { id:'go-difficulty', label:'Difficulty & XP', icon:'🎯', desc:'Wild dino levels, XP multipliers', color:'#f59e0b', group:'Navigate', action: () => { onNavigate('difficulty'); onClose(); } },
    { id:'go-perf', label:'Performance Settings', icon:'🚀', desc:'Dino counts, stasis, save intervals', color:'#84cc16', group:'Navigate', action: () => { onSpecial('performance'); onClose(); } },
    // Tools
    { id:'taming-calc', label:'Taming Calculator', icon:'🦖', desc:'Calculate taming times with your rates', color:'#22c55e', group:'Tools', action: () => { onSpecial('tamingcalc'); onClose(); } },
    { id:'breeding-plan', label:'Breeding Planner', icon:'🧬', desc:'Plan pairs and view offspring stats', color:'#ec4899', group:'Tools', action: () => { onSpecial('breeding'); onClose(); } },
    { id:'boss-guide', label:'Boss Arena Guide', icon:'💀', desc:'Strategy, tributes and tips', color:'#ef4444', group:'Tools', action: () => { onSpecial('bosses'); onClose(); } },
    { id:'colorizer', label:'Dino Colorizer', icon:'🎨', desc:'Generate color admin commands', color:'#d946ef', group:'Tools', action: () => { onSpecial('colorizer'); onClose(); } },
    { id:'crafting', label:'Crafting Calculator', icon:'🔧', desc:'Calculate materials for any recipe', color:'#f59e0b', group:'Tools', action: () => { onSpecial('crafting'); onClose(); } },
    { id:'kibble', label:'Kibble Guide', icon:'🥘', desc:'All kibble tiers and recipes', color:'#fb923c', group:'Tools', action: () => { onSpecial('kibble'); onClose(); } },
    { id:'map-guide', label:'Map Guide', icon:'🗺️', desc:'All 12 maps with creature lists', color:'#14b8a6', group:'Tools', action: () => { onSpecial('mapguide'); onClose(); } },
    { id:'all-creatures', label:'Creature Database', icon:'🦕', desc:'Browse all 120+ creatures', color:'#10b981', group:'Tools', action: () => { onSpecial('creatures'); onClose(); } },
    // Server
    { id:'validator', label:'Validate Config', icon:'🔍', desc:'Check for errors and warnings', color:'#8b5cf6', group:'Server', action: () => { onSpecial('validator'); onClose(); } },
    { id:'start-script', label:'Generate Startup Script', icon:'🖥️', desc:'Windows .bat or Linux .sh', color:'#2dd4bf', group:'Server', action: () => { onSpecial('startscript'); onClose(); } },
    { id:'weather', label:'Weather Control', icon:'⛈️', desc:'Trigger weather events via commands', color:'#7dd3fc', group:'Server', action: () => { onSpecial('weather'); onClose(); } },
    { id:'admin', label:'Admin Commands', icon:'🛠️', desc:'60+ admin commands reference', color:'#f87171', group:'Server', action: () => { onSpecial('commands'); onClose(); } },
    { id:'importer', label:'Import INI File', icon:'📥', desc:'Paste existing INI to compare', color:'#38bdf8', group:'Server', action: () => { onSpecial('importer'); onClose(); } },
    { id:'history', label:'Config Snapshots', icon:'🕐', desc:'Save and restore config states', color:'#94a3b8', group:'Server', action: () => { onSpecial('history'); onClose(); } },
    // Info
    { id:'changed', label:'View All Changes', icon:'✏️', desc:`${changedCount} settings differ from defaults`, color:'#fb923c', group:'Review', action: () => { onSpecial('changed'); onClose(); } },
    { id:'compare', label:'Compare Configs', icon:'⚖️', desc:'Side-by-side diff with presets', color:'#60a5fa', group:'Review', action: () => { onSpecial('compare'); onClose(); } },
    { id:'glossary', label:'ARK Glossary', icon:'📚', desc:'45+ terms explained', color:'#94a3b8', group:'Review', action: () => { onSpecial('glossary'); onClose(); } },
    { id:'notes', label:'Survivor Notes', icon:'📝', desc:'Personal notes and checklists', color:'#fbbf24', group:'Review', action: () => { onSpecial('notes'); onClose(); } },
    // New tools
    { id:'heatmap', label:'Settings Heatmap', icon:'🗺️', desc:'Visual overview of changes by category', color:'#fb7185', group:'Tools', action: () => { onSpecial('heatmap'); onClose(); } },
    { id:'structures', label:'Structure Tier Guide', icon:'🏗️', desc:'HP, resistance and costs by tier', color:'#94a3b8', group:'Tools', action: () => { onSpecial('structures'); onClose(); } },
    { id:'templates', label:'INI Templates', icon:'📋', desc:'Ready-to-use complete configs', color:'#5eead4', group:'Tools', action: () => { onSpecial('templates'); onClose(); } },
    { id:'timeline', label:'ARK History', icon:'📅', desc:'ARK milestones and DLC history', color:'#f9a8d4', group:'Tools', action: () => { onSpecial('timeline'); onClose(); } },
    { id:'cmdbuilder', label:'Command Builder', icon:'⚡', desc:'Visual admin command generator', color:'#67e8f9', group:'Server', action: () => { onSpecial('cmdbuilder'); onClose(); } },
    { id:'monitor', label:'Server Monitor', icon:'📡', desc:'Live metrics and config analysis', color:'#34d399', group:'Server', action: () => { onSpecial('monitor'); onClose(); } },
    { id:'wiki', label:'ARK INI Wiki', icon:'📚', desc:'Guides and formulas for every setting', color:'#93c5fd', group:'Review', action: () => { onSpecial('wiki'); onClose(); } },
  ];

  const groups = [...new Set(actions.map(a => a.group))];
  const filtered = actions.filter(a =>
    !search || a.label.toLowerCase().includes(search.toLowerCase()) || a.desc.toLowerCase().includes(search.toLowerCase()) || a.group.toLowerCase().includes(search.toLowerCase())
  );


  const lbl = dark ? 'text-gray-600' : 'text-gray-400';

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-lg z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className={`w-full max-w-2xl rounded-3xl border shadow-2xl overflow-hidden animate-scale-pop-big ${dark?'bg-gray-950/98 border-white/[0.08]':'bg-white/98 border-gray-200'}`}
        onClick={e => e.stopPropagation()}>

        {/* Header */}
        <div className={`relative px-6 py-5 border-b ${dark?'border-white/[0.06]':'border-gray-100'}`}>
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-orange-500/50 to-transparent"/>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center text-lg">⚡</div>
            <div>
              <h2 className="font-black text-lg leading-none">Quick Actions</h2>
              <p className={`text-xs mt-0.5 ${lbl}`}>Jump to any tool or navigate directly to settings</p>
            </div>
            <button onClick={onClose} className={`ml-auto w-9 h-9 rounded-xl flex items-center justify-center text-xl ${dark?'text-gray-600 hover:bg-white/[0.05] hover:text-gray-300':'text-gray-400 hover:bg-gray-100'}`}>×</button>
          </div>
          <div className={`flex items-center gap-2.5 px-4 py-3 rounded-2xl border transition-all ${dark?'bg-white/[0.04] border-white/[0.08] focus-within:border-orange-500/50':'bg-gray-50 border-gray-200 focus-within:border-orange-400'}`}>
            <span className="text-lg">⚡</span>
            <input autoFocus type="text" value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search actions, tools, settings…"
              className="flex-1 bg-transparent text-sm outline-none"/>
            {search && <button onClick={() => setSearch('')} className={lbl}>×</button>}
            <span className={`text-[10px] ${lbl}`}>{filtered.length} actions</span>
          </div>
        </div>

        {/* Actions */}
        <div className="overflow-y-auto" style={{maxHeight:'60vh'}}>
          {search ? (
            <div className="p-3 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {filtered.map(a => (
                <button key={a.id} onClick={a.action}
                  className={`flex items-center gap-3 px-4 py-3 rounded-2xl border text-left transition-all group hover:scale-[1.02] ${dark?'border-white/[0.05] bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/[0.1]':'border-gray-100 hover:border-gray-200 hover:bg-gray-50'}`}>
                  <span className="text-xl shrink-0">{a.icon}</span>
                  <div className="flex-1 min-w-0">
                    <div className={`text-xs font-bold truncate ${dark?'text-gray-200':'text-gray-800'}`}>{a.label}</div>
                    <div className={`text-[10px] truncate ${lbl}`}>{a.desc}</div>
                  </div>
                  {a.shortcut && <span className={`text-[9px] font-mono ${dark?'text-gray-700':'text-gray-300'}`}>{a.shortcut}</span>}
                  <div className="w-2 h-2 rounded-full shrink-0" style={{background:a.color}}/>
                </button>
              ))}
              {filtered.length === 0 && <div className={`col-span-2 py-10 text-center text-sm ${lbl}`}>No actions match "{search}"</div>}
            </div>
          ) : (
            <div className="p-3 space-y-3">
              {groups.map(group => {
                const groupActions = actions.filter(a => a.group === group);
                return (
                  <div key={group}>
                    <div className={`px-2 py-1 text-[9px] font-black uppercase tracking-widest ${lbl}`}>{group}</div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                      {groupActions.map(a => (
                        <button key={a.id} onClick={a.action}
                          className={`flex items-center gap-2.5 px-3 py-2.5 rounded-2xl border text-left transition-all group hover:scale-[1.02] ${dark?'border-white/[0.05] bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/[0.1]':'border-gray-100 hover:border-gray-200 hover:bg-gray-50'}`}>
                          <span className="text-lg shrink-0 group-hover:scale-110 transition-transform">{a.icon}</span>
                          <div className="flex-1 min-w-0">
                            <div className="text-[11px] font-bold truncate" style={{color:a.color}}>{a.label}</div>
                            <div className={`text-[9px] truncate ${lbl}`}>{a.desc}</div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className={`px-5 py-3 border-t text-[10px] flex items-center gap-4 ${dark?'border-white/[0.05] text-gray-700':'border-gray-100 text-gray-400'}`}>
          <span>⌘K to open quick actions</span>
          <span>↑↓ to navigate</span>
          <span>Enter to select</span>
          <span>Esc to close</span>
        </div>
      </div>
    </div>
  );
}
