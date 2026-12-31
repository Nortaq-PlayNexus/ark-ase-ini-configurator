import { useState, useMemo, useRef } from 'react';
import { ModalType, Theme } from '../App';

type Platform = 'ms'|'steam'|'epic'|'server';
interface Props {
  theme: Theme; modal: ModalType; onClose: () => void;
  gameIniContent: string; gameUserSettingsContent: string;
  onCopy: (t:string, l:string) => void; onDownload: (c:string, f:string) => void;
  paths: { ms:string; steam:string; epic:string; server:string };
}

const PLATFORMS: Record<Platform, { label:string; icon:string; color:string; note:string }> = {
  ms:     { label:'MS / Xbox Game Pass', icon:'🎮', color:'#3b82f6', note:'Win+R → %localappdata%\\Packages → StudioWildcard.4558480580BB9_1w2mm55455e38 → LocalState\\Saved\\UWPConfig\\UWP\\' },
  steam:  { label:'Steam (ASE)',          icon:'🖥️', color:'#22c55e', note:'Right-click ARK in Steam → Manage → Browse Local Files → ShooterGame\\Saved\\Config\\WindowsNoEditor\\' },
  epic:   { label:'Epic Games Store',     icon:'🕹️', color:'#a78bfa', note:'Navigate to: C:\\Epic Games\\ARKSurvivalEvolved\\ShooterGame\\Saved\\Config\\WindowsNoEditor\\' },
  server: { label:'Dedicated Server',     icon:'🖥️', color:'#f97316', note:'Navigate to server install dir → ShooterGame\\Saved\\Config\\WindowsServer\\' },
};

type LineType = 'section'|'key'|'comment'|'empty'|'other';
function classifyLine(line: string): LineType {
  if (!line.trim()) return 'empty';
  if (line.trim().startsWith(';') || line.trim().startsWith('#')) return 'comment';
  if (line.trim().startsWith('[')) return 'section';
  if (line.includes('=')) return 'key';
  return 'other';
}

function SyntaxLine({ line, dark }: { line: string; dark: boolean }) {
  const type = classifyLine(line);
  if (type === 'empty') return <div className="h-3"/>;
  if (type === 'comment') return <div className={`${dark?'text-gray-600':'text-gray-400'} italic`}>{line}</div>;
  if (type === 'section') return <div className={`font-black mt-1 ${dark?'text-yellow-400':'text-yellow-600'}`}>{line}</div>;
  if (type === 'key') {
    const eq = line.indexOf('=');
    const k = line.slice(0, eq);
    const v = line.slice(eq + 1);
    const isTrue  = v === 'True';
    const isFalse = v === 'False';
    const isNum   = !isNaN(Number(v)) && v !== '';
    const vColor  = isTrue ? (dark?'text-emerald-400':'text-emerald-600') : isFalse ? (dark?'text-red-400':'text-red-500') : isNum ? (dark?'text-orange-300':'text-orange-600') : (dark?'text-gray-300':'text-gray-700');
    return (
      <div>
        <span className={dark?'text-blue-300':'text-blue-600'}>{k}</span>
        <span className={dark?'text-gray-600':'text-gray-400'}>=</span>
        <span className={vColor}>{v}</span>
      </div>
    );
  }
  return <div className={dark?'text-gray-400':'text-gray-600'}>{line}</div>;
}

