import { useState, useEffect, useRef, useMemo } from 'react';
import { ValuesMap } from '../data/settingsData';
import { Theme } from '../App';

interface Props { theme: Theme; values: ValuesMap; onClose: () => void; onNavigate: (cat: string) => void; }

interface AnalysisItem { label: string; value: string; status: 'good'|'warn'|'bad'|'info'; detail: string; settingKey?: string; }

const STATUS_STYLE = {
  good: { icon:'✅', color:'text-emerald-400', bg:'bg-emerald-500/10 border-emerald-500/20' },
  warn: { icon:'⚠️', color:'text-yellow-400',  bg:'bg-yellow-500/10 border-yellow-500/20' },
  bad:  { icon:'🔴', color:'text-red-400',      bg:'bg-red-500/10 border-red-500/20' },
  info: { icon:'ℹ️', color:'text-blue-400',     bg:'bg-blue-500/10 border-blue-500/20' },
};

function useSimulatedMetrics() {
  const [metrics, setMetrics] = useState({ cpu: 42, ram: 58, players: 0, dinos: 0, uptime: 0, tps: 20.0, structures: 0 });
  const raf = useRef<number>(0);
  const start = useRef(Date.now());
  useEffect(() => {
    const tick = () => {
      const elapsed = (Date.now() - start.current) / 1000;
      setMetrics({
        cpu: Math.min(95, Math.max(10, 42 + Math.sin(elapsed * 0.3) * 15 + Math.random() * 5)),
        ram: Math.min(90, Math.max(30, 58 + Math.sin(elapsed * 0.2) * 12 + Math.random() * 3)),
        players: Math.floor(Math.max(0, 8 + Math.sin(elapsed * 0.1) * 4)),
        dinos: Math.floor(Math.max(0, 1240 + Math.sin(elapsed * 0.15) * 80)),
        uptime: elapsed,
        tps: Math.min(20, Math.max(15, 20 - Math.abs(Math.sin(elapsed * 0.4)) * 3)),
        structures: Math.floor(Math.max(0, 4820 + Math.sin(elapsed * 0.08) * 200)),
      });
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, []);
  return metrics;
}

function fmtUptime(s: number) {
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = Math.floor(s % 60);
  return `${h}h ${m}m ${sec}s`;
}

function MiniChart({ data, color, h = 40 }: { data: number[]; color: string; h?: number }) {
  if (data.length < 2) return null;
  const max = Math.max(...data, 1);
  const w = 120;
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * w},${h - (v / max) * h}`).join(' ');
  return (
    <svg width={w} height={h} className="overflow-visible">
      <defs>
        <linearGradient id={`grad-${color.replace('#','')}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3"/>
          <stop offset="100%" stopColor={color} stopOpacity="0"/>
        </linearGradient>
      </defs>
      <polyline points={`0,${h} ${pts} ${w},${h}`} fill={`url(#grad-${color.replace('#','')})`} stroke="none"/>
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round"/>
    </svg>
  );
}

