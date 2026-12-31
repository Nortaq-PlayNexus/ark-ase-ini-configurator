import { useState } from 'react';
import { Theme } from '../App';

interface Props { theme: Theme; onClose: () => void; }

interface KibbleTier {
  tier: string; color: string; gradient: string;
  kibbleName: string; eggFrom: string[]; creatures: string[];
  recipe: { name: string; qty: number; emoji: string }[];
  notes: string;
}

const KIBBLE_TIERS: KibbleTier[] = [
  { tier:'Basic', color:'#f97316', gradient:'from-orange-600 to-amber-700',
    kibbleName:'Basic Kibble',
    eggFrom:['Dilo','Dodo','Featherlight','Ichthyornis','Kairuku','Mesopithecus','Parasaur','Vulture'],
    creatures:['Carbonemys','Dilophosaur','Dodo','Kairuku','Mesopithecus','Parasaur','Phiomia','Raptor (alt)'],
    recipe:[{name:'Extra Small Egg',qty:1,emoji:'🥚'},{name:'Cooked Meat',qty:1,emoji:'🥩'},{name:'Rockarrot',qty:1,emoji:'🥕'},{name:'Mejoberry',qty:2,emoji:'🫐'},{name:'Fiber',qty:5,emoji:'🌿'},{name:'Water',qty:1,emoji:'💧'}],
    notes:'Most basic tames prefer this. Very easy to farm from Dodo eggs.' },
  { tier:'Simple', color:'#22c55e', gradient:'from-green-600 to-emerald-700',
    kibbleName:'Simple Kibble',
    eggFrom:['Compy','Dimorph','Featherlight (SE)','Lystro','Moschops','Oviraptor','Pteranodon','Trike'],
    creatures:['Beelzebufo','Chalicotherium','Dimorph','Gallimimus','Iguanodon','Morellatops','Moschops','Oviraptor','Pteranodon'],
    recipe:[{name:'Small Egg',qty:1,emoji:'🥚'},{name:'Cooked Meat',qty:1,emoji:'🥩'},{name:'Mejoberry',qty:2,emoji:'🫐'},{name:'Rockarrot',qty:2,emoji:'🥕'},{name:'Fiber',qty:5,emoji:'🌿'},{name:'Water',qty:1,emoji:'💧'}],
    notes:'Good mid-tier option. Pteranodon eggs are easiest to farm.' },
  { tier:'Regular', color:'#3b82f6', gradient:'from-blue-600 to-indigo-700',
    kibbleName:'Regular Kibble',
    eggFrom:['Angler','Baryonyx','Carno','Dunkleosteus','Ichthyosaurus','Pachyrhinosaurus','Pelagornis','Pulmonoscorpius','Sarco','Stego'],
    creatures:['Ankylosaurus','Baryonyx','Carno','Mammoth','Pachyrhinosaurus','Raptor','Sabertooth','Sarco','Stegosaurus','Therizino (alt)'],
    recipe:[{name:'Medium Egg',qty:1,emoji:'🥚'},{name:'Cooked Meat',qty:1,emoji:'🥩'},{name:'Savoroot',qty:1,emoji:'🌿'},{name:'Longrass',qty:1,emoji:'🌾'},{name:'Mejoberry',qty:2,emoji:'🫐'},{name:'Fiber',qty:5,emoji:'🌿'},{name:'Water',qty:1,emoji:'💧'}],
    notes:'Very versatile tier. Useful for cave-running mounts.' },
  { tier:'Superior', color:'#8b5cf6', gradient:'from-violet-600 to-purple-700',
    kibbleName:'Superior Kibble',
    eggFrom:['Allosaurus','Brontosaurus','Carbonemys','Dimetrodon','Diplodocus','Kaprosuchus','Pachyrhinosaurus','Paracer'],
    creatures:['Allosaurus','Araneo','Argentavis','Diplodocus','Megalania','Paraceratherium','Thorny Dragon'],
    recipe:[{name:'Large Egg',qty:1,emoji:'🥚'},{name:'Cooked Meat Jerky',qty:1,emoji:'🥩'},{name:'Citronal',qty:1,emoji:'🍋'},{name:'Savoroot',qty:1,emoji:'🌿'},{name:'Mejoberry',qty:2,emoji:'🫐'},{name:'Fiber',qty:5,emoji:'🌿'},{name:'Water',qty:1,emoji:'💧'}],
    notes:'Argentavis eggs are the most accessible "Large" eggs for this tier.' },
  { tier:'Exceptional', color:'#f59e0b', gradient:'from-amber-600 to-yellow-700',
    kibbleName:'Exceptional Kibble',
    eggFrom:['Argentavis','Mantis','Megalania','Megalosaurus','Moschops (fertile)','Quetzal'],
    creatures:['Basilosaurus','Brontosaurus','Giganotosaurus','Karkinos','Managarmr','Mosasaurus','Quetzal','Rex','Snow Owl','Spinosaur','Therizinosaur'],
    recipe:[{name:'Special Egg',qty:1,emoji:'🥚'},{name:'Cooked Lamb Chop',qty:1,emoji:'🥩'},{name:'Giant Bee Honey',qty:2,emoji:'🍯'},{name:'Citronal',qty:1,emoji:'🍋'},{name:'Rockarrot',qty:1,emoji:'🥕'},{name:'Fiber',qty:5,emoji:'🌿'},{name:'Water',qty:1,emoji:'💧'}],
    notes:'Quetzal eggs and Argentavis eggs work. Giant Bee Honey is the key ingredient.' },
  { tier:'Extraordinary', color:'#ec4899', gradient:'from-pink-600 to-rose-700',
    kibbleName:'Extraordinary Kibble',
    eggFrom:['Giga','Managarmr','Quetzal (Large)','Tapejara','Tusoteuthis','Wyvern (unused)'],
    creatures:['Astrocetus','Carcha','Gacha','Giga','Karkinos (alpha)','Managarmr','Magmasaur','Rock Elemental','Tapejara','Tusoteuthis','Velonasaur','Wyvern (no — steal egg)','Yutyrannus'],
    recipe:[{name:'Extraordinary Egg',qty:1,emoji:'🥚'},{name:'Cooked Lamb Chop',qty:1,emoji:'🥩'},{name:'Giant Bee Honey',qty:2,emoji:'🍯'},{name:'Citronal',qty:2,emoji:'🍋'},{name:'Savoroot',qty:2,emoji:'🌿'},{name:'Fiber',qty:5,emoji:'🌿'},{name:'Water',qty:1,emoji:'💧'}],
    notes:'The rarest kibble tier. Giga/Quetzal eggs for extraordinary kibble.' },
];