export default function OutputModal({ theme, onClose, gameIniContent, gameUserSettingsContent, onCopy, onDownload, paths }: Props) {
  const dark = theme === 'dark';
  const [platform, setPlatform] = useState<Platform>('ms');
  const [tab, setTab] = useState<'gus'|'game'>('gus');
  const [lineNumbers, setLineNumbers] = useState(true);
  const [syntax, setSyntax] = useState(true);
  const [searchIni, setSearchIni] = useState('');
  const [copiedPath, setCopiedPath] = useState(false);
  const contentRef = useRef<HTMLPreElement>(null);

  const content = tab === 'gus' ? gameUserSettingsContent : gameIniContent;
  const filename = tab === 'gus' ? 'GameUserSettings.ini' : 'Game.ini';
  const pathMap = { ms:paths.ms, steam:paths.steam, epic:paths.epic, server:paths.server };

  const lines = useMemo(() => content.split('\n'), [content]);
  const filteredLines = useMemo(() => {
    if (!searchIni) return null;
    const q = searchIni.toLowerCase();
    return lines.map((l, i) => ({ line: l, idx: i + 1 })).filter(({ line }) => line.toLowerCase().includes(q));
  }, [lines, searchIni]);

  const stats = useMemo(() => ({
    lines: lines.length,
    keys: lines.filter(l => l.includes('=')).length,
    sections: lines.filter(l => l.trim().startsWith('[')).length,
    bytes: (new TextEncoder().encode(content)).length,
  }), [content, lines]);

  const copyPath = () => {
    onCopy(pathMap[platform], 'path');
    setCopiedPath(true);
    setTimeout(() => setCopiedPath(false), 1500);
  };

  const overlay = 'fixed inset-0 bg-black/85 backdrop-blur-xl z-50 flex items-end sm:items-center justify-center p-3 sm:p-4';
  const card = `w-full max-w-5xl max-h-[96vh] flex flex-col rounded-3xl border shadow-2xl overflow-hidden animate-scale-pop-big ${dark?'bg-gray-950 border-white/[0.08]':'bg-white border-gray-200'}`;

  return (
    <div className={overlay} onClick={onClose}>
      <div className={card} onClick={e => e.stopPropagation()}>

        {/* Header */}
        <div className={`shrink-0 flex items-center gap-4 px-5 py-4 border-b ${dark?'border-white/[0.06]':'border-gray-100'}`}>
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-orange-500/50 to-transparent"/>
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center text-lg shadow-lg shadow-orange-900/30">📋</div>
          <div>
            <h2 className="font-black text-lg leading-none">Export INI Files</h2>
            <p className={`text-xs mt-0.5 ${dark?'text-gray-500':'text-gray-400'}`}>Copy, download, or view your generated configuration files</p>
          </div>
          <button onClick={onClose} className={`ml-auto w-9 h-9 rounded-xl flex items-center justify-center text-xl transition-all ${dark?'text-gray-600 hover:bg-white/[0.05] hover:text-gray-300':'text-gray-400 hover:bg-gray-100'}`}>×</button>
        </div>

        {/* Platform selector */}
        <div className={`shrink-0 px-5 py-3 border-b ${dark?'border-white/[0.05]':'border-gray-100'}`}>
          <div className={`text-[9px] font-black uppercase tracking-widest mb-2 ${dark?'text-gray-700':'text-gray-400'}`}>📂 Platform / Install Location</div>
          <div className="flex flex-wrap gap-1.5 mb-2.5">
            {(Object.keys(PLATFORMS) as Platform[]).map(p => {
              const pl = PLATFORMS[p];
              const isActive = platform === p;
              return (
                <button key={p} onClick={() => setPlatform(p)}
                  className={`text-xs px-3 py-1.5 rounded-xl border font-semibold transition-all ${isActive ? 'text-white shadow-lg' : (dark?'border-white/10 bg-white/5 hover:bg-white/10 text-gray-400':'border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-500')}`}
                  style={isActive ? { background: pl.color, borderColor: `${pl.color}60`, boxShadow: `0 4px 16px ${pl.color}40` } : {}}>
                  {pl.icon} {pl.label}
                </button>
              );
            })}
          </div>
          <div className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl border ${dark?'bg-white/[0.03] border-white/[0.07]':'bg-gray-50 border-gray-200'}`}>
            <code className={`text-xs mono flex-1 break-all ${dark?'text-yellow-300':'text-yellow-700'}`}>{pathMap[platform]}</code>
            <button onClick={copyPath} className={`shrink-0 text-xs px-2.5 py-1 rounded-lg border font-semibold transition-all ${copiedPath?'bg-emerald-600 text-white border-emerald-500':'border-white/10 bg-white/5 hover:bg-white/10 text-gray-400'}`}>
              {copiedPath ? '✓' : '📋'}
            </button>
          </div>
          <p className={`text-[10px] mt-1.5 px-1 ${dark?'text-gray-700':'text-gray-400'}`}>💡 {PLATFORMS[platform].note}</p>
        </div>

        {/* File tabs + toolbar */}
        <div className={`shrink-0 flex items-center gap-2 px-5 py-2.5 border-b ${dark?'border-white/[0.05] bg-white/[0.02]':'border-gray-100 bg-gray-50'}`}>
          <div className="flex gap-1">
            {([['gus','📄 GameUserSettings.ini','emerald'],['game','📄 Game.ini','blue']] as const).map(([id,lbl,col])=>(
              <button key={id} onClick={() => setTab(id as 'gus'|'game')}
                className={`text-xs px-3 py-1.5 rounded-xl font-semibold border transition-all ${tab===id
                  ? (dark?`bg-${col}-500/15 border-${col}-400/30 text-${col}-300`:`bg-${col}-50 border-${col}-300 text-${col}-700`)
                  : (dark?'border-white/10 bg-white/5 text-gray-500 hover:text-gray-300':'border-gray-200 bg-white text-gray-500 hover:text-gray-700')}`}>
                {lbl}
              </button>
            ))}
          </div>

          <div className={`flex items-center gap-1.5 px-3 py-1 rounded-xl border ${dark?'bg-white/[0.03] border-white/[0.06]':'bg-white border-gray-200'}`}>
            <span className={`text-[10px] ${dark?'text-gray-600':'text-gray-400'}`}>🔍</span>
            <input value={searchIni} onChange={e=>setSearchIni(e.target.value)} placeholder="Filter lines…"
              className="bg-transparent text-[11px] outline-none w-28" />
            {searchIni && <button onClick={()=>setSearchIni('')} className={dark?'text-gray-600 text-xs':'text-gray-400 text-xs'}>×</button>}
          </div>

          <div className={`ml-2 flex items-center gap-2 text-[10px] ${dark?'text-gray-600':'text-gray-400'}`}>
            <label className="flex items-center gap-1 cursor-pointer"><input type="checkbox" checked={lineNumbers} onChange={e=>setLineNumbers(e.target.checked)} className="accent-orange-500 w-3 h-3"/> Lines</label>
            <label className="flex items-center gap-1 cursor-pointer"><input type="checkbox" checked={syntax} onChange={e=>setSyntax(e.target.checked)} className="accent-orange-500 w-3 h-3"/> Syntax</label>
          </div>

          <div className={`ml-auto flex items-center gap-1.5 text-[10px] ${dark?'text-gray-700':'text-gray-400'}`}>
            <span>{stats.lines}L</span><span>·</span><span>{stats.keys}K</span><span>·</span><span>{stats.sections}§</span><span>·</span><span>{(stats.bytes/1024).toFixed(1)}KB</span>
          </div>
        </div>

        {/* Actions */}
        <div className={`shrink-0 flex flex-wrap gap-2 px-5 py-2.5 border-b ${dark?'border-white/[0.05] bg-white/[0.01]':'border-gray-100'}`}>
          <button onClick={() => onCopy(content, filename)} className="flex items-center gap-1.5 text-xs font-black px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-500 text-white shadow-lg shadow-orange-900/25 transition-all active:scale-95">📋 Copy {filename}</button>
          <button onClick={() => onDownload(content, filename)} className="flex items-center gap-1.5 text-xs font-black px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white transition-all active:scale-95">💾 Download</button>
          <button onClick={() => { setTimeout(()=>onDownload(gameUserSettingsContent,'GameUserSettings.ini'),0); setTimeout(()=>onDownload(gameIniContent,'Game.ini'),300); }} className="flex items-center gap-1.5 text-xs font-black px-4 py-2 rounded-xl bg-violet-700 hover:bg-violet-600 text-white transition-all active:scale-95">📦 Download Both</button>
          <button onClick={() => onCopy(gameUserSettingsContent+'\n\n; ====\n\n'+gameIniContent, 'Combined INI')} className={`text-xs font-semibold px-3 py-2 rounded-xl border transition-all ${dark?'border-white/10 bg-white/5 hover:bg-white/10 text-gray-400':'border-gray-200 hover:bg-gray-50 text-gray-500'}`}>Copy Combined</button>
        </div>

        {/* Content */}
        <div className="flex-1 min-h-0 overflow-y-auto">
          {searchIni && filteredLines !== null ? (
            <div className="p-4 space-y-1">
              {filteredLines.length === 0 ? (
                <div className={`text-center py-12 text-sm ${dark?'text-gray-600':'text-gray-400'}`}>No lines match "{searchIni}"</div>
              ) : filteredLines.map(({line, idx}) => (
                <div key={idx} className={`flex gap-3 text-xs mono px-3 py-1.5 rounded-lg ${dark?'bg-white/[0.03] hover:bg-white/[0.05]':'bg-gray-50 hover:bg-gray-100'}`}>
                  {lineNumbers && <span className={`shrink-0 w-8 text-right ${dark?'text-gray-700':'text-gray-300'}`}>{idx}</span>}
                  {syntax ? <SyntaxLine line={line} dark={dark}/> : <span className={dark?'text-gray-300':'text-gray-700'}>{line}</span>}
                </div>
              ))}
            </div>
          ) : content ? (
            <div className="flex min-h-full">
              {lineNumbers && (
                <div className={`shrink-0 select-none text-right py-4 px-3 mono text-[11px] leading-[1.6] border-r ${dark?'bg-white/[0.02] border-white/[0.05] text-gray-700':'bg-gray-50 border-gray-100 text-gray-300'}`} style={{minWidth:48}}>
                  {lines.map((_,i)=><div key={i}>{i+1}</div>)}
                </div>
              )}
              <pre ref={contentRef} className={`flex-1 p-4 mono text-[11px] leading-[1.6] overflow-x-auto whitespace-pre-wrap break-all ${dark?'text-gray-300':'text-gray-700'}`}>
                {syntax ? lines.map((line, i) => <SyntaxLine key={i} line={line} dark={dark}/>) : content}
              </pre>
            </div>
          ) : (
            <div className={`flex flex-col items-center justify-center h-full py-20 ${dark?'text-gray-700':'text-gray-300'}`}>
              <div className="text-6xl mb-4 animate-breathe">📭</div>
              <div className="text-sm font-bold">No changes from defaults</div>
              <div className="text-xs mt-1">Make some edits first!</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
