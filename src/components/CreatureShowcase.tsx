import { useState, useEffect, useRef } from 'react';
import { Theme } from '../App';

interface Stat { label:string; key:string; color:string; icon:string; }
interface Creature {
  id:string; name:string; img:string; emoji:string;
  type:'Carnivore'|'Herbivore'|'Omnivore'|'Magical';
  category:string; gradient:string; accentColor:string;
  stats: Record<string,number>;
  description:string; tameFood:string; tameMethod:string;
  relatedCategory:string; relatedKey:string; relatedLabel:string;
  funFact:string; tameDifficulty:1|2|3|4|5;
}

const STATS: Stat[] = [
  {label:'Health',  key:'hp',    color:'bg-red-500',    icon:'❤️'},
  {label:'Stamina', key:'stam',  color:'bg-yellow-500', icon:'⚡'},
  {label:'Weight',  key:'wt',    color:'bg-blue-500',   icon:'⚖️'},
  {label:'Melee',   key:'mel',   color:'bg-orange-500', icon:'⚔️'},
  {label:'Speed',   key:'spd',   color:'bg-green-500',  icon:'💨'},
];

const CREATURES: Creature[] = [
  { id:'rex', name:'Rex', img:'/creatures/rex.png', emoji:'🦖', type:'Carnivore', category:'Apex Predator',
    gradient:'from-red-700 to-orange-900', accentColor:'#ef4444',
    stats:{hp:100,stam:55,wt:70,mel:100,spd:45},
    description:'The undisputed apex predator of The Island. Massive health pool and terrifying bite force. A tamed Rex is the ultimate end-game mount for boss fights.',
    tameFood:'Raw Prime Meat / Exceptional Kibble', tameMethod:'Knockout (Tranq Arrows/Darts)',
    relatedCategory:'taming', relatedKey:'TamingSpeedMultiplier', relatedLabel:'Taming Speed',
    funFact:'A Rex roar will temporarily paralyze smaller creatures and players nearby.',
    tameDifficulty:4 },
  { id:'raptor', name:'Raptor', img:'/creatures/raptor.png', emoji:'🦕', type:'Carnivore', category:'Pack Hunter',
    gradient:'from-blue-700 to-cyan-900', accentColor:'#3b82f6',
    stats:{hp:40,stam:85,wt:50,mel:70,spd:100},
    description:'Swift and deadly pack hunter. One of the best early-game mounts. Can pounce on players, pinning them to the ground.',
    tameFood:'Raw Meat / Simple Kibble', tameMethod:'Knockout (Slingshot/Tranq)',
    relatedCategory:'taming', relatedKey:'TamingSpeedMultiplier', relatedLabel:'Taming Speed',
    funFact:'Raptors get a pack bonus when 3+ are together, boosting damage significantly.',
    tameDifficulty:1 },
  { id:'trike', name:'Trike', img:'/creatures/trike.png', emoji:'🦏', type:'Herbivore', category:'Berry Harvester',
    gradient:'from-emerald-700 to-teal-900', accentColor:'#10b981',
    stats:{hp:80,stam:50,wt:90,mel:60,spd:40},
    description:'Powerful defensive mount and the best early berry harvester. Its charging attack can disable an enemy dino\'s stamina with its horns.',
    tameFood:'Mejoberry / Crops', tameMethod:'Knockout (Tranq)',
    relatedCategory:'harvesting', relatedKey:'HarvestAmountMultiplier', relatedLabel:'Harvest Amount',
    funFact:'Trikes were the first dinos many players ever tamed — a rite of passage on The Island.',
    tameDifficulty:1 },
  { id:'argy', name:'Argentavis', img:'/creatures/argy.png', emoji:'🦅', type:'Carnivore', category:'Flyer / Carrier',
    gradient:'from-purple-700 to-violet-900', accentColor:'#8b5cf6',
    stats:{hp:60,stam:65,wt:100,mel:55,spd:72},
    description:'The mid-game workhorse flyer. Exceptional carry weight and can act as a flying smithy with its saddle. The backbone of any long-distance base supply run.',
    tameFood:'Raw Prime Meat / Argentavis Kibble', tameMethod:'Knockout (Tranq)',
    relatedCategory:'taming', relatedKey:'bAllowFlyerSpeedLeveling', relatedLabel:'Flyer Speed Leveling',
    funFact:'Argentavis can carry most medium-sized dinos with its claws, making it a taming utility tool.',
    tameDifficulty:2 },
  { id:'ankylo', name:'Ankylosaurus', img:'/creatures/ankylo.png', emoji:'🔨', type:'Herbivore', category:'Resource Gatherer',
    gradient:'from-stone-600 to-gray-800', accentColor:'#78716c',
    stats:{hp:75,stam:45,wt:95,mel:65,spd:30},
    description:'The most efficient metal and crystal harvester in ARK. Its heavily armored shell provides massive damage reduction from behind. A must-have for any base economy.',
    tameFood:'Vegetables / Ankylo Kibble', tameMethod:'Knockout (Tranq)',
    relatedCategory:'harvesting', relatedKey:'HarvestAmountMultiplier', relatedLabel:'Harvest Amount',
    funFact:'Ankylo harvests oil from oil rocks and obsidian, making it the only dino for late-game crafting.',
    tameDifficulty:2 },
  { id:'wyvern', name:'Wyvern', img:'/creatures/wyvern.png', emoji:'🐉', type:'Magical', category:'Apex Flyer',
    gradient:'from-red-800 to-rose-950', accentColor:'#f43f5e',
    stats:{hp:85,stam:60,wt:80,mel:90,spd:95},
    description:'Cannot be knock-out tamed — must steal an egg from a nest and raise the baby. Breathes fire, lightning or poison. The most powerful flyer in the base game.',
    tameFood:'Wyvern Milk (for babies only)', tameMethod:'Egg Steal + Baby Raise',
    relatedCategory:'breeding', relatedKey:'EggHatchSpeedMultiplier', relatedLabel:'Egg Hatch Speed',
    funFact:'A Wyvern\'s breath attack ignores most armor and deals % max health damage on hit.',
    tameDifficulty:5 },
];

