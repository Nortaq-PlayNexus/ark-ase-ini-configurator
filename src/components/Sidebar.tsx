import { useMemo, useState } from 'react';
import { SettingCategory } from '../data/settingsData';
import { SpecialView, Theme } from '../App';

interface Props {
  theme: Theme; categories: SettingCategory[]; activeCategory: string;
  onSelect: (id: string) => void; search: string; onSearch: (v: string) => void;
  specialView: SpecialView; onSpecial: (v: SpecialView) => void;
  changedSettings: Array<{ key: string; file: string; category: string }>;
}

interface Tool { id: SpecialView; icon: string; label: string; accent: string; group: string; badge?: string; }

const TOOLS: Tool[] = [
  // Overview
  { id:'dashboard',   icon:'🏠', label:'Dashboard',         accent:'#f97316', group:'Overview' },
  { id:'validator',   icon:'🔍', label:'Config Validator',  accent:'#8b5cf6', group:'Overview' },
  { id:'compare',     icon:'⚖️', label:'Config Compare',    accent:'#3b82f6', group:'Overview' },
  { id:'history',     icon:'🕐', label:'Snapshots',         accent:'#94a3b8', group:'Overview' },
  { id:'performance', icon:'🚀', label:'Performance Tuner', accent:'#84cc16', group:'Overview' },
  // Creatures
  { id:'creatures',   icon:'🦕', label:'All Creatures',     accent:'#10b981', group:'Creatures' },
  { id:'mapguide',    icon:'🗺️', label:'Map Guide',         accent:'#14b8a6', group:'Creatures' },
  { id:'bosses',      icon:'💀', label:'Boss Arenas',       accent:'#ef4444', group:'Creatures' },
  { id:'tamingcalc',  icon:'🦖', label:'Taming Calculator', accent:'#22c55e', group:'Creatures' },
  { id:'breeding',    icon:'🧬', label:'Breeding Planner',  accent:'#ec4899', group:'Creatures' },
  { id:'colorizer',   icon:'🎨', label:'Dino Colorizer',    accent:'#d946ef', group:'Creatures' },
  // Calculators
  { id:'calculator',  icon:'🧮', label:'Rate Calculator',   accent:'#06b6d4', group:'Calculators' },
  { id:'crafting',    icon:'🔧', label:'Crafting Calc',     accent:'#f59e0b', group:'Calculators' },
  { id:'stats',       icon:'📊', label:'Stat Calculator',   accent:'#60a5fa', group:'Calculators' },
  // INI Tools
  { id:'engrams',     icon:'📖', label:'Engram Points',     accent:'#a78bfa', group:'INI Tools' },
  { id:'stacks',      icon:'📦', label:'Stack Sizes',       accent:'#fbbf24', group:'INI Tools' },
  { id:'levelramp',   icon:'📈', label:'XP Level Ramp',    accent:'#818cf8', group:'INI Tools' },
  { id:'spawns',      icon:'🦎', label:'Spawn Weights',     accent:'#a3e635', group:'INI Tools' },
  { id:'loottable',   icon:'🎁', label:'Loot Tables',       accent:'#fde68a', group:'INI Tools' },
  { id:'importer',    icon:'📥', label:'INI Importer',      accent:'#38bdf8', group:'INI Tools' },
  { id:'rawini',      icon:'📄', label:'Raw INI Preview',   accent:'#9ca3af', group:'INI Tools' },
  // Server Tools
  { id:'startscript', icon:'🖥️', label:'Startup Script',   accent:'#2dd4bf', group:'Server Tools' },
  { id:'commands',    icon:'🛠️', label:'Admin Commands',    accent:'#f87171', group:'Server Tools' },
  { id:'weather',     icon:'⛈️', label:'Weather Control',   accent:'#7dd3fc', group:'Server Tools' },
  { id:'tribes',      icon:'🏛️', label:'Tribe Manager',     accent:'#a5b4fc', group:'Server Tools' },
  { id:'mods',        icon:'🔌', label:'Mod Settings',      accent:'#c4b5fd', group:'Server Tools' },
  // Reference
  { id:'resources',   icon:'⛏️', label:'Resource Finder',   accent:'#fcd34d', group:'Reference' },
  { id:'kibble',      icon:'🥘', label:'Kibble Guide',      accent:'#fb923c', group:'Reference' },
  { id:'glossary',    icon:'📚', label:'ARK Glossary',      accent:'#94a3b8', group:'Reference' },
  // Events & Performance
  { id:'events',      icon:'🎃', label:'Event Calendar',    accent:'#f472b6', group:'Events' },
  // Productivity
  { id:'notes',       icon:'📝', label:'Survivor Notes',    accent:'#fbbf24', group:'Productivity' },
  { id:'tips',        icon:'💡', label:'Tips & Tricks',     accent:'#fde68a', group:'Productivity' },
  { id:'wiki',        icon:'📚', label:'ARK INI Wiki',      accent:'#93c5fd', group:'Productivity' },
  { id:'timeline',    icon:'📅', label:'ARK Timeline',      accent:'#f9a8d4', group:'Productivity' },
  // Server Tools (extra)
  { id:'monitor',     icon:'📡', label:'Server Monitor',    accent:'#34d399', group:'Server Tools' },
  { id:'itemspawn',   icon:'🎁', label:'Item Spawner',      accent:'#c084fc', group:'Server Tools' },
  { id:'cmdbuilder',  icon:'⚡', label:'Command Builder',   accent:'#67e8f9', group:'Server Tools' },
  // Analysis
  { id:'heatmap',     icon:'🗺️', label:'Settings Heatmap',  accent:'#fb7185', group:'Analysis' },
  { id:'structures',  icon:'🏗️', label:'Structure Tiers',   accent:'#94a3b8', group:'Analysis' },
  { id:'templates',   icon:'📋', label:'INI Templates',     accent:'#5eead4', group:'Analysis' },
  { id:'dnabreeder',  icon:'🧬', label:'DNA Breeding Sim',  accent:'#f9a8d4', group:'Calculators' },
  { id:'arkcalc',     icon:'🧮', label:'ARK Multi-Calc',    accent:'#67e8f9', group:'Calculators' },
  // Review
  { id:'changed',     icon:'✏️', label:'Changes',           accent:'#fb923c', group:'Review' },
];

