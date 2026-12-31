import { useMemo } from 'react';
import { ValuesMap } from '../data/settingsData';
import { Theme } from '../App';

interface Props { theme: Theme; values: ValuesMap; onNavigate: (cat: string) => void; onClose: () => void; }

type Severity = 'error' | 'warning' | 'tip' | 'good';

interface Issue {
  id: string; severity: Severity; title: string; detail: string;
  fix?: string; category: string; settingKey?: string;
}

const ICONS: Record<Severity, string> = { error: '🔴', warning: '🟡', tip: '💡', good: '✅' };
const COLORS: Record<Severity, { bg: string; border: string; text: string }> = {
  error:   { bg: 'bg-red-500/10',    border: 'border-red-500/30',    text: 'text-red-400' },
  warning: { bg: 'bg-yellow-500/10', border: 'border-yellow-500/30', text: 'text-yellow-400' },
  tip:     { bg: 'bg-blue-500/10',   border: 'border-blue-500/30',   text: 'text-blue-400' },
  good:    { bg: 'bg-emerald-500/10',border: 'border-emerald-500/30',text: 'text-emerald-400' },
};

function validate(values: ValuesMap): Issue[] {
  const issues: Issue[] = [];
  const v = (key: string, def: number | boolean | string) => values[key] ?? def;
  const num = (key: string, def: number) => Number(v(key, def));
  const bool = (key: string, def: boolean) => Boolean(v(key, def));
  const str = (key: string, def: string) => String(v(key, def));

  // === ERRORS ===
  if (!str('ServerAdminPassword','') && !bool('ServerPVE', false)) {
    issues.push({ id:'no-admin-pw', severity:'error', title:'No Admin Password Set', category:'Security',
      detail:'Without an admin password anyone can take admin control of your server with "enablecheats".',
      fix:'Set a strong password in General → Admin Password', settingKey:'ServerAdminPassword' });
  }

  const diffOffset = num('DifficultyOffset', 1);
  const overrideDiff = num('OverrideOfficialDifficulty', 5);
  if (diffOffset < 1 && overrideDiff > 5) {
    issues.push({ id:'diff-conflict', severity:'error', title:'Difficulty Settings Conflict', category:'Difficulty',
      detail:`DifficultyOffset=${diffOffset} will limit wild dino levels even though OverrideOfficialDifficulty=${overrideDiff}. Set DifficultyOffset=1.0 when using Override.`,
      fix:'Set DifficultyOffset=1.0 in Difficulty & XP', settingKey:'DifficultyOffset' });
  }

  const tamingSpeed = num('TamingSpeedMultiplier', 1);
  const maxTamed = num('MaxTamedDinos', 5500);
  if (tamingSpeed > 50 && maxTamed < 1000) {
    issues.push({ id:'taming-cap-low', severity:'error', title:'Taming Too Fast with Low Dino Cap', category:'Taming',
      detail:`TamingSpeedMultiplier=${tamingSpeed}× but MaxTamedDinos=${maxTamed}. Players will hit the cap instantly.`,
      fix:'Increase MaxTamedDinos in Taming & Dinos', settingKey:'MaxTamedDinos' });
  }

  // === WARNINGS ===
  if (!str('ServerPassword','') && !bool('ServerPVE',false)) {
    issues.push({ id:'no-server-pw', severity:'warning', title:'Server is Public (No Join Password)', category:'Security',
      detail:'Your server has no join password. Anyone can find and join it via the server browser.',
      fix:'Set a password if you want a private server in General → Join Password', settingKey:'ServerPassword' });
  }

  const autoSave = num('AutoSavePeriodMinutes', 15);
  if (autoSave > 60) {
    issues.push({ id:'autosave-long', severity:'warning', title:'Auto-Save Interval Very Long', category:'Server',
      detail:`AutoSavePeriodMinutes=${autoSave} means up to ${autoSave} minutes of progress can be lost on crash.`,
      fix:'Reduce to 15-30 minutes recommended', settingKey:'AutoSavePeriodMinutes' });
  }

  const babyMature = num('BabyMatureSpeedMultiplier', 1);
  const cuddle = num('BabyCuddleIntervalMultiplier', 1);
  if (babyMature > 50 && cuddle > 0.1) {
    issues.push({ id:'imprint-impossible', severity:'warning', title:'Babies May Mature Before Imprint Windows', category:'Breeding',
      detail:`BabyMatureSpeedMultiplier=${babyMature}× but CuddleIntervalMultiplier=${cuddle} — babies may grow up before imprint opportunities occur.`,
      fix:'Lower BabyCuddleIntervalMultiplier (e.g. 0.015) to match fast maturation', settingKey:'BabyCuddleIntervalMultiplier' });
  }

  const giga = str('bDisableDinoTaming', 'false');
  if (giga === 'true' && tamingSpeed > 1) {
    issues.push({ id:'taming-disabled-but-speed', severity:'warning', title:'Taming Disabled but Taming Speed Set', category:'Taming',
      detail:'bDisableDinoTaming=True but TamingSpeedMultiplier is set. The speed setting has no effect.',
      fix:'Either enable taming or reset taming speed to 1', settingKey:'bDisableDinoTaming' });
  }

  const pvp = bool('ServerPVE', false);
  const orp = bool('PreventOfflinePvP', false);
  if (!pvp && !orp && num('PreventOfflinePvPInterval', 900) > 0) {
    issues.push({ id:'no-orp', severity:'warning', title:'PvP Server Without Offline Protection', category:'PvP',
      detail:'Running a PvP server without ORP. Offline raids can hurt player retention.',
      fix:'Enable PreventOfflinePvP in PvP settings for better player experience', settingKey:'PreventOfflinePvP' });
  }

  const structureDmg = num('StructureDamageMultiplier', 1);
  if (structureDmg > 5) {
    issues.push({ id:'structure-dmg-high', severity:'warning', title:'Very High Structure Damage', category:'Structures',
      detail:`StructureDamageMultiplier=${structureDmg}× — structures will be extremely fragile.`,
      fix:'Default is 1.0, most servers use 1-3×', settingKey:'StructureDamageMultiplier' });
  }

  const kickIdle = num('KickIdlePlayersPeriod', 3600);
  if (kickIdle === 0) {
    issues.push({ id:'no-afk-kick', severity:'warning', title:'AFK Kick Disabled', category:'Server',
      detail:'KickIdlePlayersPeriod=0 means AFK players hold slots indefinitely.',
      fix:'Set to 1800-3600 seconds (30-60 min)', settingKey:'KickIdlePlayersPeriod' });
  }

  // === TIPS ===
  if (num('XPMultiplier', 1) === 1 && tamingSpeed === 1 && num('HarvestAmountMultiplier',1) === 1) {
    issues.push({ id:'all-vanilla', severity:'tip', title:'All Rates at Default (Vanilla)', category:'Rates',
      detail:'Your XP, Taming and Harvest rates are all at vanilla. Consider if this is intentional for an official-rates experience.',
      fix:'Apply a preset (⚡ Presets button) to quickly configure for your server type' });
  }

  if (!bool('bUseCorpseLocator', false)) {
    issues.push({ id:'no-corpse-locator', severity:'tip', title:'Corpse Locator Disabled', category:'Quality of Life',
      detail:'bUseCorpseLocator=False means players must find their own body after death with no green beacon.',
      fix:'Enable in Difficulty → Corpse Locator Beam for better QoL', settingKey:'bUseCorpseLocator' });
  }

  if (!bool('ShowFloatingDamageText', false)) {
    issues.push({ id:'no-dmg-numbers', severity:'tip', title:'Floating Damage Numbers Off', category:'Quality of Life',
      detail:'ShowFloatingDamageText=False. Many players prefer seeing damage numbers.',
      fix:'Enable in Game Mode → Floating Damage Numbers' });
  }

  const rconEnabled = bool('RCONEnabled', false);
  if (rconEnabled && !str('RCONPort','27020')) {
    issues.push({ id:'rcon-no-port', severity:'tip', title:'RCON Enabled Without Custom Port', category:'Server',
      detail:'RCON is enabled on the default port 27020. Consider using a custom port for security.',
      fix:'Change RCON Port in General settings', settingKey:'RCONPort' });
  }

  if (num('DinoCountMultiplier', 1) > 3) {
    issues.push({ id:'dino-count-high', severity:'tip', title:'Very High Dino Count', category:'Performance',
      detail:`DinoCountMultiplier=${num('DinoCountMultiplier',1)}× may cause server performance issues and lag.`,
      fix:'2-3× is usually the sweet spot for most servers' });
  }

  if (bool('AdminLogging', false)) {
    issues.push({ id:'admin-logging', severity:'tip', title:'Admin Logging Enabled', category:'Server',
      detail:'AdminLogging=True writes all admin commands to the tribe log. Players can see admin actions.',
      fix:'Disable if you want admin actions to be private' });
  }

  // === GOODS ===
  if (str('ServerAdminPassword','')) {
    issues.push({ id:'has-admin-pw', severity:'good', title:'Admin Password Set', category:'Security',
      detail:'Your server has an admin password configured.', fix:undefined });
  }

  if (bool('AlwaysAllowStructurePickup', false)) {
    issues.push({ id:'pickup-on', severity:'good', title:'Instant Structure Pickup Enabled', category:'Quality of Life',
      detail:'Players can pick up structures at any time — great QoL for building.', fix:undefined });
  }

  if (num('OverrideOfficialDifficulty', 5) >= 5 && diffOffset >= 1) {
    issues.push({ id:'max-diffs', severity:'good', title:'Max Difficulty Configured', category:'Difficulty',
      detail:`OverrideOfficialDifficulty=${overrideDiff} with DifficultyOffset=${diffOffset} — up to level ${Math.round(overrideDiff * 30)} wild dinos.` });
  }

  return issues;
}

