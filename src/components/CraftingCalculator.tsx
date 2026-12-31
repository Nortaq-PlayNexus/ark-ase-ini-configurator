import { useState, useMemo } from 'react';
import { Theme } from '../App';

interface Props { theme: Theme; onClose: () => void; }

interface Recipe {
  name: string; emoji: string; category: string; craftedIn: string[];
  ingredients: { name: string; qty: number; emoji: string }[];
  yields: number; time?: string; engram?: number; notes?: string;
}

const RECIPES: Recipe[] = [
  // Ammo
  { name:'Simple Bullet', emoji:'🔫', category:'Ammo', craftedIn:['Smithy','Fabricator'], yields:10,
    ingredients:[{name:'Metal Ingot',qty:2,emoji:'⚙️'},{name:'Gunpowder',qty:3,emoji:'💥'}], engram:21 },
  { name:'Advanced Bullet', emoji:'🔫', category:'Ammo', craftedIn:['Fabricator'], yields:10,
    ingredients:[{name:'Metal Ingot',qty:3,emoji:'⚙️'},{name:'Gunpowder',qty:8,emoji:'💥'},{name:'Polymer',qty:2,emoji:'🟢'}], engram:74 },
  { name:'Rocket Propelled Grenade', emoji:'🚀', category:'Ammo', craftedIn:['Fabricator'], yields:1,
    ingredients:[{name:'Metal Ingot',qty:10,emoji:'⚙️'},{name:'Gunpowder',qty:50,emoji:'💥'},{name:'Polymer',qty:15,emoji:'🟢'},{name:'Crystal',qty:2,emoji:'💎'}], engram:74 },
  { name:'Tranq Arrow', emoji:'🏹', category:'Ammo', craftedIn:['Mortar & Pestle','Chemistry Bench'], yields:4,
    ingredients:[{name:'Stone Arrow',qty:4,emoji:'🏹'},{name:'Narcotic',qty:2,emoji:'💉'}], engram:21 },
  { name:'Tranq Dart', emoji:'💉', category:'Ammo', craftedIn:['Fabricator'], yields:2,
    ingredients:[{name:'Simple Bullet',qty:2,emoji:'🔫'},{name:'Narcotic',qty:5,emoji:'💉'},{name:'Metal Ingot',qty:1,emoji:'⚙️'}], engram:62 },
  // Consumables
  { name:'Narcotic', emoji:'💉', category:'Consumables', craftedIn:['Mortar & Pestle','Chemistry Bench'], yields:1, time:'5s',
    ingredients:[{name:'Narcoberry',qty:5,emoji:'🫐'},{name:'Spoiled Meat',qty:1,emoji:'🥩'}], engram:8 },
  { name:'Medical Brew', emoji:'🧪', category:'Consumables', craftedIn:['Cooking Pot'], yields:4, time:'1m',
    ingredients:[{name:'Tintoberry',qty:20,emoji:'🫐'},{name:'Fiber',qty:2,emoji:'🌿'}], engram:16,
    notes:'Heals 40 HP over 5 seconds. Stack for faster healing.' },
  { name:'Energy Brew', emoji:'⚡', category:'Consumables', craftedIn:['Cooking Pot'], yields:4, time:'1m',
    ingredients:[{name:'Stimberry',qty:20,emoji:'🍓'},{name:'Mejoberry',qty:10,emoji:'🫐'}], engram:16 },
  { name:'Sweet Vegetable Cake', emoji:'🎂', category:'Consumables', craftedIn:['Cooking Pot'], yields:1, time:'5m',
    ingredients:[{name:'Giant Bee Honey',qty:2,emoji:'🍯'},{name:'Sap',qty:4,emoji:'🟤'},{name:'Rockarrot',qty:2,emoji:'🥕'},{name:'Longrass',qty:2,emoji:'🌾'},{name:'Savoroot',qty:2,emoji:'🌿'},{name:'Citronal',qty:2,emoji:'🍋'},{name:'Fiber',qty:25,emoji:'🌿'},{name:'Water',qty:50,emoji:'💧'}], engram:72,
    notes:'Heals herbivore dinos. Also used for passive taming certain creatures.' },
  { name:'Kibble (Basic/Simple)', emoji:'🥘', category:'Consumables', craftedIn:['Cooking Pot'], yields:3, time:'30s',
    ingredients:[{name:'Dodo Egg',qty:1,emoji:'🥚'},{name:'Cooked Meat',qty:1,emoji:'🥩'},{name:'Mejoberry',qty:2,emoji:'🫐'},{name:'Fiber',qty:5,emoji:'🌿'},{name:'Water',qty:10,emoji:'💧'}],
    notes:'Basic kibble tier. Good for most early-game tames.' },
  // Structures
  { name:'Metal Foundation', emoji:'🏗️', category:'Structures', craftedIn:['Smithy'], yields:1,
    ingredients:[{name:'Metal Ingot',qty:100,emoji:'⚙️'},{name:'Cementing Paste',qty:25,emoji:'🧱'},{name:'Polymer',qty:6,emoji:'🟢'}], engram:25 },
  { name:'Tek Foundation', emoji:'🟦', category:'Structures', craftedIn:['Tek Replicator'], yields:1,
    ingredients:[{name:'Metal Ingot',qty:240,emoji:'⚙️'},{name:'Crystal',qty:200,emoji:'💎'},{name:'Element',qty:4,emoji:'⚡'},{name:'Polymer',qty:100,emoji:'🟢'}] },
  { name:'Behemoth Gate', emoji:'🚪', category:'Structures', craftedIn:['Smithy'], yields:1,
    ingredients:[{name:'Metal Ingot',qty:1200,emoji:'⚙️'},{name:'Cementing Paste',qty:250,emoji:'🧱'},{name:'Polymer',qty:75,emoji:'🟢'}], engram:65 },
  // Weapons
  { name:'Longneck Rifle', emoji:'🔫', category:'Weapons', craftedIn:['Smithy'], yields:1,
    ingredients:[{name:'Metal Ingot',qty:40,emoji:'⚙️'},{name:'Cementing Paste',qty:25,emoji:'🧱'},{name:'Polymer',qty:15,emoji:'🟢'}], engram:42 },
  { name:'Rocket Launcher', emoji:'🚀', category:'Weapons', craftedIn:['Fabricator'], yields:1,
    ingredients:[{name:'Metal Ingot',qty:65,emoji:'⚙️'},{name:'Cementing Paste',qty:35,emoji:'🧱'},{name:'Polymer',qty:55,emoji:'🟢'},{name:'Crystal',qty:5,emoji:'💎'}], engram:74 },
  { name:'Fabricated Sniper Rifle', emoji:'🎯', category:'Weapons', craftedIn:['Fabricator'], yields:1,
    ingredients:[{name:'Metal Ingot',qty:50,emoji:'⚙️'},{name:'Cementing Paste',qty:35,emoji:'🧱'},{name:'Polymer',qty:40,emoji:'🟢'},{name:'Electronics',qty:20,emoji:'💡'}], engram:65 },
  // Armor
  { name:'Flak Chestpiece', emoji:'🛡️', category:'Armor', craftedIn:['Smithy'], yields:1,
    ingredients:[{name:'Metal Ingot',qty:125,emoji:'⚙️'},{name:'Cementing Paste',qty:40,emoji:'🧱'},{name:'Hide',qty:50,emoji:'🐾'}], engram:55 },
  { name:'Riot Chestpiece', emoji:'🔵', category:'Armor', craftedIn:['Fabricator'], yields:1,
    ingredients:[{name:'Metal Ingot',qty:125,emoji:'⚙️'},{name:'Cementing Paste',qty:50,emoji:'🧱'},{name:'Polymer',qty:100,emoji:'🟢'},{name:'Crystal',qty:25,emoji:'💎'}], engram:88 },
  { name:'Tek Chestpiece', emoji:'🟦', category:'Armor', craftedIn:['Tek Replicator'], yields:1,
    ingredients:[{name:'Metal Ingot',qty:200,emoji:'⚙️'},{name:'Crystal',qty:120,emoji:'💎'},{name:'Element',qty:6,emoji:'⚡'},{name:'Black Pearl',qty:35,emoji:'🖤'},{name:'Polymer',qty:75,emoji:'🟢'}] },
  // Electronics
  { name:'Electronics', emoji:'💡', category:'Components', craftedIn:['Fabricator'], yields:1, time:'1s',
    ingredients:[{name:'Silica Pearls',qty:3,emoji:'🔵'},{name:'Metal Ingot',qty:1,emoji:'⚙️'}], engram:40 },
  { name:'Polymer', emoji:'🟢', category:'Components', craftedIn:['Fabricator'], yields:1, time:'1s',
    ingredients:[{name:'Obsidian',qty:2,emoji:'🖤'},{name:'Cementing Paste',qty:2,emoji:'🧱'}], engram:40 },
  { name:'Gasoline', emoji:'⛽', category:'Components', craftedIn:['Refining Forge'], yields:5, time:'30s',
    ingredients:[{name:'Oil',qty:5,emoji:'🛢️'},{name:'Hide',qty:3,emoji:'🐾'}], engram:35 },
  { name:'Gunpowder', emoji:'💥', category:'Components', craftedIn:['Mortar & Pestle','Chemistry Bench'], yields:1, time:'5s',
    ingredients:[{name:'Charcoal',qty:1,emoji:'⬛'},{name:'Sparkpowder',qty:2,emoji:'✨'}], engram:15 },
  { name:'Sparkpowder', emoji:'✨', category:'Components', craftedIn:['Mortar & Pestle'], yields:1, time:'2s',
    ingredients:[{name:'Flint',qty:2,emoji:'🪨'},{name:'Stone',qty:1,emoji:'🪨'}], engram:5 },
  // Saddles
  { name:'Rex Saddle', emoji:'🦖', category:'Saddles', craftedIn:['Smithy'], yields:1,
    ingredients:[{name:'Hide',qty:350,emoji:'🐾'},{name:'Fiber',qty:140,emoji:'🌿'},{name:'Metal Ingot',qty:95,emoji:'⚙️'}], engram:74 },
  { name:'Quetzal Saddle', emoji:'🦜', category:'Saddles', craftedIn:['Smithy'], yields:1,
    ingredients:[{name:'Hide',qty:500,emoji:'🐾'},{name:'Fiber',qty:300,emoji:'🌿'},{name:'Metal Ingot',qty:150,emoji:'⚙️'},{name:'Crystal',qty:100,emoji:'💎'}], engram:85 },
  { name:'Argentavis Saddle', emoji:'🦅', category:'Saddles', craftedIn:['Smithy'], yields:1,
    ingredients:[{name:'Hide',qty:200,emoji:'🐾'},{name:'Fiber',qty:150,emoji:'🌿'},{name:'Metal Ingot',qty:75,emoji:'⚙️'}], engram:50 },
  // Tek
  { name:'Tek Replicator', emoji:'🔮', category:'Tek', craftedIn:['Player Inventory (post-boss)'], yields:1,
    ingredients:[{name:'Metal Ingot',qty:1500,emoji:'⚙️'},{name:'Crystal',qty:500,emoji:'💎'},{name:'Element',qty:100,emoji:'⚡'},{name:'Black Pearl',qty:250,emoji:'🖤'},{name:'Polymer',qty:500,emoji:'🟢'}] },
  { name:'Tek Generator', emoji:'⚡', category:'Tek', craftedIn:['Tek Replicator'], yields:1,
    ingredients:[{name:'Metal Ingot',qty:800,emoji:'⚙️'},{name:'Crystal',qty:200,emoji:'💎'},{name:'Element',qty:25,emoji:'⚡'},{name:'Polymer',qty:200,emoji:'🟢'},{name:'Black Pearl',qty:50,emoji:'🖤'}] },
  { name:'Tek Turret', emoji:'🎯', category:'Tek', craftedIn:['Tek Replicator'], yields:1,
    ingredients:[{name:'Metal Ingot',qty:1000,emoji:'⚙️'},{name:'Crystal',qty:600,emoji:'💎'},{name:'Element',qty:50,emoji:'⚡'},{name:'Polymer',qty:450,emoji:'🟢'},{name:'Black Pearl',qty:100,emoji:'🖤'}] },
];