export default function ServerMonitor({ theme, values, onClose, onNavigate }: Props) {
  const dark = theme === 'dark';
  const metrics = useSimulatedMetrics();
  const [history, setHistory] = useState<{cpu:number[];ram:number[];tps:number[];players:number[]}>({ cpu:[], ram:[], tps:[], players:[] });
  
  useEffect(() => {
    setHistory(prev => ({
      cpu:     [...prev.cpu.slice(-60), metrics.cpu],
      ram:     [...prev.ram.slice(-60), metrics.ram],
      tps:     [...prev.tps.slice(-60), metrics.tps],
      players: [...prev.players.slice(-60), metrics.players],
    }));
  }, [Math.floor(metrics.uptime)]);

  const analysis = useMemo((): AnalysisItem[] => {
    const items: AnalysisItem[] = [];
    const n = (k: string, d: number) => Number(values[k] ?? d);
    const b = (k: string, d: boolean) => Boolean(values[k] ?? d);

    const maxTamed = n('MaxTamedDinos', 5500);
    const dinoCount = n('DinoCountMultiplier', 1);
    const autoSave = n('AutoSavePeriodMinutes', 15);
    const adminPw = String(values.ServerAdminPassword || '');

    items.push({ label:'Admin Password', value: adminPw ? '✓ Set' : '⚠ Missing', status: adminPw ? 'good' : 'bad', detail: adminPw ? 'Server admin password is configured.' : 'Set ServerAdminPassword to prevent unauthorized admin access!', settingKey:'server' });
    items.push({ label:'Max Tamed Dinos', value: maxTamed.toLocaleString(), status: maxTamed > 8000 ? 'warn' : maxTamed > 3000 ? 'info' : 'good', detail: maxTamed > 8000 ? 'Very high — expect significant CPU overhead from AI updates.' : 'Within reasonable limits.', settingKey:'taming' });
    items.push({ label:'Dino Count Multiplier', value: `${dinoCount}×`, status: dinoCount > 2.5 ? 'warn' : dinoCount > 1.5 ? 'info' : 'good', detail: dinoCount > 2.5 ? 'High spawn count increases server load substantially.' : 'Acceptable dino count.', settingKey:'taming' });
    items.push({ label:'Auto-Save Interval', value: `${autoSave}m`, status: autoSave > 45 ? 'warn' : autoSave < 10 ? 'warn' : 'good', detail: autoSave > 45 ? 'Too infrequent — crash could lose significant player progress.' : autoSave < 10 ? 'Very frequent — may cause lag spikes during saves.' : 'Good save interval.', settingKey:'gamemode' });
    items.push({ label:'PvP Mode', value: b('ServerPVE', false) ? 'PvE' : 'PvP', status:'info', detail:'Current game mode configuration.' });
    items.push({ label:'RCON Status', value: b('RCONEnabled', false) ? 'Enabled' : 'Disabled', status: b('RCONEnabled', false) ? 'good' : 'info', detail: 'Remote console for external server management.', settingKey:'server' });
    items.push({ label:'Difficulty Level', value: `${n('OverrideOfficialDifficulty', 5)} (Lvl ${n('OverrideOfficialDifficulty', 5) * 30} max)`, status:'info', detail:`Wild dinos up to level ${Math.round(n('OverrideOfficialDifficulty', 5) * 30)}.`, settingKey:'difficulty' });
    items.push({ label:'Taming Speed', value: `${n('TamingSpeedMultiplier', 1)}×`, status: n('TamingSpeedMultiplier', 1) > 20 ? 'warn' : 'good', detail: n('TamingSpeedMultiplier', 1) > 20 ? 'Extremely fast taming may trivialize the game.' : 'Configured taming rate.', settingKey:'taming' });

    return items;
  }, [values]);

  const gaugeColor = (v: number) => v > 80 ? '#ef4444' : v > 60 ? '#f59e0b' : '#22c55e';

  const card = dark ? 'bg-gray-900 border-white/[0.06]' : 'bg-white border-gray-200';
  const lbl = dark ? 'text-gray-600' : 'text-gray-400';

  function Gauge({ value, label, unit = '%' }: { value: number; label: string; unit?: string }) {
    const color = gaugeColor(value);
    const r = 30, cx = 38, cy = 38;
    const circ = 2 * Math.PI * r;
    const filled = circ * 0.75 * (value / 100);
    return (
      <div className="flex flex-col items-center gap-1">
        <svg width={76} height={60} style={{ transform: 'rotate(-135deg)' }}>
          <circle cx={cx} cy={cy} r={r} fill="none" stroke={dark?'#1f2937':'#f3f4f6'} strokeWidth={5} strokeDasharray={`${circ*0.75} ${circ*0.25}`} strokeLinecap="round"/>
          <circle cx={cx} cy={cy} r={r} fill="none" stroke={color} strokeWidth={5} strokeDasharray={`${filled} ${circ}`} strokeLinecap="round" style={{filter:`drop-shadow(0 0 4px ${color}90)`,transition:'stroke-dasharray .5s ease'}}/>
        </svg>
        <div className="text-sm font-black" style={{color,marginTop:-10}}>{value.toFixed(1)}{unit}</div>
        <div className={`text-[10px] font-semibold ${lbl}`}>{label}</div>
      </div>
    );
  }

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="cat-banner bg-gradient-to-r from-emerald-700 to-teal-900 rounded-2xl p-5 border border-white/10 shadow-2xl flex items-center gap-4">
        <span className="text-4xl animate-breathe">📡</span>
        <div className="flex-1">
          <h2 className="text-lg font-black text-white">Server Monitor & Analysis</h2>
          <p className="text-xs text-white/60 mt-0.5">Live metrics simulation + real-time config analysis. Connect real RCON for live data.</p>
        </div>
        <div className="hidden md:flex items-center gap-3 bg-black/25 rounded-xl px-4 py-2">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"/>
          <span className="text-white/70 text-xs font-semibold">Uptime: {fmtUptime(metrics.uptime)}</span>
        </div>
        <button onClick={onClose} className="text-white/50 hover:text-white text-xl w-9 h-9 flex items-center justify-center rounded-xl">×</button>
      </div>

      {/* Live metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { val: metrics.cpu,     label:'CPU Load',       unit:'%',   hist:history.cpu,     color:'#f97316' },
          { val: metrics.ram,     label:'RAM Usage',      unit:'%',   hist:history.ram,     color:'#8b5cf6' },
          { val: metrics.tps,     label:'TPS',            unit:'',    hist:history.tps,     color:'#22c55e' },
          { val: metrics.players, label:'Players Online', unit:'',    hist:history.players, color:'#06b6d4' },
        ].map(m => (
          <div key={m.label} className={`${card} border rounded-2xl p-4`}>
            <div className="flex items-start justify-between mb-2">
              <div>
                <div className="text-2xl font-black tabular-nums" style={{color:m.color}}>{m.val.toFixed(m.label==='TPS'?1:0)}{m.unit}</div>
                <div className={`text-[10px] font-semibold ${lbl}`}>{m.label}</div>
              </div>
              <MiniChart data={m.hist} color={m.color} h={36}/>
            </div>
          </div>
        ))}
      </div>

      {/* Detailed gauges */}
      <div className={`${card} border rounded-2xl p-5`}>
        <div className={`text-[10px] font-black uppercase tracking-widest mb-4 ${lbl}`}>⚡ System Gauges</div>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
          <Gauge value={metrics.cpu} label="CPU"/>
          <Gauge value={metrics.ram} label="RAM"/>
          <Gauge value={(metrics.tps/20)*100} label="TPS Health"/>
          <Gauge value={Math.min(100,(metrics.dinos/5500)*100)} label="Dino Cap"/>
          <Gauge value={Math.min(100,(metrics.structures/10500)*100)} label="Struct Cap"/>
          <Gauge value={Math.min(100,(metrics.players/70)*100)} label="Player Cap"/>
        </div>
        <div className={`mt-4 grid grid-cols-3 gap-3 text-xs ${lbl}`}>
          <div>Tamed Dinos: <span className={dark?'text-gray-300':'text-gray-700'} style={{fontWeight:'bold'}}>{metrics.dinos.toLocaleString()}</span></div>
          <div>Structures: <span className={dark?'text-gray-300':'text-gray-700'} style={{fontWeight:'bold'}}>{metrics.structures.toLocaleString()}</span></div>
          <div>TPS: <span style={{fontWeight:'bold',color:metrics.tps<18?'#ef4444':'#22c55e'}}>{metrics.tps.toFixed(2)}/20</span></div>
        </div>
      </div>

      {/* Config analysis */}
      <div className={`${card} border rounded-2xl overflow-hidden`}>
        <div className={`px-4 py-3 border-b ${dark?'border-white/[0.05] bg-white/[0.02]':'border-gray-100 bg-gray-50'}`}>
          <div className="text-sm font-black">🔍 Config Analysis</div>
          <div className={`text-[10px] ${lbl}`}>Based on your current INI settings</div>
        </div>
        <div className="divide-y divide-white/[0.03]">
          {analysis.map((item, i) => {
            const s = STATUS_STYLE[item.status];
            return (
              <div key={i} className={`flex items-center gap-4 px-4 py-3 group transition-colors ${dark?'hover:bg-white/[0.02]':'hover:bg-gray-50'}`}>
                <span className="text-lg shrink-0">{s.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className={`text-xs font-semibold ${dark?'text-gray-200':'text-gray-800'}`}>{item.label}</div>
                  <div className={`text-[10px] ${lbl}`}>{item.detail}</div>
                </div>
                <span className={`text-xs font-black px-2.5 py-1 rounded-xl border ${s.bg} ${s.color} shrink-0`}>{item.value}</span>
                {item.settingKey && (
                  <button onClick={() => onNavigate(item.settingKey!)}
                    className={`text-[10px] px-2.5 py-1 rounded-xl border font-semibold opacity-0 group-hover:opacity-100 transition-all shrink-0
                      ${dark?'border-white/10 bg-white/5 text-gray-400 hover:text-orange-400':'border-gray-200 bg-gray-50 text-gray-400 hover:text-orange-600'}`}>
                    Fix →
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className={`p-4 rounded-2xl border text-xs ${dark?'bg-blue-500/10 border-blue-500/20 text-blue-400':'bg-blue-50 border-blue-200 text-blue-600'}`}>
        ℹ️ Metrics shown are simulated for demonstration. For live server data, connect via RCON using the Server Startup Script tool to enable remote monitoring.
      </div>
    </div>
  );
}
