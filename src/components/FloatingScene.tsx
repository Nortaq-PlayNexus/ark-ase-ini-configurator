import { useEffect, useRef, useState, memo } from 'react';
import { Theme } from '../App';

// ── Animated particle system ─────────────────────────────────────
interface Particle { id:number; x:number; y:number; vx:number; vy:number; size:number; color:string; opacity:number; life:number; maxLife:number; shape:'hex'|'diamond'|'ring'|'dot'|'cross'; rot:number; rotSpd:number; }

function randomParticle(id: number): Particle {
  const colors = ['#f97316','#3b82f6','#8b5cf6','#10b981','#06b6d4','#f59e0b','#ef4444'];
  return {
    id, x: Math.random()*100, y: Math.random()*100,
    vx: (Math.random()-.5)*.012, vy: (Math.random()-.5)*.008,
    size: 8+Math.random()*24, color: colors[~~(Math.random()*colors.length)],
    opacity: .04+Math.random()*.14, life: Math.random()*1000, maxLife: 800+Math.random()*400,
    shape: (['hex','diamond','ring','dot','cross'] as const)[~~(Math.random()*5)],
    rot: Math.random()*360, rotSpd: (Math.random()-.5)*.5,
  };
}

const ShapeSVG = memo(({ p, rot }: { p: Particle; rot: number }) => {
  const s = p.size;
  const fade = 1 - Math.abs(p.life/p.maxLife - .5)*2;
  const op = p.opacity * Math.max(0, fade);
  const cx = s/2, cy = s/2, r = s/2-1;
  const transform = `rotate(${rot}deg)`;

  if (p.shape === 'hex') {
    const pts = Array.from({length:6},(_,i)=>{const a=(i*60-30)*Math.PI/180;return `${cx+r*Math.cos(a)},${cy+r*Math.sin(a)}`;}).join(' ');
    return <svg width={s} height={s} style={{transform}}><polygon points={pts} fill={p.color} opacity={op}/></svg>;
  }
  if (p.shape === 'diamond')
    return <svg width={s} height={s} style={{transform}}><polygon points={`${cx},0 ${s},${cy} ${cx},${s} 0,${cy}`} fill={p.color} opacity={op}/></svg>;
  if (p.shape === 'ring')
    return <svg width={s} height={s} style={{transform}}><circle cx={cx} cy={cy} r={r} fill="none" stroke={p.color} strokeWidth={1.5} opacity={op}/></svg>;
  if (p.shape === 'cross')
    return <svg width={s} height={s} style={{transform}}>
      <line x1={cx} y1={0} x2={cx} y2={s} stroke={p.color} strokeWidth={1.5} opacity={op}/>
      <line x1={0} y1={cy} x2={s} y2={cy} stroke={p.color} strokeWidth={1.5} opacity={op}/>
    </svg>;
  return <svg width={s} height={s}><circle cx={cx} cy={cy} r={Math.max(2,r*.4)} fill={p.color} opacity={op}/></svg>;
});

