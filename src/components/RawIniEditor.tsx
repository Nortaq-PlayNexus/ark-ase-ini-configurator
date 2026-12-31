import { useState } from 'react';
import { Theme } from '../App';

interface Props {
  theme: Theme; gameIni: string; gameUserSettings: string;
  onClose: () => void; onCopy: (t: string, l: string) => void; onDownload: (c: string, f: string) => void;
}

export default function RawIniEditor({ theme, gameIni, gameUserSettings, onClose, onCopy, onDownload }: Props) {
  const dark = theme === 'dark';
  const [tab, setTab] = useState<'gus'|'game'>('gus');
  const [custom, setCustom] = useState('');

  const base = tab === 'gus' ? gameUserSettings : gameIni;
  const fname = tab === 'gus' ? 'GameUserSettings.ini' : 'Game.ini';
  const final = base + (custom.trim() ? '\n\n; === Custom Appended Lines ===\n' + custom.trim() : '');
  const lines = final.split('\n').length;
  const kb = (new Blob([final]).size / 1024).toFixed(1);

  const card = dark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200';
  const inpBg = dark ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-600' : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400';

  return (
    <div className="space-y-4 animate-fade-in">
      <div className={`bg-gradient-to-r from-gray-700 to-gray-900 rounded-2xl p-4 border border-white/10 flex items-center gap-3`}>
        <span className="text-3xl">📄</span>
        <div className="flex-1">
          <h2 className="text-base font-bold text-white">Raw INI Preview & Export</h2>
          <p className="text-xs text-white/60 mt-0.5">View the full generated INI file. Append custom lines at the bottom, then copy or download.</p>
        </div>
        <button onClick={onClose} className="text-white/50 hover:text-white text-xl w-8 h-8 flex items-center justify-center">×</button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 items-center">
        <button onClick={() => setTab('gus')} className={`px-4 py-2 rounded-lg text-sm font-semibold border-2 transition-colors ${tab==='gus'?(dark?'border-green-600 bg-green-900/20 text-green-400':'border-green-500 bg-green-50 text-green-700'):(dark?'border-gray-700 text-gray-400 hover:text-gray-200 bg-gray-900':'border-gray-200 text-gray-500 bg-white')}`}>📄 GameUserSettings.ini</button>
        <button onClick={() => setTab('game')} className={`px-4 py-2 rounded-lg text-sm font-semibold border-2 transition-colors ${tab==='game'?(dark?'border-blue-600 bg-blue-900/20 text-blue-400':'border-blue-500 bg-blue-50 text-blue-700'):(dark?'border-gray-700 text-gray-400 hover:text-gray-200 bg-gray-900':'border-gray-200 text-gray-500 bg-white')}`}>📄 Game.ini</button>
        <div className={`ml-auto text-xs ${dark?'text-gray-600':'text-gray-400'}`}>{lines} lines · {kb} KB</div>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-2">
        <button onClick={() => onCopy(final, fname)} className="flex items-center gap-1.5 bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold px-4 py-2 rounded-lg transition-colors">📋 Copy {fname}</button>
        <button onClick={() => onDownload(final, fname)} className="flex items-center gap-1.5 bg-green-700 hover:bg-green-600 text-white text-xs font-bold px-4 py-2 rounded-lg transition-colors">💾 Download {fname}</button>
        <button onClick={() => { setTimeout(()=>onDownload(gameUserSettings,'GameUserSettings.ini'),0); setTimeout(()=>onDownload(gameIni,'Game.ini'),300); }}
          className="flex items-center gap-1.5 bg-purple-700 hover:bg-purple-600 text-white text-xs font-bold px-4 py-2 rounded-lg transition-colors">📦 Download Both Files</button>
      </div>

      {/* Main INI content */}
      <div className={`${card} border rounded-xl overflow-hidden`}>
        <div className={`px-3 py-2 border-b flex items-center gap-2 ${dark?'bg-gray-800/50 border-gray-700':'bg-gray-50 border-gray-100'}`}>
          <span className={`w-2 h-2 rounded-full ${tab==='gus'?'bg-green-500':'bg-blue-500'}`}/>
          <span className={`text-xs font-mono ${dark?'text-gray-400':'text-gray-500'}`}>{fname}</span>
          <span className={`ml-auto text-[10px] ${dark?'text-gray-700':'text-gray-400'}`}>{base.split('\n').length} lines</span>
        </div>
        <pre className={`ini-code p-4 text-xs whitespace-pre-wrap break-all leading-relaxed max-h-64 overflow-y-auto ${dark?'text-gray-300':'text-gray-700'}`}>
          {base || <span className="italic opacity-50">No settings differ from defaults</span>}
        </pre>
      </div>

      {/* Custom append */}
      <div className={`${card} border rounded-xl p-4`}>
        <div className={`text-xs font-bold mb-2 ${dark?'text-gray-400':'text-gray-500'}`}>
          ➕ Append Custom INI Lines <span className={dark?'text-gray-600':'text-gray-400'}>(added to bottom of {fname})</span>
        </div>
        <textarea value={custom} onChange={e => setCustom(e.target.value)} rows={6}
          placeholder={`; Paste any raw INI lines here...\n; Example:\nEngramEntryAutoUnlocks=(EngramClassName="EngramEntry_TurretGun_Rocket_C",LevelToAutoUnlock=0)\nDinoSpawnWeightMultipliers=(DinoNameTag=Rex,SpawnWeightMultiplier=2.0,bOverrideSpawnLimitPercentage=False,SpawnLimitPercentage=0.5)`}
          className={`w-full ini-code border rounded-lg px-3 py-2.5 text-xs resize-y focus:outline-none focus:border-orange-500 ${inpBg}`}
        />
        {custom.trim() && (
          <div className="mt-2 flex gap-2">
            <button onClick={() => onCopy(final, `${fname} (with custom lines)`)} className="text-xs bg-orange-600 hover:bg-orange-500 text-white px-3 py-1.5 rounded-lg font-semibold transition-colors">📋 Copy Full Output</button>
            <button onClick={() => onDownload(final, fname)} className="text-xs bg-green-700 hover:bg-green-600 text-white px-3 py-1.5 rounded-lg font-semibold transition-colors">💾 Download Full Output</button>
            <button onClick={() => setCustom('')} className={`text-xs px-3 py-1.5 rounded-lg border font-medium ${dark?'border-gray-700 text-gray-500 hover:text-gray-300':'border-gray-200 text-gray-400 hover:text-gray-600'} transition-colors`}>Clear</button>
          </div>
        )}
      </div>
    </div>
  );
}