const DIFFICULTY_COLORS = ['','text-emerald-400','text-yellow-400','text-orange-400','text-red-400','text-red-600'];
const DIFFICULTY_LABELS = ['','Easy','Medium','Hard','Very Hard','Extreme'];

export default function CreatureShowcase({ theme, onNavigate }: { theme:Theme; onNavigate:(cat:string)=>void; }) {
  const dark = theme === 'dark';
  const [selected, setSelected] = useState<Creature>(CREATURES[0]);
  const [animOut, setAnimOut] = useState(false);
  const [bobY, setBobY] = useState(0);
  const [bobRot, setBobRot] = useState(0);
  const [showTerminal, setShowTerminal] = useState(false);
  const rafRef = useRef<number>(0);
  const startRef = useRef<number>(0);

  // Floating animation
  useEffect(() => {
    const anim = (ts: number) => {
      if (!startRef.current) startRef.current = ts;
      const t = (ts - startRef.current) / 1000;
      setBobY(Math.sin(t * 1.8) * 9);
      setBobRot(Math.sin(t * .7) * 2.5);
      rafRef.current = requestAnimationFrame(anim);
    };
    rafRef.current = requestAnimationFrame(anim);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  const selectCreature = (c: Creature) => {
    if (c.id === selected.id) return;
    setAnimOut(true);
    setTimeout(() => { setSelected(c); setAnimOut(false); }, 200);
  };

  const card = dark ? 'bg-gray-950 border-white/[0.07]' : 'bg-white border-gray-200';

  return (
    <div className={`rounded-2xl border overflow-hidden mb-5 ${card}`}>

      {/* ── Hero Banner ── */}
      <div className={`relative overflow-hidden bg-gradient-to-r ${selected.gradient}`} style={{minHeight:200}}>
        {/* Pattern overlay */}
        <div className="absolute inset-0 hex-pattern opacity-20" />
        <div className="absolute inset-0 dot-grid opacity-10" />
        {/* Glow blob */}
        <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full blur-3xl opacity-20"
          style={{background: selected.accentColor}} />

        <div className="relative z-10 p-5 flex gap-5 items-start">
          {/* Creature image */}
          <div className="relative shrink-0 flex flex-col items-center">
            <div className="relative" style={{ transform: `translateY(${bobY}px) rotate(${bobRot}deg)` }}>
              {/* Glow */}
              <div className="absolute inset-0 rounded-full blur-2xl scale-75 opacity-50"
                style={{background: selected.accentColor}} />
              <img src={selected.img} alt={selected.name}
                className={`relative z-10 w-40 h-32 object-contain drop-shadow-2xl transition-all duration-200
                  ${animOut ? 'opacity-0 scale-90 translate-y-4' : 'opacity-100 scale-100 translate-y-0'}`}
                onError={e => {
                  const el = e.target as HTMLImageElement;
                  el.style.display='none';
                  const fb = el.nextSibling as HTMLElement;
                  if(fb) fb.style.display='flex';
                }}
              />
              <div className={`hidden items-center justify-center text-8xl w-40 h-32 transition-all duration-200 ${animOut?'opacity-0':'opacity-100'}`}>{selected.emoji}</div>
            </div>
            {/* Shadow */}
            <div className="w-28 h-2 rounded-full bg-black/30 blur-md mt-1"
              style={{transform:`scaleX(${0.8+bobY*0.005})`,opacity:0.4-Math.abs(bobY)*0.01}}/>
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start gap-2 flex-wrap mb-2">
              <h2 className="text-3xl font-black text-white">{selected.name}</h2>
              <span className="px-2.5 py-1 bg-black/30 backdrop-blur rounded-full text-xs text-white/80 font-bold">{selected.category}</span>
              <span className={`px-2.5 py-1 rounded-full text-xs font-bold backdrop-blur
                ${selected.type==='Carnivore'?'bg-red-500/30 text-red-200':selected.type==='Herbivore'?'bg-emerald-500/30 text-emerald-200':selected.type==='Magical'?'bg-purple-500/30 text-purple-200':'bg-yellow-500/30 text-yellow-200'}`}>
                {selected.type}
              </span>
              <span className={`px-2.5 py-1 bg-black/20 rounded-full text-xs font-bold ${DIFFICULTY_COLORS[selected.tameDifficulty]}`}>
                {'●'.repeat(selected.tameDifficulty)}{'○'.repeat(5-selected.tameDifficulty)} {DIFFICULTY_LABELS[selected.tameDifficulty]}
              </span>
            </div>

            <p className={`text-sm text-white/75 mb-3 leading-relaxed max-w-lg transition-opacity ${animOut?'opacity-0':'opacity-100'}`}>
              {selected.description}
            </p>

            <div className="flex flex-wrap gap-2 text-xs">
              <div className="flex items-center gap-1.5 bg-black/25 backdrop-blur rounded-xl px-3 py-1.5">
                <span>🍖</span><span className="text-white/60">Food:</span><strong className="text-white">{selected.tameFood}</strong>
              </div>
              <div className="flex items-center gap-1.5 bg-black/25 backdrop-blur rounded-xl px-3 py-1.5">
                <span>🎯</span><span className="text-white/60">Method:</span><strong className="text-white">{selected.tameMethod}</strong>
              </div>
              <button onClick={()=>onNavigate(selected.relatedCategory)}
                className="flex items-center gap-1.5 bg-white/15 hover:bg-white/25 backdrop-blur rounded-xl px-3 py-1.5 font-bold text-white transition-colors border border-white/20">
                ⚙️ {selected.relatedLabel} →
              </button>
            </div>

            <div className="mt-2.5 text-[11px] text-white/40 bg-black/15 rounded-xl px-3 py-1.5 backdrop-blur inline-block">
              💡 {selected.funFact}
            </div>
          </div>

          {/* Stat bars */}
          <div className="hidden lg:flex flex-col gap-2 shrink-0 w-36">
            {STATS.map(stat => (
              <div key={stat.key} className="flex items-center gap-2">
                <span className="text-[10px] text-white/50 w-12 text-right font-mono">{stat.label}</span>
                <div className="flex-1 h-2 rounded-full bg-black/30 overflow-hidden">
                  <div className={`h-full rounded-full bar-fill ${stat.color}`}
                    style={{width:`${selected.stats[stat.key]}%`,boxShadow:`0 0 6px ${selected.accentColor}`}} />
                </div>
                <span className="text-[10px] text-white/70 font-mono w-6">{selected.stats[stat.key]}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Terminal toggle */}
        <button onClick={()=>setShowTerminal(v=>!v)}
          className="absolute top-3 right-3 flex items-center gap-1.5 bg-black/30 hover:bg-black/50 backdrop-blur text-white text-xs px-3 py-1.5 rounded-xl font-semibold transition-colors border border-white/15">
          {showTerminal ? '✕ Close' : '📟 Obelisk Info'}
        </button>
      </div>

      {/* ── Terminal Panel ── */}
      {showTerminal && (
        <div className={`border-b flex gap-5 items-center p-4 ${dark?'border-white/[0.06] bg-blue-950/20':'border-gray-100 bg-blue-50'}`}>
          <img src="/ui/terminal.png" alt="" className="w-20 h-20 object-contain shrink-0"
            style={{filter:'drop-shadow(0 0 16px rgba(59,130,246,.8))',animation:'float 3s ease-in-out infinite'}}
            onError={e=>{(e.target as HTMLImageElement).style.display='none';}} />
          <div className="flex-1">
            <div className={`font-black text-sm mb-1 ${dark?'text-blue-400':'text-blue-700'}`}>📡 OBELISK TERMINAL — Transfer Restrictions</div>
            <div className={`text-xs space-y-0.5 mono ${dark?'text-gray-400':'text-gray-600'}`}>
              <div>STATUS: <span className="text-emerald-400 font-bold">ONLINE</span> · CLUSTER: <span className="text-yellow-400 font-bold">ACTIVE</span></div>
              <div className={dark?'text-gray-600':'text-gray-400'}>NoTributeDownloads · PreventDownload/Upload Survivors/Items/Dinos</div>
            </div>
            <button onClick={()=>onNavigate('transfers')}
              className="mt-2 text-xs bg-blue-600 hover:bg-blue-500 text-white px-3 py-1.5 rounded-xl font-bold transition-colors">
              ⚙️ Configure Transfer Settings →
            </button>
          </div>
          <img src="/ui/mannequin.png" alt="" className="w-14 h-20 object-contain shrink-0"
            style={{filter:'drop-shadow(0 0 10px rgba(139,92,246,.7))',animation:'float2 3.5s ease-in-out infinite'}}
            onError={e=>{(e.target as HTMLImageElement).style.display='none';}} />
        </div>
      )}

      {/* Browse all */}
      <div className={`flex items-center justify-between px-4 py-2.5 border-t ${dark?'border-white/[0.06]':'border-gray-100'}`}>
        <span className={`text-[11px] font-semibold ${dark?'text-gray-600':'text-gray-400'}`}>Featured · {CREATURES.length} shown</span>
        <button onClick={()=>onNavigate('creatures')}
          className={`text-xs font-bold px-3 py-1.5 rounded-xl border transition-all ${dark?'border-orange-500/30 text-orange-400 hover:bg-orange-500/10':'border-orange-200 text-orange-600 hover:bg-orange-50'}`}>
          🦕 Browse All 120+ Creatures →
        </button>
      </div>

      {/* ── Selector ── */}
      <div className={`flex gap-2 p-3 overflow-x-auto ${dark?'bg-gray-950':'bg-gray-50'}`}>
        {CREATURES.map(c => (
          <button key={c.id} onClick={()=>selectCreature(c)}
            className={`shrink-0 flex flex-col items-center gap-1.5 p-2.5 rounded-2xl border transition-all w-[82px]
              ${selected.id===c.id
                ?`bg-gradient-to-b ${c.gradient} border-white/20 shadow-xl scale-105`
                :(dark?'border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/[0.1]':'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50')}`}>
            <img src={c.img} alt={c.name} className="w-14 h-10 object-contain"
              onError={e=>{(e.target as HTMLImageElement).outerHTML=`<span class="text-3xl">${c.emoji}</span>`;}} />
            <span className={`text-[10px] font-black truncate w-full text-center leading-tight
              ${selected.id===c.id?'text-white':(dark?'text-gray-500':'text-gray-500')}`}>{c.name}</span>
            <span className={`text-[8px] font-bold ${DIFFICULTY_COLORS[c.tameDifficulty]} opacity-80`}>
              {'●'.repeat(c.tameDifficulty)}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
