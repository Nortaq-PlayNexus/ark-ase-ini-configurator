import { useState, useRef, useEffect } from 'react';
import { ModalType, Theme, Profile } from '../App';

interface Props {
  theme: Theme; changedCount: number;
  onReset: () => void; onShowPresets: () => void;
  onExport: (t: ModalType) => void;
  onCopy: (text: string, label: string) => void;
  onDownload: (content: string, filename: string) => void;
  gameIniContent: string; gameUserSettingsContent: string;
  showAdvanced: boolean; onToggleAdvanced: () => void;
  onToggleTheme: () => void; onShowProfiles: () => void;
  onToggleSidebar: () => void;
  profiles: Profile[]; onSaveProfile: (name: string, desc: string) => void;
}



export default function Header({
  theme, changedCount, onReset, onShowPresets, onExport,
  onCopy, onDownload, gameIniContent, gameUserSettingsContent,
  showAdvanced, onToggleAdvanced, onToggleTheme, onShowProfiles, onToggleSidebar
}: Props) {
  const [showExport, setShowExport] = useState(false);
  const exportRef = useRef<HTMLDivElement>(null);
  const dark = theme === 'dark';

  useEffect(() => {
    const h = (e: MouseEvent) => { if (exportRef.current && !exportRef.current.contains(e.target as Node)) setShowExport(false); };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);

  const surface = dark
    ? 'bg-gray-950/95 border-white/[0.07] shadow-xl'
    : 'bg-white/95 border-gray-200 shadow-sm';

  const btn = `relative border rounded-xl text-xs font-semibold transition-all active:scale-95
    ${dark?'border-white/[0.08] bg-white/[0.04] hover:bg-white/[0.08] text-gray-300':'border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-600'}`;

  const statusColor = changedCount > 0
    ? (dark ? 'bg-orange-500/10 border-orange-400/30 text-orange-300' : 'bg-orange-50 border-orange-200 text-orange-700')
    : (dark ? 'bg-emerald-500/10 border-emerald-400/20 text-emerald-500' : 'bg-emerald-50 border-emerald-200 text-emerald-600');

  return (
    <header className={`h-14 shrink-0 flex items-center gap-2 px-3 border-b glass ${surface} z-30 relative`}>
      {/* Gradient accent line */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-orange-500/50 to-transparent"/>

      {/* Sidebar toggle */}
      <button onClick={onToggleSidebar} className={`${btn} w-8 h-8 flex items-center justify-center`} data-tip="Toggle sidebar (⌘B)">
        <svg width="14" height="12" viewBox="0 0 14 12" fill="currentColor" className="opacity-70">
          <rect width="14" height="2" rx="1"/><rect y="5" width="10" height="2" rx="1"/><rect y="10" width="14" height="2" rx="1"/>
        </svg>
      </button>

      {/* Logo */}
      <div className="flex items-center gap-2.5 mr-2 shrink-0">
        <div className="relative w-8 h-8 shrink-0">
          <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-orange-500 to-red-700 shadow-lg animate-glow-pulse"/>
          <div className="relative w-full h-full rounded-xl flex items-center justify-center text-lg select-none">🦕</div>
        </div>
        <div className="hidden sm:block">
          <div className={`text-[11px] font-black leading-none tracking-tight ${dark?'text-white':'text-gray-900'}`}>ARK: Survival Evolved</div>
          <div className="text-[9px] font-bold text-orange-500 leading-none mt-0.5">Ultimate INI Configurator</div>
        </div>
      </div>

      {/* Ticker */}
      <div className="hidden xl:block ticker-wrap max-w-xs flex-1 mx-2 text-[10px] opacity-50">
        <span className="ticker-inner">
          🎮 MS/Xbox: %LocalAppData%\Packages\StudioWildcard…\UWP\ &nbsp;·&nbsp;
          🖥️ Steam: …\ARK\ShooterGame\Saved\Config\WindowsNoEditor\ &nbsp;·&nbsp;
          🕹️ Epic: C:\Epic Games\ARKSurvivalEvolved\…\WindowsNoEditor\ &nbsp;·&nbsp;
          🖥️ Server: …\ShooterGame\Saved\Config\WindowsServer\ &nbsp;·&nbsp;
          🎮 MS/Xbox: %LocalAppData%\Packages\StudioWildcard…\UWP\ &nbsp;·&nbsp;
        </span>
      </div>

      <div className="flex-1"/>

      {/* Status pill */}
      <div className={`hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-[11px] font-semibold ${statusColor}`}>
        <span className={`w-1.5 h-1.5 rounded-full ${changedCount > 0 ? 'bg-orange-500 animate-pulse' : 'bg-emerald-500'}`}/>
        {changedCount > 0 ? `${changedCount} modified` : 'All defaults'}
      </div>

      {/* Controls */}
      <div className="flex items-center gap-1.5">
        {/* Advanced */}
        <button onClick={onToggleAdvanced} data-tip="Toggle advanced (⌘A)"
          className={`hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-[11px] font-semibold transition-all
            ${showAdvanced
              ? (dark ? 'bg-violet-500/15 border-violet-400/30 text-violet-300' : 'bg-violet-50 border-violet-300 text-violet-700')
              : (dark ? 'border-white/[0.08] bg-white/[0.04] hover:bg-white/[0.08] text-gray-400' : 'border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-600')}`}>
          🔬 {showAdvanced ? 'Hide' : 'Show'} Advanced
        </button>

        {/* Theme */}
        <button onClick={onToggleTheme} className={`${btn} w-8 h-8 flex items-center justify-center text-sm`} data-tip={dark ? 'Light mode' : 'Dark mode'}>
          {dark ? '☀️' : '🌙'}
        </button>

        {/* Profiles */}
        <button onClick={onShowProfiles} className={`${btn} w-8 h-8 flex items-center justify-center text-sm`} data-tip="Config profiles (⌘P)">
          💾
        </button>

        {/* Presets */}
        <button onClick={onShowPresets} data-tip="Quick presets (⌘⇧P)"
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-[11px] font-black
            bg-violet-600 hover:bg-violet-500 border-violet-400/30 text-white shadow-lg shadow-violet-900/25 transition-all active:scale-95">
          ⚡ Presets
        </button>

        {/* Reset */}
        <button onClick={onReset} className={`${btn} hidden sm:flex w-8 h-8 items-center justify-center text-sm`} data-tip="Reset all (careful!)">
          🔄
        </button>

        {/* Export dropdown */}
        <div ref={exportRef} className="relative">
          <button onClick={() => setShowExport(v => !v)} data-tip="Export files (⌘E)"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-[11px] font-black
              bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-500 hover:to-red-500
              border-orange-400/30 text-white shadow-lg shadow-orange-900/25 transition-all active:scale-95">
            📦 Export
            <svg width="9" height="5" viewBox="0 0 9 5" fill="currentColor" className={`transition-transform duration-200 ${showExport ? 'rotate-180' : ''}`}>
              <path d="M0 0l4.5 5L9 0z"/>
            </svg>
          </button>

          {showExport && (
            <div className={`absolute right-0 top-full mt-2 w-64 rounded-2xl border shadow-2xl z-50 overflow-hidden animate-scale-pop
              ${dark ? 'bg-gray-900/95 border-white/[0.1] backdrop-blur-xl' : 'bg-white/95 border-gray-200 backdrop-blur-xl shadow-xl'}`}>

              {/* Copy section */}
              <div className={`px-4 py-2 text-[9px] font-black uppercase tracking-widest border-b ${dark?'text-gray-600 border-white/[0.05]':'text-gray-400 border-gray-100'}`}>
                📋 Copy to Clipboard
              </div>
              {[
                { tag: 'GUS', label: 'GameUserSettings.ini', content: gameUserSettingsContent, color: '#22c55e' },
                { tag: 'GAME', label: 'Game.ini', content: gameIniContent, color: '#3b82f6' },
              ].map(({ tag, label, content, color }) => (
                <button key={tag} onClick={() => { onCopy(content, label); setShowExport(false); }}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 text-xs text-left transition-colors ${dark?'hover:bg-white/[0.05] text-gray-300':'hover:bg-gray-50 text-gray-700'}`}>
                  <span className="text-[10px] font-black font-mono w-10 shrink-0" style={{ color }}>{tag}</span>
                  <span className="flex-1">Copy {label}</span>
                  <span className={`text-[10px] font-mono ${dark?'text-gray-700':'text-gray-400'}`}>{content.split('\n').length}L</span>
                </button>
              ))}

              {/* Download section */}
              <div className={`px-4 py-2 text-[9px] font-black uppercase tracking-widest border-t border-b ${dark?'text-gray-600 border-white/[0.05]':'text-gray-400 border-gray-100'}`}>
                💾 Download
              </div>
              {[
                { label: 'GameUserSettings.ini', content: gameUserSettingsContent },
                { label: 'Game.ini', content: gameIniContent },
              ].map(({ label, content }) => (
                <button key={label} onClick={() => { onDownload(content, label); setShowExport(false); }}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 text-xs text-left transition-colors ${dark?'hover:bg-white/[0.05] text-gray-300':'hover:bg-gray-50 text-gray-700'}`}>
                  <span className="text-sm">💾</span>
                  <span className="flex-1">{label}</span>
                </button>
              ))}

              {/* Full modal + both */}
              <div className={`border-t ${dark?'border-white/[0.05]':'border-gray-100'}`}>
                <button onClick={() => { onExport('all'); setShowExport(false); }}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-xs font-bold transition-all ${dark?'hover:bg-orange-500/10 text-orange-400':'hover:bg-orange-50 text-orange-600'}`}>
                  📦 Full Export Modal
                  <svg className="ml-auto w-3 h-3 animate-bounce-x" viewBox="0 0 12 8" fill="none"><path d="M0 4h10M7 1l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </button>
                <button onClick={() => {
                  setTimeout(() => onDownload(gameUserSettingsContent, 'GameUserSettings.ini'), 0);
                  setTimeout(() => onDownload(gameIniContent, 'Game.ini'), 300);
                  setShowExport(false);
                }} className={`w-full flex items-center gap-3 px-4 py-2.5 text-xs font-semibold border-t transition-all ${dark?'border-white/[0.05] hover:bg-white/[0.04] text-gray-400':'border-gray-100 hover:bg-gray-50 text-gray-500'}`}>
                  📦 Download Both Files
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
