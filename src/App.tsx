import { useState, useCallback, useMemo, useEffect, useRef } from 'react';
import { CATEGORIES, ValuesMap, buildDefaults, generateINI } from './data/settingsData';
import { MS_GAME_PASS_PATH, STEAM_PATH, EPIC_PATH, SERVER_PATH } from './data/paths';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import CategoryPanel from './components/CategoryPanel';
import OutputModal from './components/OutputModal';
import PresetModal from './components/PresetModal';
import EngramEditor from './components/EngramEditor';
import StackSizeEditor from './components/StackSizeEditor';
import LevelRampEditor from './components/LevelRampEditor';
import DinoSpawnEditor from './components/DinoSpawnEditor';
import RawIniEditor from './components/RawIniEditor';
import ChangedSummary from './components/ChangedSummary';
import FloatingScene from './components/FloatingScene';
import CreatureShowcase from './components/CreatureShowcase';
import CreatureBrowser from './components/CreatureBrowser';
import Dashboard from './components/Dashboard';
import IniImporter from './components/IniImporter';
import ConfigValidator from './components/ConfigValidator';
import ServerCalculator from './components/ServerCalculator';
import AdminCommands from './components/AdminCommands';
import MapGuide from './components/MapGuide';
import TamingCalculator from './components/TamingCalculator';
import Colorizer from './components/Colorizer';
import ConfigCompare from './components/ConfigCompare';
import BossArenaGuide from './components/BossArenaGuide';
import BreedingPlanner from './components/BreedingPlanner';
import HistoryTracker from './components/HistoryTracker';
import ServerStartScript from './components/ServerStartScript';
import LootTableEditor from './components/LootTableEditor';
import ResourceFinder from './components/ResourceFinder';
import TribeManager from './components/TribeManager';
import WeatherControl from './components/WeatherControl';
import ModSettings from './components/ModSettings';
import GlossaryGuide from './components/GlossaryGuide';
import CraftingCalculator from './components/CraftingCalculator';
import StatCalculator from './components/StatCalculator';
import KibbleGuide from './components/KibbleGuide';
import EventCalendar from './components/EventCalendar';
import PerformanceTuner from './components/PerformanceTuner';
import SurvivorNotes from './components/SurvivorNotes';
import TipsAndTricks from './components/TipsAndTricks';
import QuickActions from './components/QuickActions';
import ServerMonitor from './components/ServerMonitor';
import ArkWiki from './components/ArkWiki';
import ItemSpawner from './components/ItemSpawner';
import HeatmapView from './components/HeatmapView';
import StructureTierGuide from './components/StructureTierGuide';
import INITemplates from './components/INITemplates';
import ARKTimeline from './components/ARKTimeline';
import CommandBuilder from './components/CommandBuilder';
import DNABreeder from './components/DNABreeder';
import ARKCalc from './components/ARKCalc';
import { PRESETS } from './data/presets';

export type ModalType = 'gameusersettings' | 'gameini' | 'all' | null;
export type SpecialView = 'engrams' | 'stacks' | 'levelramp' | 'spawns' | 'rawini' | 'changed' | 'creatures' | 'dashboard' | 'importer' | 'validator' | 'calculator' | 'commands' | 'mapguide' | 'tamingcalc' | 'colorizer' | 'compare' | 'bosses' | 'breeding' | 'history' | 'startscript' | 'loottable' | 'resources' | 'tribes' | 'weather' | 'mods' | 'glossary' | 'crafting' | 'stats' | 'kibble' | 'events' | 'performance' | 'notes' | 'tips' | 'monitor' | 'wiki' | 'itemspawn' | 'heatmap' | 'structures' | 'templates' | 'timeline' | 'cmdbuilder' | 'dnabreeder' | 'arkcalc' | null;
export type Theme = 'dark' | 'light';

export interface StackEntry { item: string; qty: number; ignore: boolean; }
export interface LevelRampEntry { xp: number; }
export interface Profile {
  id: string; name: string; description: string; created: string;
  values: ValuesMap; engramPoints: number[]; stacks: StackEntry[];
  playerRamp: LevelRampEntry[]; dinoRamp: LevelRampEntry[];
}

const STORAGE_KEY = 'ark_ase_ultra_v4';
const PROFILES_KEY = 'ark_ase_profiles_v2';

