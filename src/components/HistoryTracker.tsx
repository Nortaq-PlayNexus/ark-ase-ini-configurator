import { useState, useEffect, useCallback } from 'react';
import { ValuesMap } from '../data/settingsData';
import { Theme } from '../App';

interface Props {
  theme: Theme;
  currentValues: ValuesMap;
  onRestore: (values: ValuesMap) => void;
  onClose: () => void;
}

interface Snapshot {
  id: string;
  timestamp: number;
  label: string;
  values: ValuesMap;
  changedCount: number;
  auto: boolean;
}

const HISTORY_KEY = 'ark_config_history_v1';
const MAX_SNAPSHOTS = 50;

function loadHistory(): Snapshot[] {
  try { return JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]'); } catch { return []; }
}
function saveHistory(h: Snapshot[]) {
  try { localStorage.setItem(HISTORY_KEY, JSON.stringify(h.slice(0, MAX_SNAPSHOTS))); } catch {}
}

export function useHistoryTracker(values: ValuesMap) {
  const [history, setHistory] = useState<Snapshot[]>(loadHistory);

  const saveSnapshot = useCallback((label: string, auto = false) => {
    const snap: Snapshot = {
      id: Date.now().toString(), timestamp: Date.now(), label,
      values: { ...values }, changedCount: Object.keys(values).length, auto,
    };
    setHistory(prev => {
      const next = [snap, ...prev].slice(0, MAX_SNAPSHOTS);
      saveHistory(next);
      return next;
    });
  }, [values]);

  // Auto-snapshot every 5 minutes if something changed
  useEffect(() => {
    const t = setInterval(() => {
      saveSnapshot('Auto-save', true);
    }, 5 * 60 * 1000);
    return () => clearInterval(t);
  }, [saveSnapshot]);

  return { history, saveSnapshot, setHistory };
}