export default function ConfigValidator({ theme, values, onNavigate, onClose }: Props) {
  const dark = theme === 'dark';
  const issues = useMemo(() => validate(values), [values]);
  const errors   = issues.filter(i => i.severity === 'error');
  const warnings = issues.filter(i => i.severity === 'warning');
  const tips     = issues.filter(i => i.severity === 'tip');
  const goods    = issues.filter(i => i.severity === 'good');
  const score    = Math.max(0, Math.min(100, 100 - errors.length * 25 - warnings.length * 10 + goods.length * 5));
  const scoreColor = score >= 80 ? '#10b981' : score >= 50 ? '#f59e0b' : '#ef4444';

  const card = dark ? 'bg-gray-900 border-white/[0.06]' : 'bg-white border-gray-200';
  const label = dark ? 'text-gray-600' : 'text-gray-400';

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="cat-banner bg-gradient-to-r from-indigo-700 to-violet-900 rounded-2xl p-5 border border-white/10 shadow-2xl flex items-center gap-4">
        <span className="text-4xl">🔍</span>
        <div className="flex-1">
          <h2 className="text-lg font-black text-white">Config Validator & Health Check</h2>
          <p className="text-xs text-white/60 mt-0.5">Analyzes your settings for conflicts, issues, security problems and optimization tips.</p>
        </div>
        <div className="text-center shrink-0">
          <div className="text-4xl font-black" style={{color:scoreColor}}>{score}</div>
          <div className="text-[10px] text-white/50 font-semibold">Config Score</div>
        </div>
        <button onClick={onClose} className="text-white/50 hover:text-white text-xl w-9 h-9 flex items-center justify-center rounded-xl">×</button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { sev:'error' as Severity,   count:errors.length,   label:'Errors',   sub:'Fix immediately' },
          { sev:'warning' as Severity, count:warnings.length, label:'Warnings', sub:'Review needed' },
          { sev:'tip' as Severity,     count:tips.length,     label:'Tips',     sub:'Optional improvements' },
          { sev:'good' as Severity,    count:goods.length,    label:'Passing',  sub:'Good settings' },
        ].map(({ sev, count, label: l, sub }) => {
          const c = COLORS[sev];
          return (
            <div key={sev} className={`${card} border rounded-2xl p-4 text-center`}>
              <div className="text-2xl mb-1">{ICONS[sev]}</div>
              <div className={`text-2xl font-black ${c.text}`}>{count}</div>
              <div className={`text-xs font-bold ${dark?'text-gray-300':'text-gray-700'}`}>{l}</div>
              <div className={`text-[10px] ${dark?'text-gray-600':'text-gray-400'}`}>{sub}</div>
            </div>
          );
        })}
      </div>

      {/* Score bar */}
      <div className={`${card} border rounded-2xl p-4`}>
        <div className="flex items-center justify-between mb-2">
          <span className={`text-xs font-bold ${label}`}>Overall Config Health</span>
          <span className="text-sm font-black" style={{color:scoreColor}}>{score}/100</span>
        </div>
        <div className={`h-3 rounded-full overflow-hidden ${dark?'bg-gray-800':'bg-gray-100'}`}>
          <div className="h-full rounded-full transition-all duration-1000" style={{ width:`${score}%`, background:`linear-gradient(90deg, ${scoreColor}, ${scoreColor}99)` }}/>
        </div>
        <div className={`text-[10px] mt-1.5 ${label}`}>
          {score >= 80 ? '🟢 Excellent configuration' : score >= 60 ? '🟡 Good with some concerns' : score >= 40 ? '🟠 Needs attention' : '🔴 Critical issues found'}
        </div>
      </div>

      {/* Issues list */}
      <div className="space-y-2">
        {(['error','warning','tip','good'] as Severity[]).map(sev => {
          const group = issues.filter(i => i.severity === sev);
          if (group.length === 0) return null;
          const c = COLORS[sev];
          return (
            <div key={sev} className="space-y-1.5">
              <div className={`flex items-center gap-2 px-2 ${label}`}>
                <span>{ICONS[sev]}</span>
                <span className={`text-[10px] font-black uppercase tracking-wider ${c.text}`}>
                  {sev === 'error' ? 'Errors' : sev === 'warning' ? 'Warnings' : sev === 'tip' ? 'Improvement Tips' : 'Passing Checks'} ({group.length})
                </span>
              </div>
              {group.map(issue => (
                <div key={issue.id} className={`${c.bg} border ${c.border} rounded-2xl p-4`}>
                  <div className="flex items-start gap-3">
                    <span className="text-lg shrink-0 mt-0.5">{ICONS[issue.severity]}</span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <span className={`font-black text-sm ${dark?'text-gray-100':'text-gray-900'}`}>{issue.title}</span>
                        <span className={`text-[9px] px-1.5 py-0.5 rounded-full border ${c.bg} ${c.border} ${c.text} font-bold`}>{issue.category}</span>
                      </div>
                      <p className={`text-xs leading-relaxed ${dark?'text-gray-400':'text-gray-600'}`}>{issue.detail}</p>
                      {issue.fix && (
                        <div className={`mt-2 flex items-center gap-2 text-xs ${dark?'text-gray-500':'text-gray-500'}`}>
                          <span className="font-bold">Fix:</span> {issue.fix}
                        </div>
                      )}
                    </div>
                    {issue.settingKey && (
                      <button onClick={() => onNavigate(issue.category.toLowerCase().replace(/\s+/g,'_'))}
                        className={`shrink-0 text-xs px-2.5 py-1.5 rounded-xl border font-semibold transition-all ${dark?'border-white/10 bg-white/5 hover:bg-white/10 text-gray-400':'border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-500'}`}>
                        Fix →
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
