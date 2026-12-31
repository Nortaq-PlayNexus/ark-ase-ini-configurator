import { useState, useMemo } from 'react';
import { Preset } from '../data/presets';
import { Theme } from '../App';

interface Props { theme: Theme; presets: Record<string, Preset>; onApply: (k: string) => void; onClose: () => void; }

const PRESET_TAGS: Record<string, string[]> = {
  singleplayer:    ['Solo','QoL','Boosted','Beginner'],
  pvpserver:       ['PvP','Server','Competitive','ORP'],
  pveserver:       ['PvE','Server','Community','Decay Off'],
  hardcore:        ['Hardcore','Challenge','Punishing'],
  raidserver:      ['Raid','Mega Tribe','High Rates'],
  rp:              ['Roleplay','Immersive','RP','Slow'],
  maxperformance:  ['Graphics','Low Spec','FPS Boost'],
  maxquality:      ['Graphics','High Spec','Ultra'],
  engramheavy:     ['Engrams','All Unlock','QoL'],
  clusterfriendly: ['Cluster','Multi-Server','Transfers'],
};

const TAG_COLORS: Record<string, string> = {
  'Solo':'bg-blue-500/10 text-blue-400','PvP':'bg-red-500/10 text-red-400',
  'PvE':'bg-green-500/10 text-green-400','Server':'bg-violet-500/10 text-violet-400',
  'Graphics':'bg-cyan-500/10 text-cyan-400','QoL':'bg-orange-500/10 text-orange-400',
  'Hardcore':'bg-red-600/10 text-red-500','Roleplay':'bg-purple-500/10 text-purple-400',
};

export default function PresetModal({ theme, presets, onApply, onClose }: Props) {
  const [search, setSearch] = useState('');
  const [hovered, setHovered] = useState<string | null>(null);
  const dark = theme === 'dark';

  const filtered = useMemo(() => Object.entries(presets).filter(([key, p]) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return p.label.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q)
      || (PRESET_TAGS[key] || []).some(t => t.toLowerCase().includes(q));
  }), [presets, search]);

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-lg z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className={`w-full max-w-2xl rounded-3xl border shadow-2xl overflow-hidden animate-scale-pop-big
        ${dark ? 'bg-gray-950/98 border-white/[0.08]' : 'bg-white/98 border-gray-200'}`}
        onClick={e => e.stopPropagation()}>

        {/* Header */}
        <div className={`relative px-6 pt-6 pb-5 border-b ${dark?'border-white/[0.06]':'border-gray-100'}`}>
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-violet-500/50 to-transparent"/>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center text-xl shadow-lg shadow-violet-900/30">⚡</div>
            <div className="flex-1">
              <h2 className="font-black text-xl leading-none">Quick-Start Presets</h2>
              <p className={`text-xs mt-1 ${dark?'text-gray-500':'text-gray-400'}`}>Merge into your current config. Fine-tune anything afterward.</p>
            </div>
            <button onClick={onClose} className={`w-9 h-9 rounded-xl flex items-center justify-center text-xl transition-all ${dark?'text-gray-600 hover:bg-white/[0.06] hover:text-gray-300':'text-gray-400 hover:bg-gray-100'}`}>×</button>
          </div>

          {/* Search */}
          <div className={`flex items-center gap-2 px-3.5 py-2.5 rounded-2xl border transition-all
            ${dark?'bg-white/[0.04] border-white/[0.08] focus-within:border-violet-400/40':'bg-gray-50 border-gray-200 focus-within:border-violet-400'}`}>
            <span className={dark?'text-gray-600':'text-gray-400'}>🔍</span>
            <input type="text" placeholder="Search presets…" value={search} onChange={e => setSearch(e.target.value)}
              className="flex-1 bg-transparent text-sm outline-none" autoFocus/>
            {search && <button onClick={() => setSearch('')} className={dark?'text-gray-600 hover:text-gray-300':'text-gray-400'}>×</button>}
          </div>
        </div>

        {/* Presets grid */}
        <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[58vh] overflow-y-auto">
          {filtered.map(([key, p]) => {
            const tags = PRESET_TAGS[key] || [];
            const isHov = hovered === key;
            return (
              <button key={key} onClick={() => onApply(key)}
                onMouseEnter={() => setHovered(key)} onMouseLeave={() => setHovered(null)}
                className={`relative text-left rounded-2xl border p-4 transition-all overflow-hidden group
                  ${isHov
                    ? (dark ? 'border-violet-400/40 bg-violet-500/[0.06] shadow-lg shadow-violet-900/10' : 'border-violet-300 bg-violet-50 shadow-lg shadow-violet-100/80')
                    : (dark ? 'border-white/[0.06] bg-white/[0.02] hover:border-white/[0.1]' : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm')}`}>

                {isHov && <div className="absolute inset-0 animate-shimmer pointer-events-none opacity-60"/>}

                <div className="relative flex items-start gap-3.5">
                  <span className={`text-3xl shrink-0 mt-0.5 transition-transform duration-200 ${isHov ? 'scale-110' : ''}`}>{p.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <div className={`font-black text-sm leading-tight transition-colors ${isHov ? (dark?'text-violet-300':'text-violet-700') : (dark?'text-gray-100':'text-gray-900')}`}>
                      {p.label}
                    </div>
                    <div className={`text-[11px] mt-1 leading-relaxed ${dark?'text-gray-500':'text-gray-500'}`}>{p.desc}</div>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {tags.map(t => (
                        <span key={t} className={`text-[9px] px-1.5 py-0.5 rounded-full font-bold border border-transparent ${TAG_COLORS[t] || (dark?'bg-white/[0.06] text-gray-500':'bg-gray-100 text-gray-400')}`}>{t}</span>
                      ))}
                      <span className={`text-[9px] px-1.5 py-0.5 font-mono font-bold ml-auto ${dark?'text-gray-700':'text-gray-300'}`}>
                        {Object.keys(p.values).length} settings{p.engramPoints ? ' + engrams' : ''}
                      </span>
                    </div>
                  </div>
                  <div className={`shrink-0 w-6 h-6 rounded-xl flex items-center justify-center text-xs transition-all ${isHov ? 'bg-violet-500 text-white opacity-100' : 'opacity-0'}`}>→</div>
                </div>
              </button>
            );
          })}
          {filtered.length === 0 && (
            <div className={`col-span-2 py-12 text-center text-sm ${dark?'text-gray-700':'text-gray-400'}`}>
              <div className="text-4xl mb-3">🔍</div>No presets match "{search}"
            </div>
          )}
        </div>

        <div className={`px-5 pb-5 border-t pt-3 ${dark?'border-white/[0.06]':'border-gray-100'}`}>
          <div className={`text-[11px] rounded-2xl px-4 py-2.5 border ${dark?'bg-yellow-500/[0.06] border-yellow-500/[0.15] text-yellow-600':'bg-yellow-50 border-yellow-100 text-yellow-700'}`}>
            ⚠️ Presets <strong>merge</strong> into your current config — nothing is deleted. Use the header reset button for a fresh start.
          </div>
        </div>
      </div>
    </div>
  );
}
