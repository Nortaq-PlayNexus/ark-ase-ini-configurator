import { useState, useMemo } from 'react';
import { Theme } from '../App';

interface Props { theme: Theme; onClose: () => void; onCopy: (t: string, l: string) => void; }

interface SpawnItem { name: string; emoji: string; category: string; blueprint: string; quality: boolean; qty: boolean; }

const ITEMS: SpawnItem[] = [
  // Weapons
  {name:'Longneck Rifle',emoji:'🔫',category:'Weapons',blueprint:"Blueprint'/Game/PrimalEarth/CoreBlueprints/Weapons/PrimalItem_WeaponOneShotRifle.PrimalItem_WeaponOneShotRifle'",quality:true,qty:false},
  {name:'Assault Rifle',emoji:'🔫',category:'Weapons',blueprint:"Blueprint'/Game/PrimalEarth/CoreBlueprints/Weapons/PrimalItem_WeaponAssaultRifle.PrimalItem_WeaponAssaultRifle'",quality:true,qty:false},
  {name:'Shotgun',emoji:'🔫',category:'Weapons',blueprint:"Blueprint'/Game/PrimalEarth/CoreBlueprints/Weapons/PrimalItem_WeaponShotgun.PrimalItem_WeaponShotgun'",quality:true,qty:false},
  {name:'Pump Shotgun',emoji:'🔫',category:'Weapons',blueprint:"Blueprint'/Game/PrimalEarth/CoreBlueprints/Weapons/PrimalItem_WeaponPumpShotgun.PrimalItem_WeaponPumpShotgun'",quality:true,qty:false},
  {name:'Rocket Launcher',emoji:'🚀',category:'Weapons',blueprint:"Blueprint'/Game/PrimalEarth/CoreBlueprints/Weapons/PrimalItem_WeaponRocketLauncher.PrimalItem_WeaponRocketLauncher'",quality:true,qty:false},
  {name:'Fabricated Sniper',emoji:'🎯',category:'Weapons',blueprint:"Blueprint'/Game/PrimalEarth/CoreBlueprints/Weapons/PrimalItem_WeaponFabricatedSniperRifle.PrimalItem_WeaponFabricatedSniperRifle'",quality:true,qty:false},
  {name:'Crossbow',emoji:'🏹',category:'Weapons',blueprint:"Blueprint'/Game/PrimalEarth/CoreBlueprints/Weapons/PrimalItem_WeaponCrossbow.PrimalItem_WeaponCrossbow'",quality:true,qty:false},
  {name:'Pike',emoji:'🗡️',category:'Weapons',blueprint:"Blueprint'/Game/PrimalEarth/CoreBlueprints/Weapons/PrimalItem_WeaponPike.PrimalItem_WeaponPike'",quality:true,qty:false},
  // Armor
  {name:'Flak Helmet',emoji:'⛑️',category:'Armor',blueprint:"Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Armor/Flak/PrimalItemArmor_FlakHelmet.PrimalItemArmor_FlakHelmet'",quality:true,qty:false},
  {name:'Flak Chestpiece',emoji:'🛡️',category:'Armor',blueprint:"Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Armor/Flak/PrimalItemArmor_FlakShirt.PrimalItemArmor_FlakShirt'",quality:true,qty:false},
  {name:'Flak Pants',emoji:'🩲',category:'Armor',blueprint:"Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Armor/Flak/PrimalItemArmor_FlakPants.PrimalItemArmor_FlakPants'",quality:true,qty:false},
  {name:'Flak Boots',emoji:'👟',category:'Armor',blueprint:"Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Armor/Flak/PrimalItemArmor_FlakBoots.PrimalItemArmor_FlakBoots'",quality:true,qty:false},
  {name:'Riot Helmet',emoji:'🪖',category:'Armor',blueprint:"Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Armor/Riot/PrimalItemArmor_RiotHelmet.PrimalItemArmor_RiotHelmet'",quality:true,qty:false},
  // Resources
  {name:'Metal Ingot',emoji:'⚙️',category:'Resources',blueprint:"Blueprint'/Game/PrimalEarth/CoreBlueprints/Resources/PrimalItemResource_MetalIngot.PrimalItemResource_MetalIngot'",quality:false,qty:true},
  {name:'Crystal',emoji:'💎',category:'Resources',blueprint:"Blueprint'/Game/PrimalEarth/CoreBlueprints/Resources/PrimalItemResource_Crystal.PrimalItemResource_Crystal'",quality:false,qty:true},
  {name:'Element',emoji:'⚡',category:'Resources',blueprint:"Blueprint'/Game/PrimalEarth/CoreBlueprints/PrimalItemResource_Element.PrimalItemResource_Element'",quality:false,qty:true},
  {name:'Black Pearl',emoji:'🖤',category:'Resources',blueprint:"Blueprint'/Game/PrimalEarth/CoreBlueprints/Resources/PrimalItemResource_BlackPearl.PrimalItemResource_BlackPearl'",quality:false,qty:true},
  {name:'Polymer',emoji:'🟢',category:'Resources',blueprint:"Blueprint'/Game/PrimalEarth/CoreBlueprints/Resources/PrimalItemResource_Polymer.PrimalItemResource_Polymer'",quality:false,qty:true},
  {name:'Electronics',emoji:'💡',category:'Resources',blueprint:"Blueprint'/Game/PrimalEarth/CoreBlueprints/Resources/PrimalItemResource_Electronics.PrimalItemResource_Electronics'",quality:false,qty:true},
  {name:'Cementing Paste',emoji:'🧱',category:'Resources',blueprint:"Blueprint'/Game/PrimalEarth/CoreBlueprints/Resources/PrimalItemResource_ChitinPaste.PrimalItemResource_ChitinPaste'",quality:false,qty:true},
  // Saddles
  {name:'Rex Saddle',emoji:'🦖',category:'Saddles',blueprint:"Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Armor/Saddles/PrimalItemArmor_RexSaddle.PrimalItemArmor_RexSaddle'",quality:true,qty:false},
  {name:'Argentavis Saddle',emoji:'🦅',category:'Saddles',blueprint:"Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Armor/Saddles/PrimalItemArmor_ArgentavisSaddle.PrimalItemArmor_ArgentavisSaddle'",quality:true,qty:false},
  {name:'Quetzal Saddle',emoji:'🦜',category:'Saddles',blueprint:"Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Armor/Saddles/PrimalItemArmor_QuetzSaddle.PrimalItemArmor_QuetzSaddle'",quality:true,qty:false},
  // Consumables
  {name:'Medical Brew',emoji:'🧪',category:'Consumables',blueprint:"Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Consumables/PrimalItemConsumable_HealingSalve.PrimalItemConsumable_HealingSalve'",quality:false,qty:true},
  {name:'Energy Brew',emoji:'⚡',category:'Consumables',blueprint:"Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Consumables/PrimalItemConsumable_StaminaSalve.PrimalItemConsumable_StaminaSalve'",quality:false,qty:true},
  {name:'Narcotic',emoji:'💉',category:'Consumables',blueprint:"Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Consumables/PrimalItemConsumable_Narcotic.PrimalItemConsumable_Narcotic'",quality:false,qty:true},
  {name:'Mindwipe Tonic',emoji:'🧠',category:'Consumables',blueprint:"Blueprint'/Game/PrimalEarth/CoreBlueprints/Items/Consumables/PrimalItemConsumable_MindWipeTonic.PrimalItemConsumable_MindWipeTonic'",quality:false,qty:false},
];