const GROUP_ORDER = ['Overview','Creatures','Calculators','INI Tools','Server Tools','Reference','Events','Productivity','Analysis','Review'];

export default function Sidebar({ theme, categories, activeCategory, onSelect, search, onSearch, specialView, onSpecial, changedSettings }: Props) {
  const dark = theme === 'dark';
  const [collapsed, setCollapsed] = useState<Set<string>>(new Set());

  const changedByCatId = useMemo(() => {
    const m: Record<string, number> = {};
    for (const cat of categories) {
      const n = changedSettings.filter(cs => cat.settings.some(s => s.key === cs.key)).length;
      if (n) m[cat.id] = n;
    }
    return m;
  }, [categories, changedSettings]);

  const toggleGroup = (g: string) => setCollapsed(prev => {
    const next = new Set(prev);
    next.has(g) ? next.delete(g) : next.add(g);
    return next;
  });

  const grouped = useMemo(() => {
    const g: Record<string, Tool[]> = {};
    for (const t of TOOLS) { if (!g[t.group]) g[t.group] = []; g[t.group].push(t); }
    return g;
  }, []);

  const surface = dark
    ? 'bg-gradient-to-b from-gray-950 to-[#0a0f1a] border-white/[0.06]'
    : 'bg-gradient-to-b from-white to-gray-50/80 border-gray-200';

  return (
    <aside className={`w-56 shrink-0 flex flex-col border-r overflow-hidden ${surface}`}>

      {/* Search */}
      <div className={`px-3 pt-3 pb-2 border-b ${dark?'border-white/[0.05]':'border-gray-100'}`}>
        <div className={`group flex items-center gap-2 px-3 py-2 rounded-xl border transition-all
          ${dark?'bg-white/[0.04] border-white/[0.07] focus-within:border-orange-500/50':'bg-gray-50 border-gray-200 focus-within:border-orange-400'}`}>
          <svg className={`w-3 h-3 shrink-0 ${dark?'text-gray-600':'text-gray-400'}`} fill="none" viewBox="0 0 12 12">
            <circle cx="5" cy="5" r="4" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M8.5 8.5L11 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          <input id="global-search" type="text" placeholder="Search… ⌘K"
            value={search} onChange={e => onSearch(e.target.value)}
            className="flex-1 bg-transparent text-xs outline-none placeholder-gray-500"/>
          {search && (
            <button onClick={() => onSearch('')} className={`text-xs leading-none ${dark?'text-gray-600 hover:text-gray-300':'text-gray-400'}`}>×</button>
          )}
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto py-2 px-2 space-y-0.5">
        {/* Settings Categories */}
        <div className={`px-2 py-1 text-[9px] font-black uppercase tracking-[.15em] ${dark?'text-gray-700':'text-gray-400'}`}>Settings</div>
        {categories.map(cat => {
          const isActive = activeCategory === cat.id && !specialView && !search;
          const n = changedByCatId[cat.id] ?? 0;
          return (
            <button key={cat.id} onClick={() => { onSelect(cat.id); }}
              className={`group relative w-full flex items-center gap-2 px-2.5 py-2 rounded-xl text-left text-[11px] font-medium transition-all
                ${isActive
                  ? 'bg-orange-500/[0.12] text-orange-300 shadow-sm'
                  : (dark ? 'text-gray-500 hover:text-gray-200 hover:bg-white/[0.04]' : 'text-gray-500 hover:text-gray-800 hover:bg-gray-100/60')}`}>
              {isActive && <span className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full bg-orange-500"/>}
              <span className="text-sm w-5 text-center shrink-0 leading-none">{cat.icon}</span>
              <span className="flex-1 truncate">{cat.label}</span>
              {n > 0 && (
                <span className={`text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center shrink-0
                  ${isActive ? 'bg-orange-500/30 text-orange-300' : (dark ? 'bg-orange-500/20 text-orange-400' : 'bg-orange-100 text-orange-600')}`}>
                  {n > 9 ? '9+' : n}
                </span>
              )}
            </button>
          );
        })}

        {/* Tool groups */}
        {GROUP_ORDER.map(group => {
          const tools = grouped[group];
          if (!tools) return null;
          const isCollapsed = collapsed.has(group);
          return (
            <div key={group}>
              <button onClick={() => toggleGroup(group)}
                className={`w-full flex items-center justify-between px-2 py-1 mt-1.5 text-[9px] font-black uppercase tracking-[.12em] transition-colors
                  ${dark?'text-gray-700 hover:text-gray-500':'text-gray-400 hover:text-gray-600'}`}>
                <span>{group}</span>
                <svg className={`w-2.5 h-2.5 transition-transform ${isCollapsed ? '' : 'rotate-180'}`} viewBox="0 0 10 6" fill="currentColor">
                  <path d="M0 6l5-6 5 6z"/>
                </svg>
              </button>

              {!isCollapsed && tools.map(t => {
                const isActive = specialView === t.id;
                const isBadge = t.id === 'changed' && changedSettings.length > 0;
                return (
                  <button key={t.id ?? 'null'} onClick={() => onSpecial(isActive ? null : t.id)}
                    className={`group relative w-full flex items-center gap-2 px-2.5 py-2 rounded-xl text-left text-[11px] font-medium transition-all
                      ${isActive
                        ? (dark ? 'bg-white/[0.06] text-white' : 'bg-gray-100 text-gray-900')
                        : (dark ? 'text-gray-500 hover:text-gray-200 hover:bg-white/[0.04]' : 'text-gray-500 hover:text-gray-800 hover:bg-gray-100/60')}`}>
                    {isActive && <span className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full" style={{background: t.accent}}/>}
                    <span className="text-sm w-5 text-center shrink-0 leading-none">{t.icon}</span>
                    <span className={`flex-1 truncate transition-colors ${!isActive ? '' : ''}`}
                      style={isActive ? {color: t.accent} : undefined}>
                      {t.label}
                    </span>
                    {isBadge && (
                      <span className="text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center shrink-0 bg-orange-500/20 text-orange-400">
                        {changedSettings.length > 9 ? '9+' : changedSettings.length}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          );
        })}
      </nav>

      {/* Bottom paths */}
      <div className={`px-3 pb-3 pt-2 border-t space-y-1.5 ${dark?'border-white/[0.05]':'border-gray-100'}`}>
        {[
          { icon:'🎮', label:'MS/Xbox', path:'…StudioWildcard…\\UWP\\', color:'#3b82f6' },
          { icon:'🖥️', label:'Steam',   path:'…\\WindowsNoEditor\\',    color:'#22c55e' },
        ].map(p => (
          <div key={p.label} className={`rounded-xl px-2.5 py-2 text-[9px] leading-snug border ${dark?'bg-white/[0.03] border-white/[0.05]':'bg-gray-50 border-gray-100'}`}>
            <div className="font-black mb-0.5" style={{color: p.color}}>{p.icon} {p.label}</div>
            <code className={`break-all ${dark?'text-gray-700':'text-gray-400'}`}>{p.path}</code>
          </div>
        ))}
        <div className={`text-center text-[9px] pt-0.5 ${dark?'text-gray-800':'text-gray-300'}`}>
          🦕 ARK SE INI Configurator
        </div>
      </div>
    </aside>
  );
}