export default function HistoryTracker({ theme, currentValues, onRestore, onClose }: Props) {
  const dark = theme === 'dark';
  const [history, setHistory] = useState<Snapshot[]>(loadHistory);
  const [selected, setSelected] = useState<Snapshot | null>(null);
  const [nameInput, setNameInput] = useState('');
  const [filter, setFilter] = useState<'all'|'manual'|'auto'>('all');

  const save = () => {
    const snap: Snapshot = {
      id: Date.now().toString(), timestamp: Date.now(),
      label: nameInput || `Snapshot ${new Date().toLocaleTimeString()}`,
      values: { ...currentValues }, changedCount: 0, auto: false,
    };
    const next = [snap, ...history].slice(0, MAX_SNAPSHOTS);
    setHistory(next); saveHistory(next); setNameInput('');
  };

  const remove = (id: string) => {
    const next = history.filter(h => h.id !== id);
    setHistory(next); saveHistory(next);
    if (selected?.id === id) setSelected(null);
  };

  const clearAuto = () => {
    const next = history.filter(h => !h.auto);
    setHistory(next); saveHistory(next);
  };

  const filtered = history.filter(h =>
    filter === 'all' || (filter === 'manual' && !h.auto) || (filter === 'auto' && h.auto)
  );

  const card = dark ? 'bg-gray-900 border-white/[0.06]' : 'bg-white border-gray-200';
  const inp = `border rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-orange-500 ${dark?'bg-gray-800/80 border-white/10 text-white placeholder-gray-600':'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400'}`;
  const btnBase = `text-xs font-semibold px-3 py-1.5 rounded-xl border transition-all ${dark?'border-white/10 bg-white/5 hover:bg-white/10 text-gray-300':'border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-600'}`;
  const btnActive = `text-xs font-semibold px-3 py-1.5 rounded-xl border bg-orange-600 border-orange-400/30 text-white`;
  const label = dark ? 'text-gray-600' : 'text-gray-400';

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="cat-banner bg-gradient-to-r from-slate-700 to-slate-900 rounded-2xl p-5 border border-white/10 shadow-2xl flex items-center gap-4">
        <span className="text-4xl">🕐</span>
        <div className="flex-1">
          <h2 className="text-lg font-black text-white">Config History & Snapshots</h2>
          <p className="text-xs text-white/60 mt-0.5">Save named snapshots of your config at any time. Restore to any previous state instantly.</p>
        </div>
        <button onClick={onClose} className="text-white/50 hover:text-white text-xl w-9 h-9 flex items-center justify-center rounded-xl">×</button>
      </div>

      {/* Save new snapshot */}
      <div className={`${card} border rounded-2xl p-4 flex gap-3 items-center`}>
        <input value={nameInput} onChange={e => setNameInput(e.target.value)} placeholder="Snapshot name (e.g. Before PvP changes)…"
          className={`flex-1 ${inp}`}
          onKeyDown={e => e.key === 'Enter' && save()} />
        <button onClick={save} className="text-xs font-black px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-500 text-white transition-all shadow-lg shadow-orange-900/30">
          📸 Save Snapshot
        </button>
      </div>

      {/* Filter + clear */}
      <div className={`${card} border rounded-2xl p-3 flex items-center gap-2 flex-wrap`}>
        <button onClick={() => setFilter('all')} className={filter==='all'?btnActive:btnBase}>All ({history.length})</button>
        <button onClick={() => setFilter('manual')} className={filter==='manual'?btnActive:btnBase}>Manual ({history.filter(h=>!h.auto).length})</button>
        <button onClick={() => setFilter('auto')} className={filter==='auto'?btnActive:btnBase}>Auto ({history.filter(h=>h.auto).length})</button>
        <div className="flex-1"/>
        <button onClick={clearAuto} className={`${btnBase} text-red-400`}>🗑️ Clear Auto-saves</button>
      </div>

      <div className="flex gap-4">
        {/* Snapshot list */}
        <div className="flex-1 min-w-0">
          {filtered.length === 0 ? (
            <div className={`${card} border rounded-2xl py-16 text-center`}>
              <div className="text-4xl mb-3">📷</div>
              <div className={`font-bold ${dark?'text-gray-400':'text-gray-600'}`}>No snapshots yet</div>
              <div className={`text-sm mt-1 ${label}`}>Save your first snapshot above</div>
            </div>
          ) : (
            <div className={`${card} border rounded-2xl overflow-hidden`}>
              <div className="max-h-[55vh] overflow-y-auto divide-y divide-white/[0.03]">
                {filtered.map(snap => {
                  const date = new Date(snap.timestamp);
                  const isSelected = selected?.id === snap.id;
                  return (
                    <div key={snap.id} onClick={() => setSelected(isSelected ? null : snap)}
                      className={`flex items-center gap-3 px-4 py-3 cursor-pointer transition-colors ${isSelected?(dark?'bg-orange-500/10':'bg-orange-50'):(dark?'hover:bg-white/[0.02]':'hover:bg-gray-50')}`}>
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-sm font-bold shrink-0 ${snap.auto?(dark?'bg-blue-500/15 text-blue-400':'bg-blue-50 text-blue-600'):(dark?'bg-orange-500/15 text-orange-400':'bg-orange-50 text-orange-600')}`}>
                        {snap.auto ? '🔄' : '📸'}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className={`text-xs font-bold truncate ${dark?'text-gray-200':'text-gray-800'}`}>{snap.label}</div>
                        <div className={`text-[10px] ${label}`}>{date.toLocaleDateString()} {date.toLocaleTimeString()}</div>
                      </div>
                      {snap.auto && <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-bold ${dark?'bg-blue-500/10 text-blue-400':'bg-blue-50 text-blue-600'}`}>auto</span>}
                      <div className="flex gap-1 shrink-0">
                        <button onClick={e => { e.stopPropagation(); onRestore(snap.values); }}
                          className="text-[10px] px-2 py-1 rounded-lg bg-orange-600/15 hover:bg-orange-600/25 text-orange-400 font-bold transition-colors">
                          Restore
                        </button>
                        <button onClick={e => { e.stopPropagation(); remove(snap.id); }}
                          className="text-[10px] px-2 py-1 rounded-lg bg-red-600/10 hover:bg-red-600/20 text-red-500 transition-colors">
                          ×
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Selected diff preview */}
        {selected && (
          <div className={`w-72 shrink-0 ${card} border rounded-2xl p-4 sticky top-0 overflow-y-auto`} style={{maxHeight:'55vh'}}>
            <div className="text-xs font-black text-gray-400 mb-3">📋 Snapshot Preview</div>
            <div className="font-bold text-sm mb-1">{selected.label}</div>
            <div className={`text-[10px] mb-3 ${label}`}>{new Date(selected.timestamp).toLocaleString()}</div>
            <button onClick={() => onRestore(selected.values)}
              className="w-full py-2 rounded-xl bg-orange-600 hover:bg-orange-500 text-white text-xs font-black transition-all mb-3">
              ✅ Restore This Snapshot
            </button>
            <div className={`text-[10px] font-black uppercase tracking-wider mb-2 ${label}`}>Config Keys Saved: {Object.keys(selected.values).length}</div>
            <div className="space-y-0.5 max-h-48 overflow-y-auto">
              {Object.entries(selected.values).slice(0, 30).map(([k, v]) => {
                const different = currentValues[k] !== v;
                return (
                  <div key={k} className={`flex items-center gap-2 px-2 py-0.5 rounded text-[9px] ${different?(dark?'bg-orange-500/10':'bg-orange-50'):''}`}>
                    <span className={`flex-1 font-mono truncate ${dark?'text-gray-600':'text-gray-400'}`}>{k}</span>
                    <span className={`font-bold mono ${different?'text-orange-400':(dark?'text-gray-500':'text-gray-400')}`}>{String(v)}</span>
                  </div>
                );
              })}
              {Object.keys(selected.values).length > 30 && (
                <div className={`text-[9px] ${label} px-2`}>+{Object.keys(selected.values).length - 30} more keys…</div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
