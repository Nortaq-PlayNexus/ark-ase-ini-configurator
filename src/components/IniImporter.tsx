import { useState, useCallback } from 'react';
import { CATEGORIES, ValuesMap } from '../data/settingsData';
import { Theme } from '../App';

interface Props {
  theme: Theme;
  currentValues: ValuesMap;
  onImport: (values: ValuesMap) => void;
  onClose: () => void;
}

interface ParsedEntry { key: string; value: string; section: string; known: boolean; label?: string; currentVal?: string; different?: boolean; }

function parseINI(text: string): Record<string, string> {
  const result: Record<string, string> = {};
  for (const raw of text.split('\n')) {
    const line = raw.trim();
    if (!line || line.startsWith(';') || line.startsWith('#')) continue;
    if (line.startsWith('[')) { continue; }
    const eq = line.indexOf('=');
    if (eq === -1) continue;
    const key = line.slice(0, eq).trim();
    const val = line.slice(eq + 1).trim();
    result[key] = val;
  }
  return result;
}

const knownKeys = new Map<string, { label: string; section: string }>();
for (const cat of CATEGORIES)
  for (const s of cat.settings)
    knownKeys.set(s.key.toLowerCase(), { label: s.label, section: cat.label });

export default function IniImporter({ theme, currentValues, onImport, onClose }: Props) {
  const dark = theme === 'dark';
  const [tab, setTab] = useState<'paste'|'diff'>('paste');
  const [gusPaste, setGusPaste] = useState('');
  const [gamePaste, setGamePaste] = useState('');
  const [parsed, setParsed] = useState<ParsedEntry[] | null>(null);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [filterMode, setFilterMode] = useState<'all'|'known'|'unknown'|'different'>('all');

  const parse = useCallback(() => {
    const entries: ParsedEntry[] = [];
    const processText = (text: string) => {
      const kv = parseINI(text);
      for (const [k, v] of Object.entries(kv)) {
        const info = knownKeys.get(k.toLowerCase());
        const currentRaw = currentValues[k];
        const currentStr = currentRaw !== undefined ? String(currentRaw) : undefined;
        entries.push({
          key: k, value: v, section: '',
          known: !!info, label: info?.label,
          currentVal: currentStr,
          different: currentStr !== undefined && currentStr !== v,
        });
      }
    };
    if (gusPaste)  processText(gusPaste);
    if (gamePaste) processText(gamePaste);
    setParsed(entries);
    setSelected(new Set(entries.filter(e => e.known).map(e => e.key)));
  }, [gusPaste, gamePaste, currentValues]);

  const importSelected = useCallback(() => {
    const allParsed: Record<string,string> = {};
    if (gusPaste)  Object.assign(allParsed, parseINI(gusPaste));
    if (gamePaste) Object.assign(allParsed, parseINI(gamePaste));

    const newValues: ValuesMap = {};
    for (const [k, v] of Object.entries(allParsed)) {
      if (!selected.has(k)) continue;
      const info = CATEGORIES.flatMap(c => c.settings).find(s => s.key === k);
      if (!info) continue;
      if (info.type === 'boolean') newValues[k] = v.toLowerCase() === 'true';
      else if (info.type === 'number' || info.type === 'slider') newValues[k] = parseFloat(v) || 0;
      else newValues[k] = v;
    }
    onImport(newValues);
    onClose();
  }, [selected, gusPaste, gamePaste, onImport, onClose]);

  const toggleAll = () => {
    if (parsed) {
      const allKnown = parsed.filter(e => e.known).map(e => e.key);
      setSelected(prev => prev.size === allKnown.length ? new Set() : new Set(allKnown));
    }
  };

  const filteredParsed = parsed?.filter(e => {
    if (filterMode === 'known')     return e.known;
    if (filterMode === 'unknown')   return !e.known;
    if (filterMode === 'different') return e.different;
    return true;
  });

  const card = dark ? 'bg-gray-900 border-white/[0.06]' : 'bg-white border-gray-200';
  const inpBg = dark ? 'bg-gray-800/80 border-white/[0.08]' : 'bg-gray-50 border-gray-200';
  const btnBase = `text-xs font-semibold px-3 py-1.5 rounded-xl border transition-all ${dark?'border-white/10 bg-white/5 hover:bg-white/10 text-gray-300':'border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-600'}`;
  const btnActive = `text-xs font-semibold px-3 py-1.5 rounded-xl border bg-orange-600 border-orange-400/30 text-white transition-all`;

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="cat-banner bg-gradient-to-r from-blue-700 to-indigo-900 rounded-2xl p-5 border border-white/10 shadow-2xl flex items-center gap-4">
        <span className="text-4xl">📥</span>
        <div className="flex-1">
          <h2 className="text-lg font-black text-white">INI Importer & Diff Viewer</h2>
          <p className="text-xs text-white/60 mt-0.5">Paste existing INI files to import settings. Compares with your current config and lets you cherry-pick which values to import.</p>
        </div>
        <button onClick={onClose} className="text-white/50 hover:text-white text-xl w-9 h-9 flex items-center justify-center rounded-xl">×</button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2">
        <button onClick={()=>setTab('paste')} className={tab==='paste'?btnActive:btnBase}>📋 Paste INI Files</button>
        {parsed && <button onClick={()=>setTab('diff')} className={tab==='diff'?btnActive:btnBase}>🔀 Review & Import ({parsed.length} keys)</button>}
      </div>

      {tab === 'paste' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {[{label:'GameUserSettings.ini', state:gusPaste, set:setGusPaste, color:'emerald'},{label:'Game.ini', state:gamePaste, set:setGamePaste, color:'blue'}].map(({label,state,set,color})=>(
            <div key={label} className={`${card} border rounded-2xl p-4 space-y-3`}>
              <div className={`text-xs font-black uppercase tracking-wider text-${color}-500`}>{label}</div>
              <textarea value={state} onChange={e=>set(e.target.value)} rows={14} placeholder={`Paste your ${label} content here…\n\n[ServerSettings]\nTamingSpeedMultiplier=5.0\n…`}
                className={`w-full mono text-xs rounded-xl border px-3 py-2.5 resize-none focus:outline-none focus:border-orange-500 ${inpBg}`}/>
              <div className="flex gap-2">
                <button onClick={()=>set('')} className={btnBase}>Clear</button>
                <span className={`self-center text-[10px] ${dark?'text-gray-700':'text-gray-400'}`}>{state.split('\n').filter(Boolean).length} lines</span>
              </div>
            </div>
          ))}
          <div className="lg:col-span-2 flex gap-3 items-center justify-end">
            <div className={`text-xs ${dark?'text-gray-600':'text-gray-400'}`}>
              {gusPaste || gamePaste ? `${(parseINI(gusPaste+'\n'+gamePaste))}` : 'Paste INI content above then click parse'}
            </div>
            <button onClick={parse} disabled={!gusPaste && !gamePaste}
              className="text-sm font-black px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-30 text-white transition-all shadow-lg shadow-blue-900/30">
              🔍 Parse & Compare →
            </button>
          </div>
        </div>
      )}

      {tab === 'diff' && parsed && (
        <div className={`${card} border rounded-2xl overflow-hidden`}>
          {/* Controls */}
          <div className={`flex flex-wrap gap-2 px-4 py-3 border-b ${dark?'border-white/[0.05] bg-white/[0.02]':'border-gray-100 bg-gray-50'}`}>
            <div className="flex gap-1.5">
              {(['all','known','unknown','different'] as const).map(f => (
                <button key={f} onClick={()=>setFilterMode(f)} className={filterMode===f?btnActive:btnBase}>
                  {f === 'all' ? `All (${parsed.length})` : f === 'known' ? `Recognized (${parsed.filter(e=>e.known).length})` : f === 'unknown' ? `Unknown (${parsed.filter(e=>!e.known).length})` : `Changed (${parsed.filter(e=>e.different).length})`}
                </button>
              ))}
            </div>
            <div className="flex-1"/>
            <button onClick={toggleAll} className={btnBase}>Toggle All Known</button>
            <button onClick={importSelected} disabled={selected.size === 0}
              className="text-xs font-black px-4 py-1.5 rounded-xl bg-orange-600 hover:bg-orange-500 disabled:opacity-30 text-white transition-all">
              ✅ Import {selected.size} Selected Settings
            </button>
          </div>

          {/* Results */}
          <div className="max-h-[55vh] overflow-y-auto divide-y divide-white/[0.03]">
            {(filteredParsed || []).map(e => (
              <div key={e.key} className={`flex items-center gap-3 px-4 py-2.5 group transition-colors ${dark?'hover:bg-white/[0.02]':'hover:bg-gray-50'} ${!e.known?'opacity-50':''}`}>
                <input type="checkbox" checked={selected.has(e.key)} disabled={!e.known}
                  onChange={ev => setSelected(prev => { const s = new Set(prev); ev.target.checked ? s.add(e.key) : s.delete(e.key); return s; })}
                  className="accent-orange-500 shrink-0"/>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className={`text-xs font-semibold ${dark?'text-gray-200':'text-gray-800'}`}>{e.label || e.key}</span>
                    {!e.known && <span className={`text-[9px] px-1.5 py-0.5 rounded-full ${dark?'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20':'bg-yellow-50 text-yellow-600 border border-yellow-200'}`}>unknown key</span>}
                    {e.different && <span className={`text-[9px] px-1.5 py-0.5 rounded-full ${dark?'bg-orange-500/10 text-orange-400 border border-orange-500/20':'bg-orange-50 text-orange-600 border border-orange-200'}`}>different</span>}
                  </div>
                  <div className={`text-[10px] mono ${dark?'text-gray-600':'text-gray-400'}`}>{e.key}</div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {e.currentVal !== undefined && e.different && (
                    <span className={`text-[10px] mono px-1.5 py-0.5 rounded ${dark?'bg-white/5 text-gray-600':'bg-gray-100 text-gray-400'}`}>{e.currentVal}</span>
                  )}
                  {e.different && <span className="text-orange-500 text-[10px]">→</span>}
                  <span className={`text-[10px] mono font-bold ${e.different?'text-orange-400':(dark?'text-gray-400':'text-gray-600')}`}>{e.value}</span>
                </div>
              </div>
            ))}
            {(filteredParsed||[]).length === 0 && (
              <div className={`text-center py-12 text-sm ${dark?'text-gray-600':'text-gray-400'}`}>No entries match this filter</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