export default function KibbleGuide({ theme, onClose }: Props) {
  const dark = theme === 'dark';
  const [selected, setSelected] = useState<KibbleTier>(KIBBLE_TIERS[0]);
  const [search, setSearch] = useState('');

  const filteredTiers = KIBBLE_TIERS.filter(k =>
    !search ||
    k.kibbleName.toLowerCase().includes(search.toLowerCase()) ||
    k.creatures.some(c=>c.toLowerCase().includes(search.toLowerCase())) ||
    k.eggFrom.some(e=>e.toLowerCase().includes(search.toLowerCase()))
  );



  const card = dark ? 'bg-gray-900 border-white/[0.06]' : 'bg-white border-gray-200';
  const lbl = dark ? 'text-gray-600' : 'text-gray-400';

  return (
    <div className="space-y-4 animate-fade-in">
      <div className={`cat-banner bg-gradient-to-r ${selected.gradient} rounded-2xl p-5 border border-white/10 shadow-2xl flex items-center gap-4 transition-all duration-500`}>
        <span className="text-4xl">🥘</span>
        <div className="flex-1">
          <h2 className="text-lg font-black text-white">Kibble Guide & Tier Reference</h2>
          <p className="text-xs text-white/60 mt-0.5">Find which kibble each creature prefers, which eggs to collect, and the exact recipe for every tier.</p>
        </div>
        <button onClick={onClose} className="text-white/50 hover:text-white text-xl w-9 h-9 flex items-center justify-center rounded-xl">×</button>
      </div>

      {/* Search */}
      <div className={`flex items-center gap-2 px-3 py-2 rounded-xl border ${dark?'bg-white/[0.04] border-white/[0.08]':'bg-gray-50 border-gray-200'}`}>
        <span>🔍</span>
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search by creature name or egg source…" className="flex-1 bg-transparent text-sm outline-none"/>
        {search && <button onClick={()=>setSearch('')} className={lbl}>×</button>}
      </div>

      {/* Tier selector */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
        {filteredTiers.map(k=>(
          <button key={k.tier} onClick={()=>setSelected(k)}
            className={`flex flex-col items-center gap-1.5 p-3 rounded-2xl border transition-all hover:scale-[1.03] ${selected.tier===k.tier?`bg-gradient-to-b ${k.gradient} border-white/20 shadow-xl`:`${card} hover:border-white/10`}`}>
            <span className="text-2xl">🥘</span>
            <span className={`text-xs font-bold ${selected.tier===k.tier?'text-white':(dark?'text-gray-400':'text-gray-600')}`}>{k.tier}</span>
            <div className="w-3 h-3 rounded-full" style={{background:k.color}}/>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Recipe + Egg Sources */}
        <div className={`${card} border rounded-2xl p-4 space-y-4`}>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center text-white font-black text-sm" style={{background:selected.color}}>{selected.tier[0]}</div>
            <div>
              <h3 className="font-black text-lg">{selected.kibbleName}</h3>
              <div className={`text-[10px] ${lbl}`}>Crafted in: Cooking Pot · Time: ~30 seconds</div>
            </div>
          </div>

          <div>
            <div className={`text-[10px] font-black uppercase tracking-wider mb-2 ${lbl}`}>🧾 Recipe (per 1 kibble)</div>
            <div className="space-y-1.5">
              {selected.recipe.map(r=>(
                <div key={r.name} className={`flex items-center gap-3 px-3 py-2 rounded-xl ${dark?'bg-white/[0.03]':'bg-gray-50'}`}>
                  <span>{r.emoji}</span>
                  <span className={`flex-1 text-xs font-semibold ${dark?'text-gray-300':'text-gray-700'}`}>{r.name}</span>
                  <span className="text-sm font-black" style={{color:selected.color}}>×{r.qty}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className={`text-[10px] font-black uppercase tracking-wider mb-2 ${lbl}`}>🥚 Eggs That Make This Kibble</div>
            <div className="flex flex-wrap gap-1.5">
              {selected.eggFrom.map(e=>(
                <span key={e} className={`text-[10px] px-2 py-1 rounded-xl border font-medium ${dark?'bg-amber-500/10 border-amber-500/20 text-amber-400':'bg-amber-50 border-amber-200 text-amber-700'}`}>🥚 {e}</span>
              ))}
            </div>
          </div>

          <div className={`p-3 rounded-xl text-[11px] ${dark?'bg-blue-500/10 border border-blue-500/20 text-blue-400':'bg-blue-50 border border-blue-100 text-blue-600'}`}>
            💡 {selected.notes}
          </div>
        </div>

        {/* Creatures that want this */}
        <div className={`${card} border rounded-2xl p-4`}>
          <div className={`text-[10px] font-black uppercase tracking-wider mb-3 ${lbl}`}>🦕 Creatures That Prefer {selected.kibbleName}</div>
          <div className="flex flex-wrap gap-1.5 mb-4">
            {selected.creatures.map(c=>(
              <span key={c} className={`text-[10px] px-2.5 py-1 rounded-xl border font-medium ${dark?'bg-emerald-500/10 border-emerald-500/20 text-emerald-400':'bg-emerald-50 border-emerald-200 text-emerald-700'}`}>🦕 {c}</span>
            ))}
          </div>

          <div className={`p-3 rounded-xl border ${dark?'bg-white/[0.02] border-white/[0.05]':'bg-gray-50 border-gray-100'}`}>
            <div className={`text-[10px] font-black uppercase tracking-wider mb-2 ${lbl}`}>📊 Kibble Tier Comparison</div>
            <div className="space-y-1.5">
              {KIBBLE_TIERS.map((k,i)=>(
                <div key={k.tier} className={`flex items-center gap-2 p-2 rounded-lg ${selected.tier===k.tier?'bg-orange-500/10':''}`}>
                  <div className="w-2 h-2 rounded-full shrink-0" style={{background:k.color}}/>
                  <span className={`text-[10px] font-bold flex-1 ${selected.tier===k.tier?'text-orange-400':(dark?'text-gray-400':'text-gray-600')}`}>{i+1}. {k.kibbleName}</span>
                  <span className={`text-[9px] ${lbl}`}>{k.creatures.length} creatures</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