function loadSaved() { try { return JSON.parse(localStorage.getItem(STORAGE_KEY)||'null'); } catch { return null; } }
function loadProfiles(): Profile[] { try { return JSON.parse(localStorage.getItem(PROFILES_KEY)||'[]'); } catch { return []; } }

// ── Profile Panel ────────────────────────────────────────────────
function ProfilePanel({ theme, profiles, onLoad, onDelete, onSave, onClose }: {
  theme: Theme; profiles: Profile[];
  onLoad: (p:Profile)=>void; onDelete: (id:string)=>void;
  onSave: (name:string, desc:string)=>void; onClose: ()=>void;
}) {
  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');
  const dark = theme === 'dark';
  const inp = `w-full text-sm px-3.5 py-2.5 rounded-xl border outline-none focus:border-orange-500 transition-colors
    ${dark?'bg-white/[0.04] border-white/[0.08] text-white placeholder-gray-600':'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400'}`;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className={`w-full max-w-md rounded-3xl border shadow-2xl overflow-hidden animate-scale-pop-big
        ${dark?'bg-gray-950 border-white/[0.08]':'bg-white border-gray-200'}`} onClick={e=>e.stopPropagation()}>

        <div className={`px-5 py-4 border-b flex items-center gap-3 ${dark?'border-white/[0.06]':'border-gray-100'}`}>
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-orange-500/50 to-transparent"/>
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center">💾</div>
          <div>
            <h2 className="font-black text-base">Config Profiles</h2>
            <p className={`text-xs ${dark?'text-gray-600':'text-gray-400'}`}>Save & restore full configurations</p>
          </div>
          <button onClick={onClose} className={`ml-auto w-9 h-9 rounded-xl flex items-center justify-center text-xl ${dark?'text-gray-600 hover:bg-white/5':'text-gray-400 hover:bg-gray-100'}`}>×</button>
        </div>

        <div className="p-4 space-y-4 max-h-[70vh] overflow-y-auto">
          {/* Save new */}
          <div className={`space-y-2.5 p-4 rounded-2xl border ${dark?'bg-white/[0.02] border-white/[0.06]':'bg-gray-50 border-gray-200'}`}>
            <div className={`text-[10px] font-black uppercase tracking-widest ${dark?'text-gray-600':'text-gray-400'}`}>Save Current Config</div>
            <input value={name} onChange={e=>setName(e.target.value)} placeholder="Profile name…" className={inp} />
            <input value={desc} onChange={e=>setDesc(e.target.value)} placeholder="Description (optional)…" className={inp} />
            <button onClick={()=>{ if(name){onSave(name,desc);setName('');setDesc('');} }} disabled={!name}
              className="w-full py-2.5 rounded-xl text-sm font-black bg-orange-600 hover:bg-orange-500 disabled:opacity-30 text-white transition-all shadow-lg shadow-orange-900/30">
              💾 Save Profile
            </button>
          </div>

          {/* List */}
          {profiles.length === 0 ? (
            <div className={`text-center py-8 text-sm ${dark?'text-gray-700':'text-gray-400'}`}>No saved profiles yet</div>
          ) : profiles.map(p => (
            <div key={p.id} className={`group flex items-start gap-3 p-3.5 rounded-2xl border transition-all
              ${dark?'border-white/[0.06] bg-white/[0.02] hover:border-white/[0.1]':'border-gray-200 bg-white hover:border-gray-300'}`}>
              <div className="flex-1 min-w-0">
                <div className={`font-bold text-sm ${dark?'text-gray-200':'text-gray-800'}`}>{p.name}</div>
                {p.description && <div className={`text-xs mt-0.5 ${dark?'text-gray-600':'text-gray-400'}`}>{p.description}</div>}
                <div className={`text-[10px] mt-1 ${dark?'text-gray-700':'text-gray-300'}`}>{p.created}</div>
              </div>
              <div className="flex gap-1.5 opacity-0 group-hover:opacity-100 transition-all">
                <button onClick={()=>onLoad(p)} className="text-xs bg-orange-600/15 hover:bg-orange-600/25 text-orange-400 px-2.5 py-1.5 rounded-xl font-bold transition-colors">Load</button>
                <button onClick={()=>onDelete(p.id)} className="text-xs bg-red-600/10 hover:bg-red-600/20 text-red-500 px-2.5 py-1.5 rounded-xl transition-colors">×</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Main App ─────────────────────────────────────────────────────
export default function App() {
  const saved = useMemo(loadSaved, []);

  const [values, setValues]             = useState<ValuesMap>(saved?.values ?? buildDefaults());
  const [activeCategory, setActiveCategory] = useState<string>(saved?.activeCategory ?? 'server');
  const [modal, setModal]               = useState<ModalType>(null);
  const [specialView, setSpecialView]   = useState<SpecialView>(null);
  const [showPresets, setShowPresets]   = useState(false);
  const [search, setSearch]             = useState('');
  const [showAdvanced, setShowAdvanced] = useState(saved?.showAdvanced ?? false);
  const [theme, setTheme]               = useState<Theme>(saved?.theme ?? 'dark');
  const [engramPoints, setEngramPoints] = useState<number[]>(saved?.engramPoints ?? Array(180).fill(8));
  const [stacks, setStacks]             = useState<StackEntry[]>(saved?.stacks ?? []);
  const [playerRamp, setPlayerRamp]     = useState<LevelRampEntry[]>(saved?.playerRamp ?? []);
  const [dinoRamp, setDinoRamp]         = useState<LevelRampEntry[]>(saved?.dinoRamp ?? []);
  const [profiles, setProfiles]         = useState<Profile[]>(loadProfiles);
  const [showProfilePanel, setShowProfilePanel] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [showQuickActions, setShowQuickActions] = useState(false);
  const [toast, setToast] = useState<{msg:string;type:'success'|'error'|'info'}|null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout>|null>(null);

  const dark = theme === 'dark';

  // Theme apply
  useEffect(() => {
    document.documentElement.className = dark ? '' : 'light';
    document.body.style.background = dark ? '#030712' : '#f1f5f9';
    document.body.style.color = dark ? '#f0f4f8' : '#0f172a';
  }, [theme, dark]);

  // Auto-save
  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ values, engramPoints, stacks, playerRamp, dinoRamp, activeCategory, showAdvanced, theme })); } catch {}
  }, [values, engramPoints, stacks, playerRamp, dinoRamp, activeCategory, showAdvanced, theme]);

  useEffect(() => {
    try { localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles)); } catch {}
  }, [profiles]);

  // Toast
  const showToast = useCallback((msg: string, type: 'success'|'error'|'info' = 'success') => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast({ msg, type });
    toastTimer.current = setTimeout(() => setToast(null), 2800);
  }, []);

  // Handlers
  const handleChange   = useCallback((key: string, value: string|number|boolean) => setValues(prev => ({ ...prev, [key]: value })), []);
  const handleResetOne = useCallback((key: string, def: string|number|boolean) => setValues(prev => ({ ...prev, [key]: def })), []);

  const handleReset = useCallback(() => {
    setValues(buildDefaults());
    setEngramPoints(Array(180).fill(8));
    setStacks([]); setPlayerRamp([]); setDinoRamp([]);
    setConfirmReset(false);
    showToast('All settings reset to defaults', 'info');
  }, [showToast]);

  const applyPreset = useCallback((key: string) => {
    const p = PRESETS[key]; if (!p) return;
    setValues(prev => {
      const m: ValuesMap = { ...prev };
      for (const [k, v] of Object.entries(p.values)) if (v !== undefined) m[k] = v as string|number|boolean;
      return m;
    });
    if (p.engramPoints) setEngramPoints(p.engramPoints);
    setShowPresets(false);
    showToast(`✅ Preset "${p.label}" applied!`);
  }, [showToast]);

  const copyToClipboard = useCallback(async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`Copied ${label}!`);
    } catch {
      const el = document.createElement('textarea');
      el.value = text; document.body.appendChild(el); el.select();
      document.execCommand('copy'); document.body.removeChild(el);
      showToast(`Copied ${label}!`);
    }
  }, [showToast]);

  const downloadFile = useCallback((content: string, filename: string) => {
    const b = new Blob([content], { type: 'text/plain' });
    const u = URL.createObjectURL(b);
    const a = document.createElement('a');
    a.href = u; a.download = filename; a.click();
    URL.revokeObjectURL(u);
    showToast(`Downloaded ${filename}`);
  }, [showToast]);

  const saveProfile = useCallback((name: string, desc: string) => {
    setProfiles(prev => [{
      id: Date.now().toString(), name, description: desc,
      created: new Date().toLocaleDateString(),
      values: {...values}, engramPoints: [...engramPoints],
      stacks: [...stacks], playerRamp: [...playerRamp], dinoRamp: [...dinoRamp],
    }, ...prev]);
    showToast(`Profile "${name}" saved!`);
  }, [values, engramPoints, stacks, playerRamp, dinoRamp, showToast]);

  const loadProfile = useCallback((p: Profile) => {
    setValues(p.values); setEngramPoints(p.engramPoints);
    setStacks(p.stacks); setPlayerRamp(p.playerRamp); setDinoRamp(p.dinoRamp);
    setShowProfilePanel(false);
    showToast(`Loaded profile "${p.name}"`);
  }, [showToast]);

  // INI generation
  const gusCnt  = useMemo(() => CATEGORIES.flatMap(c=>c.settings).filter(s=>s.file==='GameUserSettings').length, []);
  const gameCnt = useMemo(() => CATEGORIES.flatMap(c=>c.settings).filter(s=>s.file==='Game').length, []);
  const totalCnt = useMemo(() => CATEGORIES.reduce((a,c)=>a+c.settings.length,0), []);

  const gusContent = useMemo(() => generateINI(values, 'GameUserSettings'), [values]);

  const gameContent = useMemo(() => {
    let base = generateINI(values, 'Game');
    if (engramPoints.some(p=>p!==8))
      base += '\n' + engramPoints.map(p=>`OverridePlayerLevelEngramPoints=${p}`).join('\n');
    if (playerRamp.length > 0)
      base += `\nLevelExperienceRampOverrides=(${playerRamp.map((r,i)=>`ExperiencePointsForLevel[${i}]=${r.xp}`).join(',')})`;
    if (dinoRamp.length > 0)
      base += `\nLevelExperienceRampOverrides=(${dinoRamp.map((r,i)=>`ExperiencePointsForLevel[${i}]=${r.xp}`).join(',')})`;
    if (stacks.length > 0)
      base += '\n' + stacks.map(s=>`ConfigOverrideItemMaxQuantity=(ItemClassString="${s.item}",Quantity=(MaxItemQuantity=${s.qty},bIgnoreMultiplier=${s.ignore?'true':'false'}))`).join('\n');
    return base;
  }, [values, engramPoints, stacks, playerRamp, dinoRamp]);

  // Changed settings
  const changedSettings = useMemo(() => {
    const out: Array<{key:string;label:string;value:string|number|boolean;default:string|number|boolean;file:string;category:string}> = [];
    for (const cat of CATEGORIES)
      for (const s of cat.settings) {
        const v = values[s.key];
        if (v !== undefined && String(v) !== String(s.default))
          out.push({ key:s.key, label:s.label, value:v, default:s.default, file:s.file, category:cat.label });
      }
    return out;
  }, [values]);

  // Search
  const activeCat = CATEGORIES.find(c => c.id === activeCategory) ?? CATEGORIES[0];
  const filteredSettings = useMemo(() => {
    if (!search) return activeCat.settings.filter(s => showAdvanced || !s.advanced);
    const q = search.toLowerCase();
    return CATEGORIES.flatMap(c=>c.settings).filter(s =>
      s.key.toLowerCase().includes(q) || s.label.toLowerCase().includes(q) || s.description.toLowerCase().includes(q)
    );
  }, [search, activeCat, showAdvanced]);

  // Keyboard shortcuts
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      const mod = e.ctrlKey || e.metaKey;
      if (mod && e.key==='k') { e.preventDefault(); setShowQuickActions(true); }
      if (mod && e.key==='f') { e.preventDefault(); setSearch(''); document.getElementById('global-search')?.focus(); }
      if (mod && e.key==='e') { e.preventDefault(); setModal('all'); }
      if (mod && e.shiftKey && e.key.toUpperCase()==='P') { e.preventDefault(); setShowPresets(true); }
      if (mod && e.key==='p') { e.preventDefault(); setShowProfilePanel(true); }
      if (mod && e.key==='b') { e.preventDefault(); setSidebarCollapsed((v: boolean)=>!v); }
      if (mod && e.key==='a') { e.preventDefault(); setShowAdvanced((v: boolean)=>!v); }
      if (e.key==='Escape') { setModal(null); setShowPresets(false); setShowProfilePanel(false); setConfirmReset(false); }
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, []);

  const navigate = useCallback((cat: string) => {
    if (cat === '_changed')    { setSpecialView('changed'); }
    else if (cat === 'creatures') { setSpecialView('creatures'); }
    else if (cat === '_presets')  { setShowPresets(true); }
    else if (cat === '_profiles') { setShowProfilePanel(true); }
    else { setActiveCategory(cat); setSpecialView(null); }
  }, []);

  const mainBg = dark ? 'bg-gray-950' : 'bg-slate-50';
  const showDashboard = !specialView && !search && activeCategory === 'server';

  return (
    <div className={`flex flex-col h-screen overflow-hidden ${dark?'bg-gray-950 text-gray-100':'bg-slate-50 text-slate-900'}`}>
      <Header
        theme={theme}
        changedCount={changedSettings.length}
        onReset={() => setConfirmReset(true)}
        onShowPresets={() => setShowPresets(true)}
        onExport={setModal}
        onCopy={copyToClipboard}
        onDownload={downloadFile}
        gameIniContent={gameContent}
        gameUserSettingsContent={gusContent}
        showAdvanced={showAdvanced}
        onToggleAdvanced={() => setShowAdvanced((v: boolean) => !v)}
        
        onToggleTheme={() => setTheme(t => t==='dark'?'light':'dark')}
        onShowProfiles={() => setShowProfilePanel(true)}
        onToggleSidebar={() => setSidebarCollapsed(v=>!v)}
        profiles={profiles}
        onSaveProfile={saveProfile}
      />

      <div className="flex flex-1 min-h-0 overflow-hidden">
        {!sidebarCollapsed && (
          <Sidebar
            theme={theme}
            categories={CATEGORIES}
            activeCategory={activeCategory}
            onSelect={(cat: string) => { setActiveCategory(cat); setSpecialView(null); setSearch(''); }}
            search={search}
            onSearch={setSearch}
            specialView={specialView}
            onSpecial={setSpecialView}
            changedSettings={changedSettings}
          />
        )}

        <main className={`flex-1 overflow-y-auto p-5 min-w-0 ${mainBg}`}>

          {/* ── Toast ── */}
          {toast && (
            <div className={`fixed top-16 right-4 z-50 flex items-center gap-2.5 px-4 py-3 rounded-2xl text-sm font-bold shadow-2xl animate-slide-down border
              ${toast.type==='success'?'bg-emerald-600 border-emerald-500/50 text-white':
                toast.type==='error'  ?'bg-red-600 border-red-500/50 text-white':
                                       'bg-blue-600 border-blue-500/50 text-white'}`}>
              {toast.type==='success'?'✅':toast.type==='error'?'❌':'ℹ️'}
              {toast.msg}
            </div>
          )}

          {/* ── Confirm Reset ── */}
          {confirmReset && (
            <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4" onClick={()=>setConfirmReset(false)}>
              <div className={`w-full max-w-sm rounded-3xl border p-6 shadow-2xl animate-scale-pop-big text-center
                ${dark?'bg-gray-950 border-white/[0.08]':'bg-white border-gray-200'}`} onClick={e=>e.stopPropagation()}>
                <div className="text-5xl mb-3">⚠️</div>
                <h3 className="text-xl font-black mb-2">Reset Everything?</h3>
                <p className={`text-sm mb-6 leading-relaxed ${dark?'text-gray-400':'text-gray-500'}`}>
                  This resets all settings, engram points, stack sizes and level ramps to vanilla defaults. Consider saving a profile first!
                </p>
                <div className="flex gap-3">
                  <button onClick={()=>setConfirmReset(false)}
                    className={`flex-1 py-3 rounded-2xl text-sm font-bold border transition-all ${dark?'border-white/10 bg-white/5 hover:bg-white/10 text-gray-300':'border-gray-200 hover:bg-gray-50 text-gray-600'}`}>
                    Cancel
                  </button>
                  <button onClick={handleReset}
                    className="flex-1 py-3 rounded-2xl text-sm font-black bg-red-600 hover:bg-red-500 text-white transition-all shadow-lg shadow-red-900/30">
                    Reset All
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ── Profile Panel ── */}
          {showProfilePanel && (
            <ProfilePanel theme={theme} profiles={profiles}
              onLoad={loadProfile} onDelete={id=>setProfiles(prev=>prev.filter(p=>p.id!==id))}
              onSave={saveProfile} onClose={()=>setShowProfilePanel(false)} />
          )}

          {/* ── Changed banner ── */}
          {changedSettings.length > 0 && !search && !specialView && (
            <div className={`mb-4 flex items-center gap-3 px-4 py-2.5 rounded-2xl border animate-slide-down
              ${dark?'bg-orange-500/[0.06] border-orange-500/20':'bg-orange-50 border-orange-200'}`}>
              <span className="text-orange-400 w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
              <span className={`text-sm flex-1 ${dark?'text-orange-300':'text-orange-700'}`}>
                <strong>{changedSettings.length}</strong> setting{changedSettings.length!==1?'s':''} modified ·
                <span className={dark?'text-orange-400/60':'text-orange-500/70'}> GUS.ini: {changedSettings.filter(c=>c.file==='GameUserSettings').length} · Game.ini: {changedSettings.filter(c=>c.file==='Game').length}</span>
              </span>
              <button onClick={()=>setSpecialView('changed')}
                className={`text-xs px-3 py-1.5 rounded-xl border font-semibold transition-all
                  ${dark?'border-orange-500/30 text-orange-400 hover:bg-orange-500/10':'border-orange-200 text-orange-600 hover:bg-orange-100'}`}>
                Review
              </button>
              <button onClick={()=>setModal('all')}
                className="text-xs px-3 py-1.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold transition-all shadow-lg shadow-orange-900/30">
                Export
              </button>
            </div>
          )}

          {/* ── Special views ── */}
          {specialView==='engrams'   && <EngramEditor   theme={theme} points={engramPoints} onChange={setEngramPoints} onClose={()=>setSpecialView(null)} onCopy={copyToClipboard} />}
          {specialView==='stacks'    && <StackSizeEditor theme={theme} stacks={stacks} onChange={setStacks} onClose={()=>setSpecialView(null)} onCopy={copyToClipboard} />}
          {specialView==='levelramp' && <LevelRampEditor theme={theme} playerRamp={playerRamp} dinoRamp={dinoRamp} onChangePlayer={setPlayerRamp} onChangeDino={setDinoRamp} onClose={()=>setSpecialView(null)} onCopy={copyToClipboard} />}
          {specialView==='spawns'    && <DinoSpawnEditor  theme={theme} onClose={()=>setSpecialView(null)} onCopy={copyToClipboard} />}
          {specialView==='rawini'    && <RawIniEditor    theme={theme} gameIni={gameContent} gameUserSettings={gusContent} onClose={()=>setSpecialView(null)} onCopy={copyToClipboard} onDownload={downloadFile} />}
          {specialView==='changed'   && <ChangedSummary  theme={theme} changed={changedSettings} onReset={handleResetOne} onClose={()=>setSpecialView(null)} categories={CATEGORIES} />}
          {specialView==='creatures' && <CreatureBrowser theme={theme} onClose={()=>setSpecialView(null)} onNavigate={navigate} />}
          {specialView==='dashboard' && <Dashboard theme={theme} values={values} changedCount={changedSettings.length} engramPoints={engramPoints} stacks={stacks} playerRamp={playerRamp} dinoRamp={dinoRamp} onNavigate={navigate} onSpecial={v=>setSpecialView(v as SpecialView)} onApplyPreset={applyPreset} />}
          {specialView==='importer'  && <IniImporter theme={theme} currentValues={values} onImport={v=>{setValues(prev=>({...prev,...v}));showToast(`Imported ${Object.keys(v).length} settings!`);}} onClose={()=>setSpecialView(null)} />}
          {specialView==='validator' && <ConfigValidator theme={theme} values={values} onNavigate={navigate} onClose={()=>setSpecialView(null)} />}
          {specialView==='calculator'&& <ServerCalculator theme={theme} onClose={()=>setSpecialView(null)} />}
          {specialView==='commands'   && <AdminCommands theme={theme} onClose={()=>setSpecialView(null)} onCopy={copyToClipboard} />}
          {specialView==='mapguide'   && <MapGuide theme={theme} onClose={()=>setSpecialView(null)} onNavigate={navigate} />}
          {specialView==='tamingcalc' && <TamingCalculator theme={theme} values={values} onClose={()=>setSpecialView(null)} />}
          {specialView==='colorizer'   && <Colorizer theme={theme} onClose={()=>setSpecialView(null)} onCopy={copyToClipboard} />}
          {specialView==='compare'     && <ConfigCompare theme={theme} currentValues={values} onClose={()=>setSpecialView(null)} />}
          {specialView==='bosses'      && <BossArenaGuide theme={theme} onClose={()=>setSpecialView(null)} onNavigate={navigate} />}
          {specialView==='breeding'    && <BreedingPlanner theme={theme} values={values} onClose={()=>setSpecialView(null)} />}
          {specialView==='history'     && <HistoryTracker theme={theme} currentValues={values} onRestore={v=>{setValues(prev=>({...prev,...v}));showToast('Config restored from snapshot!');setSpecialView(null);}} onClose={()=>setSpecialView(null)} />}
          {specialView==='startscript' && <ServerStartScript theme={theme} values={values} onClose={()=>setSpecialView(null)} onCopy={copyToClipboard} onDownload={downloadFile} />}
          {specialView==='loottable'   && <LootTableEditor theme={theme} onClose={()=>setSpecialView(null)} onCopy={copyToClipboard} />}
          {specialView==='resources'   && <ResourceFinder theme={theme} onClose={()=>setSpecialView(null)} />}
          {specialView==='tribes'      && <TribeManager theme={theme} values={values} onChange={handleChange} onClose={()=>setSpecialView(null)} />}
          {specialView==='weather'     && <WeatherControl theme={theme} onClose={()=>setSpecialView(null)} onCopy={copyToClipboard} />}
          {specialView==='mods'        && <ModSettings theme={theme} onClose={()=>setSpecialView(null)} onCopy={copyToClipboard} />}
          {specialView==='glossary'     && <GlossaryGuide theme={theme} onClose={()=>setSpecialView(null)} onNavigate={navigate} />}
          {specialView==='crafting'     && <CraftingCalculator theme={theme} onClose={()=>setSpecialView(null)} />}
          {specialView==='stats'        && <StatCalculator theme={theme} values={values} onClose={()=>setSpecialView(null)} />}
          {specialView==='kibble'       && <KibbleGuide theme={theme} onClose={()=>setSpecialView(null)} />}
          {specialView==='events'       && <EventCalendar theme={theme} values={values} onChange={handleChange} onClose={()=>setSpecialView(null)} />}
          {specialView==='performance'  && <PerformanceTuner theme={theme} values={values} onChange={handleChange} onClose={()=>setSpecialView(null)} />}
          {specialView==='notes'        && <SurvivorNotes theme={theme} values={values} onClose={()=>setSpecialView(null)} />}
          {specialView==='tips'         && <TipsAndTricks theme={theme} onClose={()=>setSpecialView(null)} onNavigate={navigate} />}
          {specialView==='monitor'      && <ServerMonitor theme={theme} values={values} onClose={()=>setSpecialView(null)} onNavigate={navigate} />}
          {specialView==='wiki'         && <ArkWiki theme={theme} onClose={()=>setSpecialView(null)} onNavigate={navigate} />}
          {specialView==='itemspawn'    && <ItemSpawner theme={theme} onClose={()=>setSpecialView(null)} onCopy={copyToClipboard} />}
          {specialView==='heatmap'      && <HeatmapView theme={theme} values={values} onNavigate={navigate} onClose={()=>setSpecialView(null)} />}
          {specialView==='structures'   && <StructureTierGuide theme={theme} onClose={()=>setSpecialView(null)} />}
          {specialView==='templates'    && <INITemplates theme={theme} onClose={()=>setSpecialView(null)} onCopy={copyToClipboard} />}
          {specialView==='timeline'     && <ARKTimeline theme={theme} onClose={()=>setSpecialView(null)} />}
          {specialView==='cmdbuilder'   && <CommandBuilder theme={theme} onClose={()=>setSpecialView(null)} onCopy={copyToClipboard} />}
          {specialView==='dnabreeder'   && <DNABreeder theme={theme} values={values} onClose={()=>setSpecialView(null)} />}
          {specialView==='arkcalc'      && <ARKCalc theme={theme} values={values} onClose={()=>setSpecialView(null)} />}

          {/* ── Normal view ── */}
          {!specialView && (
            search ? (
              <div className="animate-fade-in">
                <div className={`mb-4 flex items-center gap-3 text-sm ${dark?'text-gray-400':'text-gray-500'}`}>
                  <span>🔍 <strong className={dark?'text-yellow-400':'text-yellow-600'}>{filteredSettings.length}</strong> results for "<span className={dark?'text-yellow-300':'text-yellow-700'}>{search}</span>"</span>
                  <button onClick={()=>setSearch('')}
                    className={`ml-auto text-xs px-3 py-1.5 rounded-xl border transition-all font-medium
                      ${dark?'border-white/10 bg-white/5 hover:bg-white/10 text-gray-400':'border-gray-200 hover:bg-gray-100 text-gray-500'}`}>
                    ✕ Clear
                  </button>
                </div>
                <CategoryPanel theme={theme}
                  category={{id:'search',label:'Search Results',icon:'🔍',color:'from-gray-700 to-gray-900',textColor:'text-gray-300',description:`${filteredSettings.length} matching settings`,settings:filteredSettings}}
                  values={values} onChange={handleChange} onReset={handleResetOne} showAdvanced={showAdvanced} searchQuery={search} />
              </div>
            ) : (
              <div className="animate-fade-in">
                {showDashboard && (
                  <>
                    <FloatingScene theme={theme} changedCount={changedSettings.length}
                      totalSettings={totalCnt} guiCount={gusCnt} gameCount={gameCnt} onNavigate={navigate} />
                    <CreatureShowcase theme={theme} onNavigate={navigate} />
                  </>
                )}
                <CategoryPanel theme={theme} category={activeCat}
                  values={values} onChange={handleChange} onReset={handleResetOne}
                  showAdvanced={showAdvanced} searchQuery="" />
              </div>
            )
          )}
        </main>
      </div>

      {/* ── Status Bar ── */}
      <div className={`h-7 shrink-0 flex items-center px-4 gap-4 text-[10px] border-t select-none
        ${dark?'bg-gray-950/90 border-white/[0.05] text-gray-700':'bg-white/90 border-gray-100 text-gray-400'} glass`}>
        <span data-tip="Toggle sidebar"><kbd className={`px-1.5 py-0.5 rounded text-[9px] ${dark?'bg-white/5':'bg-gray-100'}`}>⌘B</kbd> Sidebar</span>
        <span data-tip="Quick Actions"><kbd className={`px-1.5 py-0.5 rounded text-[9px] ${dark?'bg-white/5':'bg-gray-100'}`}>⌘K</kbd> Quick Actions</span>
        <span data-tip="Search"><kbd className={`px-1.5 py-0.5 rounded text-[9px] ${dark?'bg-white/5':'bg-gray-100'}`}>⌘F</kbd> Search</span>
        <span data-tip="Export"><kbd className={`px-1.5 py-0.5 rounded text-[9px] ${dark?'bg-white/5':'bg-gray-100'}`}>⌘E</kbd> Export</span>
        <span data-tip="Presets"><kbd className={`px-1.5 py-0.5 rounded text-[9px] ${dark?'bg-white/5':'bg-gray-100'}`}>⌘⇧P</kbd> Presets</span>
        <span data-tip="Profiles"><kbd className={`px-1.5 py-0.5 rounded text-[9px] ${dark?'bg-white/5':'bg-gray-100'}`}>⌘P</kbd> Profiles</span>
        <span data-tip="Advanced"><kbd className={`px-1.5 py-0.5 rounded text-[9px] ${dark?'bg-white/5':'bg-gray-100'}`}>⌘A</kbd> Advanced</span>
        <span data-tip="Close"><kbd className={`px-1.5 py-0.5 rounded text-[9px] ${dark?'bg-white/5':'bg-gray-100'}`}>Esc</kbd> Close</span>
        <div className="flex-1" />
        {changedSettings.length > 0 && (
          <span className="text-orange-500 font-semibold animate-pulse">{changedSettings.length} unsaved changes</span>
        )}
        <span>GUS.ini: {gusContent.split('\n').length}L · Game.ini: {gameContent.split('\n').length}L</span>
        <span className={dark?'text-gray-800':'text-gray-200'}>🦕 ARK SE INI Configurator · Autosaved</span>
      </div>

      {modal && (
        <OutputModal modal={modal} onClose={()=>setModal(null)} theme={theme}
          gameIniContent={gameContent} gameUserSettingsContent={gusContent}
          onCopy={copyToClipboard} onDownload={downloadFile}
          paths={{ms:MS_GAME_PASS_PATH,steam:STEAM_PATH,epic:EPIC_PATH,server:SERVER_PATH}} />
      )}
      {showPresets && <PresetModal theme={theme} presets={PRESETS} onApply={applyPreset} onClose={()=>setShowPresets(false)} />}
      {showQuickActions && (
        <QuickActions
          theme={theme} values={values} engramPoints={engramPoints} stacks={stacks}
          playerRamp={playerRamp} changedCount={changedSettings.length}
          onNavigate={navigate} onSpecial={v=>setSpecialView(v as SpecialView)}
          onCopy={copyToClipboard} onExport={()=>setModal('all')}
          onClose={()=>setShowQuickActions(false)}
        />
      )}
    </div>
  );
}