const CATEGORIES_ITEM = [...new Set(ITEMS.map(i => i.category))];
const QUALITY_NAMES = ['Primitive','Ramshackle','Apprentice','Journeyman','Mastercraft','Ascendant'];

export default function ItemSpawner({ theme, onClose, onCopy }: Props) {
  const dark = theme === 'dark';
  const [search, setSearch] = useState('');
  const [cat, setCat] = useState('All');
  const [qty, setQty] = useState(1);
  const [quality, setQuality] = useState(0);
  const [blueprint, setBlueprint] = useState(false);
  const [cart, setCart] = useState<{item: SpawnItem; qty: number; quality: number; blueprint: boolean}[]>([]);
  const [copied, setCopied] = useState<string|null>(null);

  const filtered = useMemo(() => ITEMS.filter(i =>
    (cat === 'All' || i.category === cat) &&
    (!search || i.name.toLowerCase().includes(search.toLowerCase()))
  ), [search, cat]);

  const genCommand = (item: SpawnItem, q: number, qual: number, bp: boolean) =>
    `cheat GiveItem "${item.blueprint}" ${q} ${qual} ${bp ? 'true' : 'false'}`;

  const copyCmd = (cmd: string, label: string) => {
    onCopy(cmd, label);
    setCopied(cmd);
    setTimeout(() => setCopied(null), 1500);
  };

  const bulkCommands = cart.map(c => genCommand(c.item, c.qty, c.quality, c.blueprint)).join('\n');

  const card = dark ? 'bg-gray-900 border-white/[0.06]' : 'bg-white border-gray-200';
  const lbl = dark ? 'text-gray-600' : 'text-gray-400';
  const btnBase = `text-xs font-semibold px-2.5 py-1.5 rounded-xl border transition-all ${dark?'border-white/10 bg-white/5 hover:bg-white/10 text-gray-300':'border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-600'}`;
  const btnA = `text-xs font-semibold px-2.5 py-1.5 rounded-xl border bg-orange-600 border-orange-400/30 text-white`;
  const inp = `border rounded-xl px-2 py-1.5 text-xs text-center focus:outline-none focus:border-orange-500 ${dark?'bg-gray-800/80 border-white/10 text-white':'bg-gray-50 border-gray-200 text-gray-900'}`;

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="cat-banner bg-gradient-to-r from-violet-700 to-purple-900 rounded-2xl p-5 border border-white/10 shadow-2xl flex items-center gap-4">
        <span className="text-4xl">🎁</span>
        <div className="flex-1">
          <h2 className="text-lg font-black text-white">Item Spawn Command Generator</h2>
          <p className="text-xs text-white/60 mt-0.5">Generate cheat GiveItem commands for any item. Set quality, quantity, and blueprint mode.</p>
        </div>
        <button onClick={onClose} className="text-white/50 hover:text-white text-xl w-9 h-9 flex items-center justify-center rounded-xl">×</button>
      </div>

      {/* Global settings */}
      <div className={`${card} border rounded-2xl p-4 flex flex-wrap gap-4 items-center`}>
        <div className="flex items-center gap-2">
          <span className={`text-xs font-bold ${lbl}`}>Qty:</span>
          <input type="number" value={qty} min={1} max={1000} onChange={e=>setQty(Number(e.target.value))} className={`w-16 ${inp}`}/>
        </div>
        <div className="flex items-center gap-2">
          <span className={`text-xs font-bold ${lbl}`}>Quality:</span>
          <select value={quality} onChange={e=>setQuality(Number(e.target.value))} className={`${inp} w-32 pr-2`}>
            {QUALITY_NAMES.map((q,i)=><option key={i} value={i}>{q} ({i})</option>)}
          </select>
        </div>
        <label className={`flex items-center gap-2 text-xs cursor-pointer ${lbl}`}>
          <input type="checkbox" checked={blueprint} onChange={e=>setBlueprint(e.target.checked)} className="accent-orange-500"/>
          Blueprint mode
        </label>
        {cart.length > 0 && (
          <div className="ml-auto flex gap-2">
            <button onClick={()=>copyCmd(bulkCommands,'All Spawn Commands')} className={btnA}>📋 Copy All ({cart.length})</button>
            <button onClick={()=>setCart([])} className={`${btnBase} text-red-400`}>Clear Cart</button>
          </div>
        )}
      </div>

      <div className="flex gap-2 flex-wrap">
        <div className={`flex items-center gap-2 px-3 py-2 rounded-xl border flex-1 max-w-xs ${dark?'bg-white/[0.04] border-white/[0.08]':'bg-gray-50 border-gray-200'}`}>
          <span>🔍</span>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search items…" className="flex-1 bg-transparent text-xs outline-none"/>
        </div>
        <button onClick={()=>setCat('All')} className={cat==='All'?btnA:btnBase}>All</button>
        {CATEGORIES_ITEM.map(c=><button key={c} onClick={()=>setCat(c)} className={cat===c?btnA:btnBase}>{c}</button>)}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Item grid */}
        <div className={`${card} border rounded-2xl overflow-hidden`}>
          <div className={`px-3 py-2 border-b text-[10px] font-black uppercase tracking-wider ${dark?'border-white/[0.05] bg-white/[0.02] text-gray-600':'border-gray-100 bg-gray-50 text-gray-400'}`}>
            {filtered.length} items
          </div>
          <div className="max-h-[50vh] overflow-y-auto divide-y divide-white/[0.03]">
            {filtered.map(item => {
              const cmd = genCommand(item, qty, quality, blueprint);
              const inCart = cart.some(c=>c.item.name===item.name);
              return (
                <div key={item.name} className={`flex items-center gap-3 px-4 py-2.5 group transition-colors ${dark?'hover:bg-white/[0.02]':'hover:bg-gray-50'}`}>
                  <span className="text-xl shrink-0">{item.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <div className={`text-xs font-bold ${dark?'text-gray-200':'text-gray-800'}`}>{item.name}</div>
                    <div className={`text-[9px] ${lbl}`}>{item.category} {item.quality?`· Q${quality} ${QUALITY_NAMES[quality]}`:''}</div>
                  </div>
                  <div className="flex gap-1.5 shrink-0 opacity-0 group-hover:opacity-100 transition-all">
                    <button onClick={()=>copyCmd(cmd, item.name)}
                      className={`text-[10px] px-2 py-1 rounded-lg font-bold transition-all ${copied===cmd?'bg-emerald-600 text-white':'bg-orange-600/15 text-orange-400 hover:bg-orange-600/25'}`}>
                      {copied===cmd?'✓':'📋'}
                    </button>
                    <button onClick={()=>setCart(prev=>inCart?prev.filter(c=>c.item.name!==item.name):[...prev,{item,qty,quality,blueprint}])}
                      className={`text-[10px] px-2 py-1 rounded-lg font-bold transition-all ${inCart?'bg-blue-600/20 text-blue-400 hover:bg-red-600/20 hover:text-red-400':'bg-white/5 text-gray-400 hover:bg-blue-600/15 hover:text-blue-400'}`}>
                      {inCart?'✓ Cart':'+'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Command preview + cart */}
        <div className="space-y-3">
          <div className={`${card} border rounded-2xl p-4`}>
            <div className={`text-[10px] font-black uppercase tracking-wider mb-3 ${lbl}`}>📋 Spawn Command Preview</div>
            <div className={`text-[11px] font-mono p-3 rounded-xl break-all ${dark?'bg-gray-950 text-emerald-400':'bg-gray-50 text-emerald-700'}`}>
              cheat GiveItem "Blueprint'..." {qty} {quality} {blueprint ? 'true' : 'false'}
            </div>
            <div className={`mt-2 text-[10px] ${lbl}`}>
              Quality {quality} = {QUALITY_NAMES[quality]} · {blueprint?'Blueprint (player must craft)':'Already crafted item'}
            </div>
          </div>

          {cart.length > 0 && (
            <div className={`${card} border rounded-2xl overflow-hidden`}>
              <div className={`px-3 py-2 border-b flex items-center justify-between ${dark?'border-white/[0.05] bg-white/[0.02]':'border-gray-100 bg-gray-50'}`}>
                <span className={`text-[10px] font-black uppercase tracking-wider ${lbl}`}>🛒 Cart ({cart.length} items)</span>
                <button onClick={()=>copyCmd(bulkCommands,'All Spawn Commands')} className="text-[10px] font-bold text-orange-400 hover:underline">Copy All</button>
              </div>
              <div className="max-h-40 overflow-y-auto divide-y divide-white/[0.03]">
                {cart.map((c,i) => (
                  <div key={i} className={`flex items-center gap-2 px-3 py-2 ${dark?'hover:bg-white/[0.02]':'hover:bg-gray-50'}`}>
                    <span>{c.item.emoji}</span>
                    <span className={`flex-1 text-xs ${dark?'text-gray-300':'text-gray-700'}`}>{c.item.name}</span>
                    <span className={`text-[10px] ${lbl}`}>×{c.qty} Q{c.quality}</span>
                    <button onClick={()=>setCart(prev=>prev.filter((_,j)=>j!==i))} className="text-red-500/50 hover:text-red-400 text-sm font-bold">×</button>
                  </div>
                ))}
              </div>
              <div className="p-3">
                <pre className={`text-[10px] font-mono p-2.5 rounded-xl max-h-24 overflow-y-auto break-all whitespace-pre-wrap ${dark?'bg-gray-950 text-emerald-400':'bg-gray-50 text-emerald-700'}`}>{bulkCommands}</pre>
              </div>
            </div>
          )}

          <div className={`p-3 rounded-xl border text-[11px] ${dark?'bg-yellow-500/10 border-yellow-500/20 text-yellow-500':'bg-yellow-50 border-yellow-200 text-yellow-700'}`}>
            💡 Commands require admin. Open console (Tab on PC), type <code className="font-mono">enablecheats [password]</code> first. These are single-use commands — not INI settings.
          </div>
        </div>
      </div>
    </div>
  );
}