// ── Stat Card ────────────────────────────────────────────────────
export function StatCard({ icon, value, label, sub, gradient, pulse, onClick }: {
  icon:string; value:string|number; label:string; sub?:string;
  gradient:string; pulse?:boolean; onClick?:()=>void;
}) {
  return (
    <button onClick={onClick}
      className={`relative group overflow-hidden rounded-2xl border border-white/10 p-4 text-left transition-all
        hover:scale-[1.03] hover:shadow-2xl active:scale-[.98] ${gradient}`}
      style={pulse?{boxShadow:'0 0 0 1px rgba(249,115,22,.3), 0 0 30px rgba(249,115,22,.15)'}:undefined}>
      {/* Shimmer */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
        <div className="w-full h-full animate-shimmer" />
      </div>
      {/* Dot grid */}
      <div className="absolute inset-0 dot-grid opacity-30" />
      {/* Content */}
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-2">
          <span className="text-xl drop-shadow">{icon}</span>
          {pulse && <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse shadow-lg shadow-orange-500/50" />}
        </div>
        <div className="text-2xl font-black text-white leading-none tabular-nums">
          {value}
        </div>
        <div className="text-xs font-bold text-white/80 mt-1">{label}</div>
        {sub && <div className="text-[10px] text-white/40 mt-0.5">{sub}</div>}
      </div>
    </button>
  );
}

// ── Main Scene ───────────────────────────────────────────────────
interface Props { theme:Theme; changedCount:number; totalSettings:number; guiCount:number; gameCount:number; onNavigate:(cat:string)=>void; }

export default function FloatingScene({ theme, changedCount, totalSettings, guiCount, gameCount, onNavigate }: Props) {
  const dark = theme === 'dark';
  const [particles, setParticles] = useState<Particle[]>(() => Array.from({length:20},(_,i)=>randomParticle(i)));
  const [pos, setPos] = useState<Array<{x:number;y:number;rot:number}>>(() => particles.map(p=>({x:p.x,y:p.y,rot:p.rot})));
  const rafRef = useRef<number>(0);
  const prevTs = useRef(0);
  const tickRef = useRef(0);

  useEffect(() => {
    const tick = (ts: number) => {
      const dt = Math.min(ts - prevTs.current, 50);
      prevTs.current = ts;
      tickRef.current++;

      setPos(prev => prev.map((p, i) => {
        const par = particles[i];
        let nx = p.x + par.vx*dt;
        let ny = p.y + par.vy*dt;
        if (nx < -5) nx = 105; if (nx > 105) nx = -5;
        if (ny < -5) ny = 105; if (ny > 105) ny = -5;
        return { x:nx, y:ny, rot: p.rot + par.rotSpd*dt*.04 };
      }));

      // Respawn dead particles
      if (tickRef.current % 60 === 0) {
        setParticles(prev => prev.map((p,i) => {
          const newLife = p.life + 16;
          return newLife > p.maxLife ? randomParticle(i) : { ...p, life: newLife };
        }));
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [particles]);

  return (
    <div className="relative rounded-2xl overflow-hidden mb-5 hex-pattern"
      style={{ minHeight: 220, background: dark ? 'linear-gradient(135deg, #0d1117 0%, #111827 50%, #0d1117 100%)' : 'linear-gradient(135deg, #1e293b 0%, #1a2332 100%)' }}>

      {/* Hero background */}
      <div className="absolute inset-0">
        <img src="/ui/hero-bg.png" alt="" className="w-full h-full object-cover opacity-20"
          onError={e=>{(e.target as HTMLImageElement).style.display='none';}} />
        <div className="absolute inset-0" style={{background:'linear-gradient(135deg, rgba(0,0,0,.85) 0%, rgba(0,0,0,.5) 50%, rgba(0,0,0,.8) 100%)'}}/>
      </div>

      {/* Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((p,i) => (
          <div key={p.id} className="absolute" style={{left:`${pos[i].x}%`,top:`${pos[i].y}%`,transform:'translate(-50%,-50%)'}}>
            <ShapeSVG p={p} rot={pos[i].rot} />
          </div>
        ))}
      </div>

      {/* Scanline */}
      <div className="absolute inset-0 pointer-events-none"
        style={{backgroundImage:'repeating-linear-gradient(0deg,rgba(255,255,255,.015) 0,rgba(255,255,255,.015) 1px,transparent 1px,transparent 4px)'}}/>

      {/* Edge glow */}
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-orange-500/50 to-transparent animate-pulse" />
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />

      {/* Content */}
      <div className="relative z-10 p-5">
        <div className="flex items-start gap-4 mb-5">
          {/* Logo + title */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="absolute inset-0 rounded-2xl bg-orange-500 blur-xl opacity-30 animate-pulse" />
              <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-500 to-red-700 flex items-center justify-center text-2xl shadow-xl">🦕</div>
            </div>
            <div>
              <h1 className="text-xl font-black text-white leading-none tracking-tight">ARK: Survival Evolved</h1>
              <p className="text-xs text-orange-400/80 font-semibold mt-0.5">Ultimate INI Configurator · Auto-saves locally</p>
            </div>
          </div>

          <div className="ml-auto flex items-end gap-3">
            {/* Floating mannequin */}
            <img src="/ui/mannequin.png" alt="" className="h-20 object-contain animate-float"
              style={{filter:'drop-shadow(0 0 12px rgba(139,92,246,.7))'}}
              onError={e=>{(e.target as HTMLImageElement).style.display='none';}}/>
            {/* Floating terminal */}
            <img src="/ui/terminal.png" alt="" className="h-20 object-contain animate-float2"
              style={{filter:'drop-shadow(0 0 16px rgba(59,130,246,.8))'}}
              onError={e=>{(e.target as HTMLImageElement).style.display='none';}}/>
          </div>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <StatCard icon="✏️" value={changedCount} label="Modified Settings" sub="vs vanilla defaults"
            gradient="bg-gradient-to-br from-orange-600/70 to-red-700/70 backdrop-blur-sm"
            pulse={changedCount > 0} onClick={()=>onNavigate('_changed')} />
          <StatCard icon="⚙️" value={totalSettings} label="Total Settings" sub="across all categories"
            gradient="bg-gradient-to-br from-blue-600/70 to-indigo-700/70 backdrop-blur-sm" />
          <StatCard icon="📄" value={guiCount} label="GUS.ini Settings" sub="GameUserSettings.ini"
            gradient="bg-gradient-to-br from-emerald-600/70 to-teal-700/70 backdrop-blur-sm" />
          <StatCard icon="📄" value={gameCount} label="Game.ini Settings" sub="ShooterGameMode"
            gradient="bg-gradient-to-br from-violet-600/70 to-purple-700/70 backdrop-blur-sm" />
        </div>
      </div>
    </div>
  );
}