const CATS = [...new Set(RECIPES.map(r => r.category))];

export default function CraftingCalculator({ theme, onClose }: Props) {
  const dark = theme === 'dark';
  const [qty, setQty] = useState(1);
  const [cat, setCat] = useState('All');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<Recipe>(RECIPES[0]);
  const [cart, setCart] = useState<{recipe: Recipe; qty: number}[]>([]);

  const filtered = useMemo(() => RECIPES.filter(r =>
    (cat === 'All' || r.category === cat) &&
    (!search || r.name.toLowerCase().includes(search.toLowerCase()))
  ), [cat, search]);

  const addToCart = (r: Recipe) => {
    setCart(prev => {
      const existing = prev.find(c => c.recipe.name === r.name);
      if (existing) return prev.map(c => c.recipe.name === r.name ? { ...c, qty: c.qty + qty } : c);
      return [...prev, { recipe: r, qty }];
    });
  };

  const totalMaterials = useMemo(() => {
    const totals: Record<string, { qty: number; emoji: string }> = {};
    for (const { recipe, qty: count } of cart) {
      for (const ing of recipe.ingredients) {
        const k = ing.name;
        if (!totals[k]) totals[k] = { qty: 0, emoji: ing.emoji };
        totals[k].qty += ing.qty * count * recipe.yields;
      }
    }
    return totals;
  }, [cart]);

  const card = dark ? 'bg-gray-900 border-white/[0.06]' : 'bg-white border-gray-200';
  const btnBase = `text-xs font-semibold px-2.5 py-1.5 rounded-xl border transition-all ${dark?'border-white/10 bg-white/5 hover:bg-white/10 text-gray-300':'border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-600'}`;
  const btnA = `text-xs font-semibold px-2.5 py-1.5 rounded-xl border bg-orange-600 border-orange-400/30 text-white`;
  const lbl = dark ? 'text-gray-600' : 'text-gray-400';

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="cat-banner bg-gradient-to-r from-orange-700 to-amber-900 rounded-2xl p-5 border border-white/10 shadow-2xl flex items-center gap-4">
        <span className="text-4xl">🔧</span>
        <div className="flex-1">
          <h2 className="text-lg font-black text-white">Crafting Calculator</h2>
          <p className="text-xs text-white/60 mt-0.5">Calculate total materials needed for any recipe or combination of items. Add to cart for bulk calculations.</p>
        </div>
        <button onClick={onClose} className="text-white/50 hover:text-white text-xl w-9 h-9 flex items-center justify-center rounded-xl">×</button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Recipe browser */}
        <div className="space-y-3">
          <div className="flex gap-2 flex-wrap">
            <button onClick={()=>setCat('All')} className={cat==='All'?btnA:btnBase}>All</button>
            {CATS.map(c=><button key={c} onClick={()=>setCat(c)} className={cat===c?btnA:btnBase}>{c}</button>)}
          </div>
          <div className={`flex items-center gap-2 px-3 py-2 rounded-xl border ${dark?'bg-white/[0.04] border-white/[0.08]':'bg-gray-50 border-gray-200'}`}>
            <span>🔍</span>
            <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search recipes…" className="flex-1 bg-transparent text-xs outline-none"/>
          </div>
          <div className={`${card} border rounded-2xl overflow-hidden`}>
            <div className="max-h-[55vh] overflow-y-auto divide-y divide-white/[0.03]">
              {filtered.map(r=>(
                <button key={r.name} onClick={()=>setSelected(r)}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors ${selected.name===r.name?(dark?'bg-orange-500/10':'bg-orange-50'):(dark?'hover:bg-white/[0.02]':'hover:bg-gray-50')}`}>
                  <span className="text-xl shrink-0">{r.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <div className={`text-xs font-bold truncate ${dark?'text-gray-200':'text-gray-800'}`}>{r.name}</div>
                    <div className={`text-[9px] ${lbl}`}>{r.category} · {r.craftedIn[0]}{r.engram?` · Lvl ${r.engram}`:''}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Recipe detail */}
        <div className="space-y-3">
          <div className={`${card} border rounded-2xl p-4`}>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-4xl">{selected.emoji}</span>
              <div>
                <h3 className="font-black text-lg">{selected.name}</h3>
                <div className={`text-[10px] ${lbl}`}>{selected.craftedIn.join(' · ')}{selected.time ? ` · ${selected.time}` : ''}</div>
                {selected.engram && <div className={`text-[10px] text-orange-400`}>📖 Unlock at level {selected.engram}</div>}
              </div>
            </div>

            <div className={`text-[10px] font-black uppercase tracking-wider mb-2 ${lbl}`}>Ingredients (per {selected.yields} crafted):</div>
            <div className="space-y-1.5 mb-4">
              {selected.ingredients.map(i=>(
                <div key={i.name} className={`flex items-center gap-3 px-3 py-2 rounded-xl ${dark?'bg-white/[0.03]':'bg-gray-50'}`}>
                  <span className="text-lg">{i.emoji}</span>
                  <span className={`flex-1 text-xs font-semibold ${dark?'text-gray-300':'text-gray-700'}`}>{i.name}</span>
                  <span className="text-sm font-black text-orange-400">{(i.qty * qty).toLocaleString()}</span>
                </div>
              ))}
            </div>

            {selected.notes && (
              <div className={`text-[11px] p-2.5 rounded-xl ${dark?'bg-blue-500/10 text-blue-400':'bg-blue-50 text-blue-600'}`}>
                💡 {selected.notes}
              </div>
            )}

            <div className="flex items-center gap-3 mt-4">
              <label className={`text-xs font-bold ${lbl}`}>Quantity:</label>
              <input type="number" value={qty} min={1} max={1000} onChange={e=>setQty(Math.max(1,Number(e.target.value)))}
                className={`w-20 text-center text-sm border rounded-xl px-2 py-1.5 focus:outline-none focus:border-orange-500 ${dark?'bg-gray-800 border-white/10 text-white':'bg-gray-50 border-gray-200 text-gray-900'}`}/>
              <button onClick={()=>addToCart(selected)} className="flex-1 py-2 rounded-xl bg-orange-600 hover:bg-orange-500 text-white text-xs font-black transition-all">
                + Add to Cart
              </button>
            </div>
          </div>
        </div>

        {/* Cart + totals */}
        <div className="space-y-3">
          <div className={`${card} border rounded-2xl p-4`}>
            <div className="flex items-center justify-between mb-3">
              <div className={`text-xs font-black uppercase tracking-wider ${lbl}`}>🛒 Crafting Cart</div>
              {cart.length > 0 && <button onClick={()=>setCart([])} className="text-[10px] text-red-400 hover:underline">Clear</button>}
            </div>
            {cart.length === 0 ? (
              <div className={`text-center py-6 text-xs ${lbl}`}>Add recipes to calculate total materials</div>
            ) : (
              <div className="space-y-1.5 mb-4">
                {cart.map((c,i)=>(
                  <div key={i} className={`flex items-center gap-2 px-3 py-2 rounded-xl ${dark?'bg-white/[0.03]':'bg-gray-50'}`}>
                    <span>{c.recipe.emoji}</span>
                    <span className={`flex-1 text-xs font-semibold ${dark?'text-gray-300':'text-gray-700'}`}>{c.recipe.name}</span>
                    <div className="flex items-center gap-1">
                      <button onClick={()=>setCart(p=>p.map((x,j)=>j===i?{...x,qty:Math.max(1,x.qty-1)}:x))} className={`text-xs w-5 h-5 rounded flex items-center justify-center ${dark?'bg-gray-700':'bg-gray-200'}`}>−</button>
                      <span className="text-xs font-black text-orange-400 w-6 text-center">{c.qty}</span>
                      <button onClick={()=>setCart(p=>p.map((x,j)=>j===i?{...x,qty:x.qty+1}:x))} className={`text-xs w-5 h-5 rounded flex items-center justify-center ${dark?'bg-gray-700':'bg-gray-200'}`}>+</button>
                    </div>
                    <button onClick={()=>setCart(p=>p.filter((_,j)=>j!==i))} className="text-red-500/60 hover:text-red-400 font-bold">×</button>
                  </div>
                ))}
              </div>
            )}

            {Object.keys(totalMaterials).length > 0 && (
              <>
                <div className={`text-[10px] font-black uppercase tracking-wider mb-2 ${lbl}`}>📦 Total Materials Needed:</div>
                <div className="space-y-1 max-h-48 overflow-y-auto">
                  {Object.entries(totalMaterials).sort((a,b)=>b[1].qty-a[1].qty).map(([name,{qty:q,emoji}])=>(
                    <div key={name} className={`flex items-center gap-2 px-3 py-1.5 rounded-xl ${dark?'bg-white/[0.03]':'bg-gray-50'}`}>
                      <span className="text-sm">{emoji}</span>
                      <span className={`flex-1 text-xs ${dark?'text-gray-400':'text-gray-600'}`}>{name}</span>
                      <span className="text-xs font-black text-orange-400">{q.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
